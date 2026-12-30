import { LitElement, html, css, nothing } from "lit";
import { property, state } from "lit/decorators.js";

import type { HomeAssistant } from "./types";
import { domainOf } from "./device";
import { localize } from "./localize";
import { fireEvent, loadHaElements } from "./ha";

type Schema = Record<string, unknown>;
type Config = Record<string, unknown> & { type: string };

/** Left out of the YAML when they equal the default. An empty list is kept: it means "none". */
const DEFAULTS: Record<string, unknown> = { compact: false, target: true, map_style: "calm", level_warn: 10 };

export function cleanConfig(v: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(v).filter(([k, x]) => x !== undefined && x !== null && x !== "" && DEFAULTS[k] !== x));
}

const styles = css`
  :host {
    display: block;
  }
  .hint {
    margin: 0 0 12px;
    font-size: 13px;
    color: var(--secondary-text-color);
  }
`;

abstract class FormEditor extends LitElement {
  static styles = styles;
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() protected _config?: Config;
  @state() private _ready = false;

  connectedCallback(): void {
    super.connectedCallback();
    loadHaElements().then(() => (this._ready = true));
  }

  setConfig(config: Config): void {
    this._config = config;
  }

  protected abstract _schema(): Schema[];
  protected _hint = "";
  protected _t = (key: string) => localize(this.hass, key);

  private _label = (s: { name: string }) => {
    const key = `ed_${s.name}`;
    const v = this._t(key);
    return v === key ? s.name : v;
  };

  private _changed(ev: CustomEvent) {
    ev.stopPropagation();
    this._config = { ...cleanConfig(ev.detail.value), type: this._config!.type };
    fireEvent(this, "config-changed", { config: this._config });
  }

  protected render() {
    if (!this.hass || !this._config || !this._ready) return nothing;
    return html`${this._hint ? html`<p class="hint">${this._t(this._hint)}</p>` : nothing}
      <ha-form
        .hass=${this.hass}
        .data=${this._data()}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>`;
  }

  protected _data(): Record<string, unknown> {
    return this._config!;
  }
}

const entity = (...domains: string[]) => ({ entity: domains.length ? { filter: domains.map((domain) => ({ domain })) } : {} });
const yaml = { object: {} };

export class DevicePulseCardEditor extends FormEditor {
  protected _data() {
    return { ...DEFAULTS, ...this._config };
  }

  protected _schema(): Schema[] {
    const t = this._t;
    const d = domainOf(String(this._config!.entity ?? ""));
    const section = (title: string, icon: string, schema: Schema[]) => ({ type: "expandable", name: "", title: t(title), icon, flatten: true, schema });
    const controls: Schema[] = [
      ...(d === "climate" || d === "humidifier" ? [{ name: "target", selector: { boolean: {} } }] : []),
      { name: "mode_entity", selector: entity("select", "input_select", "climate", "humidifier", "fan") },
      { name: "modes", selector: yaml },
      { name: "selects", selector: yaml },
    ];
    const vacuum: Schema[] = [
      { name: "map_entity", selector: entity("camera", "image") },
      {
        name: "map_style",
        selector: { select: { mode: "dropdown", options: ["calm", "original"].map((v) => ({ value: v, label: t(`ed_map_${v}`) })) } },
      },
      { name: "rooms", selector: yaml },
      { name: "room_entity", selector: entity("sensor") },
      { name: "last_clean_entity", selector: entity("sensor") },
      { name: "wear", selector: yaml },
    ];
    return [
      { name: "entity", required: true, selector: entity("climate", "humidifier", "fan", "vacuum", "switch", "input_boolean", "light") },
      { name: "name", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        flatten: true,
        schema: [
          { name: "icon", selector: { icon: {} } },
          { name: "color", selector: { ui_color: {} } },
        ],
      },
      { name: "compact", selector: { boolean: {} } },
      section("ed_section_reading", "mdi:numeric", [
        { name: "reading", selector: { text: {} } },
        { name: "reading_name", selector: { text: {} } },
        { name: "info", selector: { text: { multiple: true } } },
        { name: "level", selector: { text: {} } },
        { name: "level_name", selector: { text: {} } },
        { name: "level_warn", selector: { number: { min: 0, max: 100, mode: "box", unit_of_measurement: "%" } } },
        { name: "schedule_entity", selector: entity("switch", "schedule") },
        { name: "warnings", selector: yaml },
      ]),
      d === "vacuum" ? section("ed_section_vacuum", "mdi:robot-vacuum", vacuum) : section("ed_section_controls", "mdi:tune-variant", controls),
      section("ed_section_interactions", "mdi:gesture-tap", [
        { name: "tap_action", selector: { ui_action: {} } },
        { name: "hold_action", selector: { ui_action: {} } },
      ]),
    ];
  }
}

export class DevicePulseAlertsCardEditor extends FormEditor {
  protected _hint = "ed_alerts_hint";
  protected _schema(): Schema[] {
    return [{ name: "alerts", selector: yaml }];
  }
}

if (!customElements.get("device-pulse-card-editor")) customElements.define("device-pulse-card-editor", DevicePulseCardEditor);
if (!customElements.get("device-pulse-alerts-card-editor")) customElements.define("device-pulse-alerts-card-editor", DevicePulseAlertsCardEditor);
