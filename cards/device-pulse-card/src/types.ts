// Minimal Home Assistant frontend types used by the card.
// Kept local so the card has no dependency on custom-card-helpers (same as the other Pulse cards).

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, { entity_id: string; hidden?: boolean; device_id?: string | null }>;
  areas?: Record<string, { area_id: string; name: string; icon?: string | null }>;
  language: string;
  locale?: { language: string; time_zone?: string; time_format?: string };
  config?: { time_zone?: string };
  themes?: { darkMode?: boolean };
  hassUrl?: (path?: string) => string;
  callService: (
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>
  ) => Promise<unknown>;
  formatEntityState?: (stateObj: HassEntity, state?: string) => string;
  formatEntityAttributeValue?: (stateObj: HassEntity, attribute: string, value?: unknown) => string;
}

/** Native Home Assistant action config (subset). Passed through untouched to HA. */
export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

/**
 * Something that needs a person: met when the entity (or one of its attributes) is in `state`, or is a
 * number `above` / `below` a limit. With several of these set, all have to hold. Never met while the
 * entity is unavailable or missing.
 */
export interface ConditionConfig {
  entity?: string;
  attribute?: string;
  state?: string | string[];
  above?: number;
  below?: number;
}

/** A line shown in the warning colour next to the device's state while its condition holds. */
export interface WarningConfig extends ConditionConfig {
  text: string;
}

export interface ModeConfig {
  option: string;
  name?: string;
  icon?: string;
}

export interface RoomConfig {
  area: string;
  name?: string;
  icon?: string;
}

export interface WearConfig {
  /** A sensor entity, or an attribute of the vacuum, holding the percentage left. */
  source: string;
  name?: string;
}

/** Anywhere a "source" is taken: an entity id (it has a dot) or an attribute of the main entity. */
export type Source = string;

export interface DevicePulseCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  /** Colour while the device runs: HA colour name or any CSS colour. Default: by what it is doing. */
  color?: string;
  /** Half-width layout: icon and reading on top, icon-only modes. */
  compact?: boolean;

  /** The large number. Default: the device's own reading. `none` hides it. */
  reading?: Source;
  /** The small line under the large number. */
  reading_name?: string;

  /** The target slider of a climate or humidifier entity (default true). */
  target?: boolean;

  /** Where the modes come from. Default: the main entity. A select works too. `none` hides them. */
  mode_entity?: string;
  /** The modes to show, in order. Default: all of them. */
  modes?: Array<string | ModeConfig>;

  /** Drop-downs: `fan_mode`, `swing_mode`, `preset_mode` of a climate entity, or any select entity. */
  selects?: string[];

  /** More readings after the state: entities or attributes. */
  info?: Source[];
  /** What is left of a part (a filter), as a percentage: a ring around the icon in the compact layout. */
  level?: Source;
  level_name?: string;
  /** At or under this percentage the level is written in the warning colour (default 10). */
  level_warn?: number;
  /** An entity with a `next_trigger` attribute (Scheduler): "next Thu 14:20" while the device is off. */
  schedule_entity?: string;
  warnings?: WarningConfig[];

  // ---- Vacuums ----
  /** The map: a camera or image entity. */
  map_entity?: string;
  /** `calm` (default) draws the map in greys so it sits with the card; `original` keeps its colours. */
  map_style?: "calm" | "original";
  /** The rooms to choose from: Home Assistant areas mapped to the vacuum's own rooms. */
  rooms?: Array<string | RoomConfig>;
  /** A sensor with the room the vacuum is in; it is marked while cleaning. */
  room_entity?: string;
  /** A timestamp sensor with the last clean. */
  last_clean_entity?: string;
  /** Wear of the parts. Default: what the vacuum reports itself. An empty list hides them. */
  wear?: Array<string | WearConfig>;

  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}

export interface AlertConfig extends ConditionConfig {
  entity: string;
  /** What to do, in a few words: "Empty the dehumidifier". */
  name: string;
  /** Why: "Tank full". */
  text?: string;
  icon?: string;
  tap_action?: ActionConfig;
}

export interface DevicePulseAlertsCardConfig {
  type: string;
  alerts: AlertConfig[];
}
