// Pure logic: hass + config in, plain data out. No DOM, unit-tested in test/device.test.mjs.
import type {
  AlertConfig,
  ConditionConfig,
  DevicePulseCardConfig,
  HassEntity,
  HomeAssistant,
  ModeConfig,
  RoomConfig,
  Source,
} from "./types";

export const domainOf = (id: string) => id.split(".")[0];
const UNAVAILABLE = new Set(["unavailable", "unknown"]);
export const isUnavailable = (s?: HassEntity) => !s || UNAVAILABLE.has(s.state);

/** Things with a plain on/off switch at the end of the card. */
const SWITCH_DOMAINS = new Set(["switch", "input_boolean", "light"]);
export const hasSwitch = (id: string) => SWITCH_DOMAINS.has(domainOf(id));

const VACUUM_BUSY = new Set(["cleaning", "returning"]);

/** The device is doing something: the card takes its colour. */
export function isActive(s?: HassEntity): boolean {
  if (!s || isUnavailable(s)) return false;
  if (domainOf(s.entity_id) === "vacuum") return VACUUM_BUSY.has(s.state);
  return !["off", "idle", "standby", "docked", "paused"].includes(s.state);
}

// ---- Values ------------------------------------------------------------------------------------------

export const isEntityId = (source: Source) => /^[a-z_]+\.[a-z0-9_]+$/.test(source);

