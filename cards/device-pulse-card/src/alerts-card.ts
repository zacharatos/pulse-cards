import { LitElement, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";

import type { AlertConfig, DevicePulseAlertsCardConfig, HomeAssistant } from "./types";
import { activeAlerts, knowsSince } from "./device";
import { localize, relativeTime } from "./localize";
import { alertStyles } from "./styles";
import "./editor";

/** What needs a person, one row each. Takes no space on the dashboard while nothing does. */
export class DevicePulseAlertsCard extends LitElement {
  static styles = alertStyles;

  @property({ attribute: false }) hass?: HomeAssistant;
  /** Set by Home Assistant while the dashboard is edited and in the card picker. */
  @property({ type: Boolean }) preview = false;
  @state() private _config?: DevicePulseAlertsCardConfig;
  /** Home Assistant keeps the card on the page while it is hidden, so it can come back by itself. */
  connectedWhileHidden = true;
  private _ticker?: number;

  static getConfigElement() {
    return document.createElement("device-pulse-alerts-card-editor");
  }

  static getStubConfig(): Partial<DevicePulseAlertsCardConfig> {
    return { alerts: [] };
  }

  setConfig(config: DevicePulseAlertsCardConfig): void {
    if (!config || !Array.isArray(config.alerts)) throw new Error("`alerts` must be a list");
    for (const a of config.alerts) {
      if (!a || typeof a !== "object" || !a.entity || !a.name) throw new Error("Every alert needs an `entity` and a `name`");
      if (a.state === undefined && a.above === undefined && a.below === undefined) throw new Error("Every alert needs a `state`, `above` or `below`");
    }
    this._config = { ...config };
  }

  getCardSize(): number {
    return this.hidden ? 0 : 1 + (this.hass && this._config ? activeAlerts(this.hass, this._config.alerts).length : 0);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" as const };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._ticker = window.setInterval(() => this.requestUpdate(), 60_000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._ticker) window.clearInterval(this._ticker);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!changed.has("hass") || changed.size > 1) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    if (!old || !this.hass || old.locale !== this.hass.locale || old.themes !== this.hass.themes) return true;
    return (this._config?.alerts ?? []).some((a) => old.states[a.entity] !== this.hass!.states[a.entity]);
  }

  protected willUpdate(): void {
    if (!this.hass || !this._config) return;
    const hide = !this.preview && !activeAlerts(this.hass, this._config.alerts).length;
    if (hide === this.hidden) return;
    this.hidden = hide;
    // Home Assistant's card wrapper takes the space away, or gives it back.
    this.dispatchEvent(new CustomEvent("card-visibility-changed", { detail: { value: !hide }, bubbles: true, composed: true }));
  }

  protected render() {
    const hass = this.hass;
    if (!hass || !this._config) return nothing;
    const alerts = activeAlerts(hass, this._config.alerts);
    if (!alerts.length) return html`<ha-card><div class="missing">${localize(hass, "alerts_none")}</div></ha-card>`;
    return html`<ha-card>
      <div class="glow on"></div>
      <div class="body">${alerts.map((a) => this._renderAlert(hass, a))}</div>
    </ha-card>`;
  }

  private _renderAlert(hass: HomeAssistant, a: AlertConfig) {
    const since = knowsSince(a) ? relativeTime(hass, hass.states[a.entity].last_changed) : "";
    const text = [a.text, since].filter(Boolean).join(" · ");
    return html`<button class="alert" @click=${() => this._tap(a)}>
      <div class="icon on"><ha-icon .icon=${a.icon ?? "mdi:alert-circle-outline"}></ha-icon></div>
      <div class="x">
        <div class="name">${a.name}</div>
        ${text ? html`<div class="status">${text}</div>` : nothing}
      </div>
    </button>`;
  }

  private _tap(a: AlertConfig) {
    const config = { entity: a.entity, tap_action: a.tap_action ?? { action: "more-info" } };
    this.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true, detail: { config, action: "tap" } }));
  }
}

if (!customElements.get("device-pulse-alerts-card")) {
  customElements.define("device-pulse-alerts-card", DevicePulseAlertsCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "device-pulse-alerts-card",
    name: "Device Pulse Alerts",
    description: "What needs you: a full tank, a worn filter. Hidden while there is nothing to do.",
    preview: false,
  });
}
