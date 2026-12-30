import { LitElement, html, nothing, svg, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";

import type { ActionConfig, DevicePulseCardConfig, HassEntity, HomeAssistant } from "./types";
import {
  conditionMet,
  deviceColor,
  doing,
  domainOf,
  formatNumber,
  formatSource,
  formatWhen,
  hasSwitch,
  isActive,
  isUnavailable,
  levelOf,
  mapUrl,
  modeCall,
  modeColumns,
  modeEntityOf,
  modesOf,
  position,
  readingOf,
  roomsOf,
  selectsOf,
  snap,
  targetOf,
  toggleCall,
  vacuumButton,
  vacuumCall,
  watchedEntities,
  wearOf,
  type Mode,
  type Reading,
  type Room,
  type Select,
  type ServiceCall,
  type StatusPart,
  type Target,
} from "./device";
import { actionHandler, type ActionKind } from "./action-handler";
import { localize, relativeTime } from "./localize";
import { cardStyles } from "./styles";
import "./editor";
import "./alerts-card";

/** How long a control shows what was asked for before it falls back to what the device says. */
const PENDING_MS = 8000;
/** Several taps on − or + become one call. */
const NUDGE_MS = 700;

const DOMAINS = ["climate", "humidifier", "fan", "vacuum", "switch", "input_boolean", "light"];

interface Pending {
  value: string | number;
  entity: string;
  snapshot?: HassEntity;
  timer: number;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
  interface HTMLElementTagNameMap {
    "device-pulse-card": DevicePulseCard;
  }
}

export class DevicePulseCard extends LitElement {
  static styles = cardStyles;

  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: DevicePulseCardConfig;
  /** The value under the finger while the slider is dragged. */
  @state() private _drag?: number;
  /** Rooms picked for the next clean. */
  @state() private _picked = new Set<string>();

  private _watched = new Set<string>();
  /** What was asked for and not confirmed yet, by control. */
  private _pending = new Map<string, Pending>();
  private _nudge?: number;
  private _ticker?: number;

  // ---- Lovelace API -------------------------------------------------------

  static getConfigElement() {
    return document.createElement("device-pulse-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): Partial<DevicePulseCardConfig> {
    const ids = Object.keys(hass?.states ?? {});
    for (const d of DOMAINS) {
      const id = ids.find((e) => e.startsWith(`${d}.`) && !hass?.entities?.[e]?.hidden);
      if (id) return { entity: id };
    }
    return { entity: "" };
  }

  setConfig(config: DevicePulseCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    if (!config.entity || typeof config.entity !== "string") throw new Error("`entity` is required");
    if (!DOMAINS.includes(domainOf(config.entity))) throw new Error(`\`entity\` must be one of: ${DOMAINS.join(", ")}`);
    for (const key of ["modes", "selects", "info", "warnings", "rooms", "wear"] as const) {
      if (config[key] !== undefined && !Array.isArray(config[key])) throw new Error(`\`${key}\` must be a list`);
    }
    for (const w of config.warnings ?? []) if (!w || typeof w !== "object" || !w.text) throw new Error("Every warning needs a `text`");
    if (this._config && this._config.entity !== config.entity) this._picked = new Set();
    this._config = { ...config };
    this._watched = watchedEntities(config);
    this._clearPending();
  }

  getCardSize(): number {
    const d = domainOf(this._config?.entity ?? "");
    return ({ climate: 5, humidifier: 4, vacuum: 8, fan: 3 } as Record<string, number>)[d] ?? 1;
  }

  getGridOptions() {
    return { columns: this._config?.compact ? 6 : 12, min_columns: this._config?.compact ? 5 : 6, rows: "auto" as const };
  }

  // ---- Lifecycle ----------------------------------------------------------

  connectedCallback(): void {
    super.connectedCallback();
    // "4 days ago" and "next Thu 14:20" change with time, not with states.
    this._ticker = window.setInterval(() => {
      if (this._config?.last_clean_entity || this._config?.schedule_entity) this.requestUpdate();
    }, 60_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._ticker) window.clearInterval(this._ticker);
    this._drag = undefined;
    this._clearPending();
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (!changed.has("hass") || changed.size > 1) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    const hass = this.hass;
    if (!old || !hass) return true;
    if (old.areas !== hass.areas || old.locale !== hass.locale || old.language !== hass.language || old.themes !== hass.themes) return true;
    if (old.formatEntityState !== hass.formatEntityState) return true;
    for (const id of this._watched) if (old.states[id] !== hass.states[id]) return true;
    return false;
  }

  protected willUpdate(): void {
    // A control stops waiting once its entity says what was asked, whatever else changed meanwhile.
    for (const [key, p] of this._pending) {
      const now = this.hass?.states[p.entity];
      if (now !== p.snapshot && (!now || this._confirmed(key, p, now))) {
        window.clearTimeout(p.timer);
        this._pending.delete(key);
      }
    }
  }

  private _confirmed(key: string, p: Pending, s: HassEntity): boolean {
    if (key === "target") return targetOf(s, {})?.value === p.value;
    if (key === "power") return (s.state === "off") === (p.value === "off");
    if (key === "mode") return [s.state, s.attributes.mode, s.attributes.preset_mode].includes(p.value);
    return s.attributes[key] === p.value || s.state === p.value;
  }

  private _t = (key: string, vars?: Record<string, string | number>) => localize(this.hass, key, vars);

  // ---- Render -------------------------------------------------------------

  protected render() {
    const hass = this.hass;
    const config = this._config;
    if (!hass || !config) return nothing;
    const s = hass.states[config.entity];
    if (!s) {
      return html`<ha-card
        ><div class="missing"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._t("missing_entity", { entity: config.entity })}</div></ha-card
      >`;
    }
    const on = isActive(s);
    const target = targetOf(s, config);
    const goal = target ? this._drag ?? Number(this._pending.get("target")?.value ?? target.value) : undefined;
    const reading = readingOf(hass, config);
    const vacuum = domainOf(config.entity) === "vacuum";
    return html`<ha-card style=${styleMap({ "--c": deviceColor(s, config.color) })}>
      <div class=${classMap({ glow: true, on })}></div>
      <div class=${classMap({ body: true, on, compact: !!config.compact })}>
        ${this._renderHead(s, on, reading, goal)} ${target ? this._renderTarget(target, goal!, reading, on) : nothing}
        ${vacuum ? this._renderVacuum(s) : html`${this._renderModes()}${this._renderSelects()}`}
      </div>
    </ha-card>`;
  }

  private _name(s: HassEntity): string {
    return this._config!.name ?? String(s.attributes.friendly_name ?? s.entity_id);
  }

  private _status(s: HassEntity, goal?: number): StatusPart[] {
    const hass = this.hass!;
    const config = this._config!;
    const parts: StatusPart[] = [{ text: doing(hass, config, this._t, goal) }];
    if (isUnavailable(s)) return parts;
    if (hasSwitch(config.entity) && s.state === "on") parts.push({ text: relativeTime(hass, s.last_changed) });
    if (config.schedule_entity && s.state === "off") {
      const when = formatWhen(hass, hass.states[config.schedule_entity]?.attributes.next_trigger);
      if (when) parts.push({ text: this._t("next", { when }) });
    }
    if (domainOf(config.entity) === "vacuum") {
      const last = config.last_clean_entity ? hass.states[config.last_clean_entity] : undefined;
      const when = last && !isActive(s) ? relativeTime(hass, last.state) : "";
      if (when) parts.push({ text: this._t("last_clean", { when }) });
      const room = roomsOf(hass, config).find((r) => r.now);
      if (room) parts.push({ text: room.name });
    }
    const level = levelOf(hass, config);
    if (level) {
      const text = `${config.level_name ?? this._t("filter")} ${formatNumber(hass, level.value, 1)}%`;
      parts.push({ text, warn: level.low });
    }
    for (const i of config.info ?? []) {
      const text = formatSource(hass, s, i);
      if (text) parts.push({ text });
    }
    for (const w of config.warnings ?? []) if (conditionMet(hass, w, config.entity)) parts.push({ text: w.text, warn: true });
    return parts;
  }

  private _renderHead(s: HassEntity, on: boolean, reading: Reading | undefined, goal?: number) {
    const hass = this.hass!;
    const config = this._config!;
    const name = this._name(s);
    const status = this._status(s, goal);
    const toggle = toggleCall(s);
    const withSwitch = hasSwitch(config.entity);
    const level = config.compact ? levelOf(hass, config) : undefined;
    const switchOn = (this._pending.get("power")?.value ?? s.state) === "on";
    // In the compact layout what it does and what it reports get a line each.
    const lines = config.compact && status.length > 1 ? [status.slice(0, 1), status.slice(1)] : [status];
    return html`<div
      class=${classMap({ head: true, on })}
      role="button"
      tabindex="0"
      aria-label=${[name, ...status.map((p) => p.text)].join(", ")}
      ${actionHandler({ hasHold: true })}
      @dpc-action=${(ev: CustomEvent<{ action: ActionKind }>) => this._headAction(ev.detail.action)}
    >
      <button
        class=${classMap({ icon: true, on, ring: !!level, pending: this._pending.has("power") })}
        aria-label=${toggle ? this._t(toggle.service.endsWith("off") || toggle.data.hvac_mode === "off" ? "turn_off" : "turn_on", { name }) : name}
        ${actionHandler({})}
        @pointerdown=${stop}
        @pointerup=${stop}
        @keydown=${stop}
        @click=${stop}
        @dpc-action=${() => (toggle ? this._toggle(s, toggle) : this._headAction("tap"))}
      >
        ${level
          ? svg`<svg viewBox="0 0 52 52" class=${level.low ? "low" : ""} aria-hidden="true">
              <circle class="all" cx="26" cy="26" r="23.5"></circle>
              ${level.value > 0 ? svg`<circle class="left" cx="26" cy="26" r="23.5" pathLength="100" stroke-dasharray="${level.value} 100"></circle>` : nothing}
            </svg>`
          : nothing}
        ${config.icon
          ? html`<ha-icon .icon=${config.icon}></ha-icon>`
          : html`<ha-state-icon .hass=${hass} .stateObj=${s}></ha-state-icon>`}
      </button>
      <div class="x">
        <div class="name">${name}</div>
        ${lines.map(
          (l) => html`<div class="status">${l.map((p, i) => html`${i ? " · " : ""}<span class=${p.warn ? "warn" : ""}>${p.text}</span>`)}</div>`
        )}
      </div>
      ${reading
        ? html`<div class="reading">
            <div class=${classMap({ big: true, text: reading.number === undefined })}>
              ${reading.value}${reading.unit && reading.unit.length <= 2 ? html`<sup>${reading.unit}</sup>` : nothing}
            </div>
            ${this._readingName(reading)}
          </div>`
        : nothing}
      ${withSwitch
        ? html`<button
            class="switch"
            role="switch"
            aria-checked=${switchOn ? "true" : "false"}
            aria-label=${name}
            ?disabled=${!toggle}
            @pointerdown=${stop}
            @pointerup=${stop}
            @keydown=${stop}
            @click=${(ev: Event) => {
              stop(ev);
              if (toggle) this._toggle(s, toggle);
            }}
          >
            <i></i>
          </button>`
        : nothing}
    </div>`;
  }

  /** Under the number: the configured text, and the unit when it is too long to sit beside it. */
  private _readingName(r: Reading) {
    const vacuum = domainOf(this._config!.entity) === "vacuum" && !this._config!.reading;
    const name = this._config!.reading_name ?? (vacuum ? this._t("battery") : "");
    const text = [name, r.unit.length > 2 ? r.unit : ""].filter(Boolean).join(" ");
    return text ? html`<div class="status">${text}</div>` : nothing;
  }

  private _renderTarget(t: Target, goal: number, reading: Reading | undefined, on: boolean) {
    const hass = this.hass!;
    const at = position(t, goal);
    // Only a reading of the same kind belongs on the scale (a PM2.5 value doesn't).
    const sameKind = t.unit === "%" ? reading?.unit === "%" : reading?.unit === "°";
    const now = reading?.number !== undefined && sameKind ? position(t, reading.number) : undefined;
    const text = `${formatNumber(hass, goal, t.step)}${t.unit}`;
    return html`<div class="target" style=${styleMap({ "--k": on ? "var(--c)" : "var(--secondary-text-color)" })}>
      <button class="round" aria-label=${this._t("lower")} @click=${() => this._nudgeTarget(t, goal, -1)}><ha-icon icon="mdi:minus"></ha-icon></button>
      <div
        class=${classMap({ slider: true, dragging: this._drag !== undefined })}
        role="slider"
        tabindex="0"
        aria-label=${this._t("target")}
        aria-valuemin=${t.min}
        aria-valuemax=${t.max}
        aria-valuenow=${goal}
        aria-valuetext=${text}
        @pointerdown=${(ev: PointerEvent) => this._dragStart(ev, t)}
        @pointermove=${(ev: PointerEvent) => this._dragMove(ev, t)}
        @pointerup=${() => this._dragEnd(t)}
        @pointercancel=${() => (this._drag = undefined)}
        @keydown=${(ev: KeyboardEvent) => this._sliderKey(ev, t, goal)}
      >
        <div class="rail">
          <div class="line"></div>
          ${now !== undefined
            ? html`<div class="fill" style=${styleMap({ left: `${Math.min(at, now)}%`, width: `${Math.abs(at - now)}%` })}></div>
                <div class="now" style=${styleMap({ left: `${now}%` })}></div>`
            : nothing}
          <div class="knob" style=${styleMap({ left: `${at}%` })}></div>
          <div class="goal" style=${styleMap({ left: `${at}%` })}>${text}</div>
        </div>
      </div>
      <button class="round" aria-label=${this._t("raise")} @click=${() => this._nudgeTarget(t, goal, 1)}><ha-icon icon="mdi:plus"></ha-icon></button>
    </div>`;
  }

  private _renderModes() {
    const config = this._config!;
    const modes = modesOf(this.hass!, config, this._pending.get("mode")?.value as string | undefined);
    if (!modes.length) return nothing;
    const names = !config.compact;
    return html`<div class="modes" style=${styleMap({ "grid-template-columns": `repeat(${modeColumns(modes.length)}, minmax(0, 1fr))` })}>
      ${modes.map(
        (m) => html`<button
          class=${classMap({ mode: true, active: m.active, pending: m.active && this._pending.has("mode") })}
          title=${m.name}
          aria-label=${m.name}
          aria-pressed=${m.active ? "true" : "false"}
          @click=${() => this._setMode(m)}
        >
          <ha-icon .icon=${m.icon}></ha-icon>${names ? html`<span>${m.name}</span>` : nothing}
        </button>`
      )}
    </div>`;
  }

  private _renderSelects() {
    const list = selectsOf(this.hass!, this._config!);
    if (!list.length) return nothing;
    return html`<div class="picks">
      ${list.map((p) => {
        const value = String(this._pending.get(p.key)?.value ?? p.value);
        const label = p.label ? this._t(p.label) : p.name ?? p.key;
        return html`<label class="pick">
          <ha-icon .icon=${p.icon}></ha-icon><span class="text"
            ><b>${p.options.find((o) => o.value === value)?.name ?? value}</b><span>${label}</span></span
          ><ha-icon icon="mdi:chevron-down"></ha-icon>
          <select aria-label=${label} @change=${(ev: Event) => this._setSelect(p, (ev.target as HTMLSelectElement).value)}>
            ${p.options.map((o) => html`<option value=${o.value} .selected=${o.value === value}>${o.name}</option>`)}
          </select>
        </label>`;
      })}
    </div>`;
  }

  private _renderVacuum(s: HassEntity) {
    const hass = this.hass!;
    const config = this._config!;
    const rooms = roomsOf(hass, config);
    const map = mapUrl(hass, config.map_entity);
    const wear = wearOf(hass, config, this._t);
    const picked = rooms.filter((r) => this._picked.has(r.area));
    const button = vacuumButton(s, picked.length);
    const label =
      button === "clean_rooms" && picked.length === 1
        ? this._t("clean_room", { room: picked[0].name })
        : this._t(button, { n: picked.length });
    const off = isUnavailable(s);
    return html`
      ${map || rooms.length
        ? html`<div class=${classMap({ clean: true, "no-map": !map || !rooms.length })}>
            ${map
              ? html`<button class=${classMap({ map: true, calm: config.map_style !== "original", dark: !!hass.themes?.darkMode })} aria-label=${this._t("map")} @click=${() => this._moreInfo(config.map_entity!)}>
                  <img src=${map} alt="" />
                </button>`
              : nothing}
            ${rooms.length ? html`<div class="rooms">${rooms.map((r) => this._renderRoom(r))}</div>` : nothing}
          </div>`
        : nothing}
      <div class="run">
        <button class="go" ?disabled=${off} @click=${() => this._run(button, picked)}>
          <ha-icon .icon=${button === "pause" ? "mdi:pause" : "mdi:play"}></ha-icon>${label}
        </button>
        <button class="round" title=${this._t("dock")} aria-label=${this._t("dock")} ?disabled=${off} @click=${() => this._call(vacuumCall(config.entity, "dock"))}>
          <ha-icon icon="mdi:home-import-outline"></ha-icon>
        </button>
        <button class="round" title=${this._t("locate")} aria-label=${this._t("locate")} ?disabled=${off} @click=${() => this._call(vacuumCall(config.entity, "locate"))}>
          <ha-icon icon="mdi:map-marker-radius"></ha-icon>
        </button>
      </div>
      ${wear.length
        ? html`<div class="wear">
            ${wear.map((w) => html`<div class=${w.low ? "low" : ""} style=${styleMap({ "--w": `${w.value}%` })}><span>${w.name}</span><b>${formatNumber(hass, w.value, 1)}%</b><i></i></div>`)}
          </div>`
        : nothing}
    `;
  }

  private _renderRoom(r: Room) {
    const picked = this._picked.has(r.area);
    return html`<button class=${classMap({ room: true, active: picked || r.now })} aria-pressed=${picked ? "true" : "false"} @click=${() => this._pick(r.area)}>
      <ha-icon .icon=${r.icon}></ha-icon><span>${r.name}</span>${r.now ? html`<small>${this._t("room_now")}</small>` : nothing}
    </button>`;
  }

  // ---- Controls -----------------------------------------------------------

  private _dragStart(ev: PointerEvent, t: Target) {
    if (ev.button !== 0) return;
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
    this._drag = this._valueAt(ev, t);
  }

  private _dragMove(ev: PointerEvent, t: Target) {
    if (this._drag !== undefined) this._drag = this._valueAt(ev, t);
  }

  private _dragEnd(t: Target) {
    if (this._drag === undefined) return;
    const v = this._drag;
    this._drag = undefined;
    this._setTarget(t, v);
  }

  private _valueAt(ev: PointerEvent, t: Target): number {
    const r = (ev.currentTarget as HTMLElement).querySelector(".rail")!.getBoundingClientRect();
    return snap(t, t.min + (Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width))) * (t.max - t.min));
  }

  private _sliderKey(ev: KeyboardEvent, t: Target, goal: number) {
    const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
    if (dir) this._nudgeTarget(t, goal, dir);
    else if (ev.key === "Home") this._setTarget(t, t.min, NUDGE_MS);
    else if (ev.key === "End") this._setTarget(t, t.max, NUDGE_MS);
    else return;
    ev.preventDefault();
  }

  private _nudgeTarget(t: Target, goal: number, dir: number) {
    this._setTarget(t, snap(t, goal + dir * t.step), NUDGE_MS);
  }

  private _setTarget(t: Target, value: number, wait = 0) {
    const entity = this._config!.entity;
    if (this._nudge) window.clearTimeout(this._nudge);
    this._nudge = undefined;
    this._setPending("target", value, entity);
    const send = () => {
      this._nudge = undefined;
      this._call({ domain: t.service[0], service: t.service[1], data: { [t.field]: value }, entity }, "target");
    };
    if (wait) this._nudge = window.setTimeout(send, wait);
    else send();
  }

  private _setMode(m: Mode) {
    const entity = modeEntityOf(this._config!)!;
    const call = modeCall(entity, m.option, m.active);
    if (!call) return;
    this._setPending("mode", m.active ? "off" : m.option, entity);
    this._call(call, "mode");
  }

  private _setSelect(p: Select, option: string) {
    const call = p.call(option);
    this._setPending(p.key, option, call.entity);
    this._call(call, p.key);
  }

  private _toggle(s: HassEntity, call: ServiceCall) {
    this._setPending("power", s.state === "off" ? "on" : "off", s.entity_id);
    this._call(call, "power");
  }

  private _pick(area: string) {
    const next = new Set(this._picked);
    if (!next.delete(area)) next.add(area);
    this._picked = next;
  }

  private _run(button: ReturnType<typeof vacuumButton>, rooms: Room[]) {
    this._call(vacuumCall(this._config!.entity, button, rooms.map((r) => r.area)));
    if (button === "clean_rooms") this._picked = new Set();
  }

  /** Call the action. Home Assistant shows its own message when it fails; the control then falls back. */
  private async _call(c: ServiceCall, key?: string) {
    try {
      await this.hass!.callService(c.domain, c.service, c.data, { entity_id: c.entity });
    } catch {
      const p = key ? this._pending.get(key) : undefined;
      if (p) {
        window.clearTimeout(p.timer);
        this._pending.delete(key!);
      }
      this.requestUpdate();
    }
  }

  private _setPending(key: string, value: string | number, entity: string) {
    const old = this._pending.get(key);
    if (old) window.clearTimeout(old.timer);
    const timer = window.setTimeout(() => {
      this._pending.delete(key);
      this.requestUpdate();
    }, PENDING_MS);
    this._pending.set(key, { value, entity, snapshot: this.hass?.states[entity], timer });
    this.requestUpdate();
  }

  private _clearPending() {
    if (this._nudge) window.clearTimeout(this._nudge);
    this._nudge = undefined;
    for (const p of this._pending.values()) window.clearTimeout(p.timer);
    this._pending.clear();
  }

  private _moreInfo(entityId: string) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }

  /** Hand the action to Home Assistant's own handler (confirmation, navigate, perform-action, etc.). */
  private _headAction(action: ActionKind) {
    const c = this._config!;
    const more: ActionConfig = { action: "more-info" };
    const config = { entity: c.entity, tap_action: c.tap_action ?? more, hold_action: c.hold_action ?? more };
    this.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true, detail: { config, action } }));
  }
}

/** Keeps a press on a control in the header from also reaching the header under it. */
function stop(ev: Event) {
  ev.stopPropagation();
}

if (!customElements.get("device-pulse-card")) {
  customElements.define("device-pulse-card", DevicePulseCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "device-pulse-card",
    name: "Device Pulse Card",
    description: "One device in full: an air conditioner, dehumidifier, purifier, vacuum or switch, with its reading, target and modes.",
    preview: true,
  });
}