/** A finite number, or undefined for anything that isn't one (empty text and null included). */
export function num(v: unknown): number | undefined {
  if (v === null || v === undefined || v === "" || typeof v === "boolean") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

/** The raw value behind a source: an entity's state, or an attribute of the main entity. */
export function rawValue(hass: HomeAssistant, s: HassEntity | undefined, source: Source): unknown {
  if (isEntityId(source)) {
    const o = hass.states[source];
    return isUnavailable(o) ? undefined : o.state;
  }
  return s?.attributes[source] ?? undefined;
}

/** A source as text, the way Home Assistant writes it. */
export function formatSource(hass: HomeAssistant, s: HassEntity | undefined, source: Source): string {
  const raw = rawValue(hass, s, source);
  if (raw === undefined || raw === "") return "";
  try {
    if (isEntityId(source)) return hass.formatEntityState?.(hass.states[source]) ?? String(raw);
    return hass.formatEntityAttributeValue?.(s!, source) ?? String(raw);
  } catch {
    return String(raw);
  }
}

/** A number as the user's language writes it, with at most one decimal. */
export function formatNumber(hass: HomeAssistant, n: number, step = 0.1): string {
  const digits = step >= 1 && Number.isInteger(n) ? 0 : 1;
  return new Intl.NumberFormat(hass.locale?.language || hass.language || "en", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(n);
}

export interface Reading {
  value: string;
  unit: string;
  /** The number itself, for the marker on the target slider. */
  number?: number;
  source: Source;
}

const DEFAULT_READING: Record<string, Source> = {
  climate: "current_temperature",
  humidifier: "current_humidity",
  fan: "percentage",
  vacuum: "battery",
};

/** The large number at the end of the header. */
export function readingOf(hass: HomeAssistant, config: DevicePulseCardConfig): Reading | undefined {
  if (config.reading === "none") return undefined;
  const s = hass.states[config.entity];
  const source = config.reading ?? DEFAULT_READING[domainOf(config.entity)];
  if (!source || !s) return undefined;
  const raw = rawValue(hass, s, source);
  if (raw === undefined) return undefined;
  const n = num(raw);
  let unit = "";
  // "°" alone, like the target under it: which one it is, is never in doubt at home.
  if (isEntityId(source)) unit = String(hass.states[source].attributes.unit_of_measurement ?? "").replace(/^°[CF]$/, "°");
  else if (/humidity|percentage|battery/.test(source)) unit = "%";
  else if (/temperature/.test(source)) unit = "°";
  return { value: n === undefined ? formatSource(hass, s, source) : formatNumber(hass, n), unit, number: n, source };
}

// ---- Target ------------------------------------------------------------------------------------------

export interface Target {
  value: number;
  min: number;
  max: number;
  step: number;
  /** What follows the number on the slider. */
  unit: "°" | "%";
  service: [string, string];
  field: string;
}

/** What the slider sets. Nothing for a device without one target (a climate in heat_cool with two). */
export function targetOf(s: HassEntity | undefined, config: Pick<DevicePulseCardConfig, "target">): Target | undefined {
  if (!s || isUnavailable(s) || config.target === false) return undefined;
  const a = s.attributes;
  const d = domainOf(s.entity_id);
  if (d === "climate") {
    const value = num(a.temperature);
    if (value === undefined) return undefined;
    return { value, min: num(a.min_temp) ?? 7, max: num(a.max_temp) ?? 35, step: num(a.target_temp_step) || 0.5, unit: "°", service: ["climate", "set_temperature"], field: "temperature" };
  }
  if (d === "humidifier") {
    const value = num(a.humidity);
    if (value === undefined) return undefined;
    return { value, min: num(a.min_humidity) ?? 0, max: num(a.max_humidity) ?? 100, step: num(a.target_humidity_step) || 1, unit: "%", service: ["humidifier", "set_humidity"], field: "humidity" };
  }
  return undefined;
}

/** Nearest allowed value: on the device's step, counted from its minimum, and inside its range. */
export function snap(t: Pick<Target, "min" | "max" | "step">, v: number): number {
  const stepped = t.min + Math.round((v - t.min) / t.step) * t.step;
  return Number(Math.min(t.max, Math.max(t.min, stepped)).toFixed(3));
}

/** Where a value sits on the slider, 0–100, kept inside it. */
export const position = (t: Pick<Target, "min" | "max">, v: number): number =>
  t.max <= t.min ? 0 : Math.min(100, Math.max(0, ((v - t.min) / (t.max - t.min)) * 100));

// ---- Modes -------------------------------------------------------------------------------------------

export interface Mode {
  option: string;
  name: string;
  icon: string;
  active: boolean;
}

const ICONS: [RegExp, string][] = [
  [/sleep|night|ύπνο|νύχτ/i, "mdi:power-sleep"],
  [/clothes|laundry|ρούχ/i, "mdi:tshirt-crew"],
  [/shoe|παπούτσ/i, "mdi:shoe-formal"],
  [/continuous|συνεχ/i, "mdi:infinity"],
  [/turbo|boost|max|full|strong|ενισχ/i, "mdi:rocket-launch-outline"],
  [/heat_cool/i, "mdi:sun-snowflake-variant"],
  [/auto|smart|αυτόματ/i, "mdi:autorenew"],
  [/manual|favou?rite|custom|χειροκίνητ/i, "mdi:hand-back-right"],
  [/silent|quiet|σιγ|αθόρυβ/i, "mdi:volume-off"],
  [/^low$|^1$|χαμηλ/i, "mdi:fan-speed-1"],
  [/medium|middle|^mid$|^2$|μεσαί/i, "mdi:fan-speed-2"],
  [/^high$|^3$|υψηλ/i, "mdi:fan-speed-3"],
  [/eco|οικολ/i, "mdi:leaf"],
  [/heat|warm|θέρμ/i, "mdi:fire"],
  [/cool|cold|ψύξ/i, "mdi:snowflake"],
  [/dry|αφύγρ|ξηρ/i, "mdi:water-percent"],
  [/fan|ανεμ/i, "mdi:fan"],
  [/away|έξω/i, "mdi:home-export-outline"],
  [/comfort|άνεσ/i, "mdi:sofa-outline"],
];
export const guessIcon = (option: string) => ICONS.find(([re]) => re.test(option))?.[1] ?? "mdi:tune-variant";

interface ModeKind {
  list: string;
  /** The attribute with the current mode; the state itself when missing. */
  current?: string;
  service: string;
  field: string;
}
const MODE_KINDS: Record<string, ModeKind> = {
  climate: { list: "hvac_modes", service: "set_hvac_mode", field: "hvac_mode" },
  humidifier: { list: "available_modes", current: "mode", service: "set_mode", field: "mode" },
  fan: { list: "preset_modes", current: "preset_mode", service: "set_preset_mode", field: "preset_mode" },
  select: { list: "options", service: "select_option", field: "option" },
  input_select: { list: "options", service: "select_option", field: "option" },
};

export const prettify = (v: string) => {
  const t = v.replace(/_/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** An option's name as Home Assistant translates it. */
function optionName(hass: HomeAssistant, s: HassEntity, option: string, attribute?: string): string {
  try {
    const v = attribute ? hass.formatEntityAttributeValue?.(s, attribute, option) : hass.formatEntityState?.(s, option);
    if (v) return v === option ? prettify(v) : v;
  } catch {
    /* older frontends */
  }
  return prettify(option);
}

export const modeEntityOf = (config: DevicePulseCardConfig) => (config.mode_entity === "none" ? undefined : config.mode_entity ?? config.entity);

/** The mode buttons. `off` is never one of them: the icon turns the device off. */
export function modesOf(hass: HomeAssistant, config: DevicePulseCardConfig, pending?: string): Mode[] {
  const id = modeEntityOf(config);
  const s = id ? hass.states[id] : undefined;
  const kind = id ? MODE_KINDS[domainOf(id)] : undefined;
  if (!s || !kind || isUnavailable(s)) return [];
  const available: string[] = Array.isArray(s.attributes[kind.list]) ? s.attributes[kind.list].map(String) : [];
  const wanted: ModeConfig[] = config.modes
    ? config.modes.map((m) => (typeof m === "string" ? { option: m } : m)).filter((m) => available.includes(m.option))
    : available.filter((o) => o !== "off").map((option) => ({ option }));
  const current = pending ?? String(kind.current ? s.attributes[kind.current] ?? "" : s.state);
  return wanted.map((m) => ({
    option: m.option,
    name: m.name ?? optionName(hass, s, m.option, kind.current),
    icon: m.icon ?? guessIcon(m.option),
    active: m.option === current,
  }));
}

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
  entity: string;
}

/** Tapping a mode sets it. Tapping the lit HVAC mode turns the climate device off. */
export function modeCall(entity: string, option: string, active: boolean): ServiceCall | undefined {
  const d = domainOf(entity);
  const kind = MODE_KINDS[d];
  if (!kind) return undefined;
  if (active && d !== "climate") return undefined;
  return { domain: d, service: kind.service, data: { [kind.field]: active ? "off" : option }, entity };
}

/** What the icon (and the switch) does: on/off where the device supports it, else nothing. */
export function toggleCall(s: HassEntity | undefined): ServiceCall | undefined {
  if (!s || isUnavailable(s)) return undefined;
  const d = domainOf(s.entity_id);
  if (d === "climate") {
    const f = Number(s.attributes.supported_features) || 0;
    // ClimateEntityFeature.TURN_OFF = 128, TURN_ON = 256.
    if ((f & 384) === 384) return { domain: d, service: s.state === "off" ? "turn_on" : "turn_off", data: {}, entity: s.entity_id };
    const modes: string[] = s.attributes.hvac_modes ?? [];
    const to = s.state === "off" ? modes.find((m) => m !== "off") : modes.includes("off") ? "off" : undefined;
    return to ? { domain: d, service: "set_hvac_mode", data: { hvac_mode: to }, entity: s.entity_id } : undefined;
  }
  if (d === "humidifier" || d === "fan" || SWITCH_DOMAINS.has(d)) {
    return { domain: d, service: s.state === "off" ? "turn_on" : "turn_off", data: {}, entity: s.entity_id };
  }
  return undefined;
}

// ---- Drop-downs --------------------------------------------------------------------------------------

export interface Select {
  key: string;
  /** Localisation key, or undefined when `name` is the entity's own. */
  label?: string;
  name?: string;
  icon: string;
  value: string;
  options: { value: string; name: string }[];
  call: (option: string) => ServiceCall;
}

const CLIMATE_SELECTS: Record<string, { list: string; label: string; icon: string }> = {
  fan_mode: { list: "fan_modes", label: "speed", icon: "mdi:fan" },
  swing_mode: { list: "swing_modes", label: "swing", icon: "mdi:arrow-oscillating" },
  preset_mode: { list: "preset_modes", label: "preset", icon: "mdi:tune-variant" },
};

export function selectsOf(hass: HomeAssistant, config: DevicePulseCardConfig): Select[] {
  const s = hass.states[config.entity];
  if (!s || isUnavailable(s)) return [];
  const climate = domainOf(config.entity) === "climate";
  const wanted = config.selects ?? (climate ? ["fan_mode", "swing_mode"] : []);
  const out: Select[] = [];
  for (const key of wanted) {
    if (isEntityId(key)) {
      const o = hass.states[key];
      const d = domainOf(key);
      if (!o || isUnavailable(o) || !MODE_KINDS[d] || MODE_KINDS[d].field !== "option") continue;
      const options: string[] = o.attributes.options ?? [];
      out.push({
        key,
        name: String(o.attributes.friendly_name ?? key),
        icon: String(o.attributes.icon ?? "mdi:form-dropdown"),
        value: o.state,
        options: options.map((v) => ({ value: v, name: optionName(hass, o, v) })),
        call: (option) => ({ domain: d, service: "select_option", data: { option }, entity: key }),
      });
    } else if (climate && CLIMATE_SELECTS[key]) {
      const def = CLIMATE_SELECTS[key];
      const options: unknown = s.attributes[def.list];
      if (!Array.isArray(options) || !options.length) continue;
      out.push({
        key,
        label: def.label,
        icon: def.icon,
        value: String(s.attributes[key] ?? ""),
        options: options.map((v) => ({ value: String(v), name: optionName(hass, s, String(v), key) })),
        call: (option) => ({ domain: "climate", service: `set_${key}`, data: { [key]: option }, entity: config.entity }),
      });
    }
  }
  return out;
}

// ---- Conditions --------------------------------------------------------------------------------------

export function conditionMet(hass: HomeAssistant, c: ConditionConfig, fallback?: string): boolean {
  const s = hass.states[c.entity ?? fallback ?? ""];
  if (!s || isUnavailable(s)) return false;
  const raw = c.attribute ? s.attributes[c.attribute] : s.state;
  if (raw === undefined || raw === null) return false;
  if (c.state === undefined && c.above === undefined && c.below === undefined) return false;
  if (c.state !== undefined) {
    const wanted = (Array.isArray(c.state) ? c.state : [c.state]).map(String);
    if (!wanted.includes(String(raw))) return false;
  }
  if (c.above !== undefined || c.below !== undefined) {
    const n = num(raw);
    if (n === undefined) return false;
    if (c.above !== undefined && !(n > c.above)) return false;
    if (c.below !== undefined && !(n < c.below)) return false;
  }
  return true;
}

export const activeAlerts = (hass: HomeAssistant, alerts: AlertConfig[]) => alerts.filter((a) => conditionMet(hass, a));

/** Whether "since when" is known: only a state says when it began, a number or an attribute doesn't. */
export const knowsSince = (c: ConditionConfig) => c.state !== undefined && !c.attribute;

// ---- The line under the name -------------------------------------------------------------------------

export interface StatusPart {
  text: string;
  warn?: boolean;
}
type T = (key: string, vars?: Record<string, string | number>) => string;

/** "Heating to 23°", "Docked", "Auto": what the device is doing, in Home Assistant's own words. */
export function doing(hass: HomeAssistant, config: DevicePulseCardConfig, t: T, targetValue?: number): string {
  const s = hass.states[config.entity];
  const state = formatSource(hass, s, config.entity) || s.state;
  if (isUnavailable(s)) return (hass.formatEntityState?.(s) ?? t("unavailable")) || t("unavailable");
  const d = domainOf(s.entity_id);
  const target = targetOf(s, {});
  const goal = target ? `${formatNumber(hass, targetValue ?? target.value, target.step)}${target.unit}` : "";
  if (d === "climate" && s.state !== "off") {
    const action = String(s.attributes.hvac_action ?? "");
    const label = action && action !== "off" ? optionName(hass, s, action, "hvac_action") : state;
    const aims = action ? ["heating", "cooling", "preheating"].includes(action) : ["heat", "cool"].includes(s.state);
    return aims && goal ? t("to_target", { state: label, target: goal }) : label;
  }
  if (d === "humidifier" && s.state === "on" && goal) {
    const now = num(s.attributes.current_humidity);
    const drying = s.attributes.device_class === "dehumidifier";
    const needed = now === undefined || (drying ? now > (targetValue ?? target!.value) : now < (targetValue ?? target!.value));
    return needed ? t("to_target", { state: t(drying ? "drying" : "humidifying"), target: goal }) : state;
  }
  if (d === "fan" && s.state === "on" && s.attributes.preset_mode) {
    return optionName(hass, s, String(s.attributes.preset_mode), "preset_mode");
  }
  return state;
}

/** The part's percentage left, with its warning. */
export function levelOf(hass: HomeAssistant, config: DevicePulseCardConfig): { value: number; low: boolean } | undefined {
  if (!config.level) return undefined;
  const n = num(rawValue(hass, hass.states[config.entity], config.level));
  if (n === undefined) return undefined;
  const value = Math.min(100, Math.max(0, n));
  return { value, low: value <= (config.level_warn ?? 10) };
}

/** "Thu 14:20", or "14:20" when it is today. In the server's time zone if the profile says so. */
export function formatWhen(hass: HomeAssistant, iso: unknown, now = Date.now()): string {
  const at = typeof iso === "string" ? Date.parse(iso) : NaN;
  if (Number.isNaN(at) || at < now) return "";
  const lang = hass.locale?.language || hass.language || "en";
  const timeZone = hass.locale?.time_zone === "server" ? hass.config?.time_zone : undefined;
  const day = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone, dateStyle: "short" }).format(ms);
  const tf = hass.locale?.time_format;
  return new Intl.DateTimeFormat(lang, {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    ...(tf === "24" ? { hourCycle: "h23" as const } : tf === "12" ? { hour12: true } : {}),
    ...(day(at) === day(now) ? {} : at - now < 6 * 86_400_000 ? { weekday: "short" as const } : { day: "numeric" as const, month: "short" as const }),
  }).format(at);
}

// ---- Vacuums -----------------------------------------------------------------------------------------

export interface Room {
  area: string;
  name: string;
  icon: string;
  now: boolean;
}

const same = (a: string, b: string) => a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase();

export function roomsOf(hass: HomeAssistant, config: DevicePulseCardConfig): Room[] {
  const cleaning = hass.states[config.entity]?.state === "cleaning";
  const here = config.room_entity && !isUnavailable(hass.states[config.room_entity]) ? hass.states[config.room_entity].state : "";
  return (config.rooms ?? [])
    .map((r): RoomConfig => (typeof r === "string" ? { area: r } : r))
    .filter((r) => r && r.area)
    .map((r) => {
      const area = hass.areas?.[r.area];
      const name = r.name ?? area?.name ?? prettify(r.area);
      return {
        area: r.area,
        name,
        icon: r.icon ?? area?.icon ?? "mdi:floor-plan",
        now: cleaning && !!here && (same(here, name) || same(here, area?.name ?? "") || same(here, r.area)),
      };
    });
}

export type VacuumButton = "pause" | "resume" | "clean_rooms" | "clean_all";

export function vacuumButton(s: HassEntity, picked: number): VacuumButton {
  if (s.state === "cleaning") return "pause";
  if (s.state === "paused" && !picked) return "resume";
  return picked ? "clean_rooms" : "clean_all";
}

export function vacuumCall(entity: string, button: VacuumButton | "dock" | "locate", areas: string[] = []): ServiceCall {
  const service = { pause: "pause", resume: "start", clean_rooms: "clean_area", clean_all: "start", dock: "return_to_base", locate: "locate" }[button];
  return { domain: "vacuum", service, data: button === "clean_rooms" ? { cleaning_area_id: areas } : {}, entity };
}

/** What the Dreame integration reports on the vacuum itself. */
const WEAR_ATTRIBUTES: [string, string][] = [
  ["filter_left", "filter"],
  ["side_brush_left", "side_brush"],
  ["main_brush_left", "main_brush"],
];

export interface Wear {
  name: string;
  value: number;
  low: boolean;
}

export function wearOf(hass: HomeAssistant, config: DevicePulseCardConfig, t: T): Wear[] {
  const s = hass.states[config.entity];
  if (!s || domainOf(config.entity) !== "vacuum") return [];
  const items = config.wear
    ? config.wear.map((w) => (typeof w === "string" ? { source: w, name: undefined } : w))
    : WEAR_ATTRIBUTES.map(([source]) => ({ source, name: undefined }));
  const out: Wear[] = [];
  for (const w of items) {
    const n = num(rawValue(hass, s, w.source));
    if (n === undefined) continue;
    const known = WEAR_ATTRIBUTES.find(([a]) => a === w.source)?.[1];
    const name = w.name ?? (known ? t(known) : String(hass.states[w.source]?.attributes.friendly_name ?? prettify(w.source)));
    out.push({ name, value: Math.min(100, Math.max(0, n)), low: n <= 10 });
  }
  return out;
}

/** The map picture's address; it changes with the entity, so a cleaning vacuum's map moves on. */
export function mapUrl(hass: HomeAssistant, id: string | undefined): string | undefined {
  const s = id ? hass.states[id] : undefined;
  const path = s && !isUnavailable(s) ? s.attributes.entity_picture : undefined;
  if (typeof path !== "string" || !path) return undefined;
  if (path.startsWith("data:")) return path;
  const url = `${path}${path.includes("?") ? "&" : "?"}v=${Date.parse(s!.last_updated) || 0}`;
  return path.startsWith("/") && hass.hassUrl ? hass.hassUrl(url) : url;
}

// ---- Colour and updates ------------------------------------------------------------------------------

/** A HA colour name (`amber`) or any CSS colour. Same as the other Pulse cards. */
export function cssColor(color: string): string {
  if (/^(#|rgb|hsl|var\()/i.test(color)) return color;
  if (color === "primary" || color === "accent") return `var(--${color}-color)`;
  return `var(--${color}-color, ${color})`;
}

/** The device's colour while it runs: the config's, else Home Assistant's state colour for it. */
export function deviceColor(s: HassEntity, color?: string): string {
  if (color) return cssColor(color);
  const d = domainOf(s.entity_id);
  if (d === "vacuum") return "var(--dpc-accent)";
  const st = s.state.replace(/[^a-z0-9_]/gi, "_");
  return `var(--state-${d}-${st}-color, var(--state-${d}-active-color, var(--state-active-color, var(--dpc-active))))`;
}

export function watchedEntities(config: DevicePulseCardConfig): Set<string> {
  const out = new Set<string>([config.entity]);
  const add = (v?: string) => v && isEntityId(v) && out.add(v);
  [config.reading, config.mode_entity, config.level, config.schedule_entity, config.map_entity, config.room_entity, config.last_clean_entity].forEach(add);
  (config.info ?? []).forEach(add);
  (config.selects ?? []).forEach(add);
  (config.warnings ?? []).forEach((w) => add(w?.entity));
  (config.wear ?? []).forEach((w) => add(typeof w === "string" ? w : w?.source));
  return out;
}

/** Buttons per line: up to five in one line, more in two even ones. */
export const modeColumns = (n: number) => (n <= 5 ? Math.max(1, n) : Math.ceil(n / 2));
