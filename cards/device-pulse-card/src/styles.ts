import { css } from "lit";

// Design: the room cards' language for a device. Quiet and neutral while it is off; while it runs, its
// colour is on the icon, the slider and, softly, in the corner of the card. The lit mode is a stronger
// neutral fill with the colour on its icon, never a tinted fill (the family rule).
const tokens = css`
  :host {
    /* Shared Pulse token first (set by the Pulse theme), then Home Assistant's variable, then a literal. */
    --dpc-accent: var(--pulse-accent, var(--primary-color));
    --dpc-on-accent: var(--pulse-on-accent, var(--text-primary-color, #fff));
    --dpc-active: var(--pulse-active, var(--amber-color, #ffc107));
    --dpc-warn: var(--pulse-warn, var(--warning-color, #ffa600));
    --dpc-neutral-bg: var(--pulse-surface-neutral, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
    --dpc-neutral-bg-hover: var(--pulse-surface-neutral-hover, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
    --dpc-neutral-strong: var(--pulse-surface-neutral-strong, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
    --dpc-track: color-mix(in srgb, var(--primary-text-color) 16%, transparent);
    --dpc-control-radius: var(--pulse-control-radius, var(--ha-card-features-border-radius, 12px));
    --dpc-gap: var(--pulse-gap, 12px);
    --dpc-pad: calc(var(--pulse-pad, 12px) + 4px);
    --dpc-glow: calc(var(--pulse-glow-alpha, 0.14) * 140%);
    --dpc-motion-fast: var(--pulse-motion-fast, 120ms);
    --dpc-motion-slow: var(--pulse-motion-slow, 250ms);
    --dpc-ease: var(--pulse-ease, ease);
    --c: var(--secondary-text-color);
    display: block;
  }
  :host([hidden]) {
    display: none;
  }
  ha-card {
    position: relative;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    padding: var(--dpc-pad);
    color: var(--primary-text-color);
  }
  /* The device's colour, softly, from the corner its icon sits in. */
  .glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0;
    background: radial-gradient(120% 130% at 0 0, color-mix(in srgb, var(--c) var(--dpc-glow), transparent), transparent 62%);
    transition: opacity var(--dpc-motion-slow) var(--dpc-ease);
  }
  .glow.on {
    opacity: 1;
  }
  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  button,
  select {
    font: inherit;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
  }
  button {
    border: none;
    padding: 0;
    cursor: pointer;
    touch-action: manipulation;
  }
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--dpc-accent);
    outline-offset: 2px;
  }
  .icon {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    box-sizing: border-box;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--dpc-neutral-bg);
    color: var(--secondary-text-color);
    transition: background-color var(--dpc-motion-slow) var(--dpc-ease), color var(--dpc-motion-slow) var(--dpc-ease);
    --mdc-icon-size: 24px;
  }
  .on > .icon,
  .icon.on {
    color: var(--c);
    background: color-mix(in srgb, var(--c) 20%, transparent);
  }
  .name {
    font-size: 16px;
    line-height: 21px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .status {
    font-size: 13px;
    line-height: 17px;
    color: var(--secondary-text-color);
    margin-top: 1px;
    font-variant-numeric: tabular-nums;
  }
  .warn {
    color: var(--dpc-warn);
  }
  .x {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .missing {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--secondary-text-color);
  }
`;

export const cardStyles = [
  tokens,
  css`
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      border-radius: var(--dpc-control-radius);
      user-select: none;
      -webkit-user-select: none;
    }
    .reading {
      flex: none;
      text-align: right;
    }
    .big {
      font-size: 34px;
      line-height: 34px;
      font-weight: 400;
      letter-spacing: -0.035em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .big sup {
      font-size: 14px;
      line-height: 1;
      letter-spacing: 0;
      color: var(--secondary-text-color);
      vertical-align: top;
      position: relative;
      top: 3px;
      margin-left: 2px;
    }
    .big.text {
      font-size: 20px;
      letter-spacing: -0.01em;
    }
    .reading .status {
      font-size: 12px;
      margin-top: 2px;
    }

    /* ---- Target ---- */
    .target {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 16px;
    }
    .round {
      flex: none;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--dpc-neutral-bg);
      transition: background-color var(--dpc-motion-fast) var(--dpc-ease), transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 22px;
    }
    .round:hover,
    .mode:hover,
    .room:hover,
    .pick:hover {
      background: var(--dpc-neutral-bg-hover);
    }
    .round:active,
    .mode:active,
    .go:active {
      transform: scale(0.96);
    }
    .slider {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 48px;
      cursor: pointer;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
      border-radius: 10px;
    }
    .rail {
      position: absolute;
      left: 10px;
      right: 10px;
      top: 0;
      bottom: 0;
    }
    .line,
    .fill {
      position: absolute;
      top: 29px;
      height: 6px;
      border-radius: 3px;
    }
    .line {
      left: -10px;
      right: -10px;
      background: var(--dpc-track);
    }
    .fill {
      background: var(--k);
      opacity: 0.9;
    }
    .now {
      position: absolute;
      top: 26px;
      width: 3px;
      height: 12px;
      margin-left: -1.5px;
      border-radius: 2px;
      background: var(--primary-text-color);
    }
    .knob {
      position: absolute;
      top: 22px;
      width: 20px;
      height: 20px;
      margin-left: -10px;
      box-sizing: border-box;
      border-radius: 50%;
      border: 5px solid var(--k);
      background: var(--primary-background-color);
      transition: transform var(--dpc-motion-fast) var(--dpc-ease);
    }
    .dragging .knob {
      transform: scale(1.25);
    }
    .goal {
      position: absolute;
      top: 1px;
      transform: translateX(-50%);
      font-size: 13px;
      line-height: 18px;
      font-weight: 600;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    /* ---- Modes ---- */
    .modes {
      display: grid;
      gap: 6px;
      margin-top: 12px;
    }
    .mode {
      min-width: 0;
      min-height: 54px;
      padding: 0 2px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 16px;
      letter-spacing: -0.02em;
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease), color var(--dpc-motion-slow) var(--dpc-ease),
        transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 20px;
    }
    .mode span {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mode.active {
      letter-spacing: -0.035em;
    }
    .mode.active,
    .room.active {
      background: var(--dpc-neutral-strong);
      color: var(--primary-text-color);
      font-weight: 600;
    }
    .on .mode.active ha-icon,
    .room.active ha-icon {
      color: var(--c);
    }
    .pending ha-icon {
      animation: dpc-breathe 900ms var(--dpc-ease) infinite alternate;
    }
    @keyframes dpc-breathe {
      to {
        opacity: 0.35;
      }
    }

    /* ---- Drop-downs ---- */
    .picks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
      margin-top: 6px;
    }
    .pick {
      position: relative;
      min-width: 0;
      height: 44px;
      box-sizing: border-box;
      padding: 0 10px 0 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 13px;
      --mdc-icon-size: 18px;
    }
    .pick:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
    .pick:focus-within {
      outline: 2px solid var(--dpc-accent);
    }
    /* The label gives way whole when there is no room for both: it wraps out of the one visible line. */
    .pick .text {
      flex: 1;
      min-width: 0;
      height: 20px;
      line-height: 20px;
      display: flex;
      flex-flow: row-reverse wrap;
      justify-content: space-between;
      gap: 0 8px;
      overflow: hidden;
      white-space: nowrap;
    }
    .pick b {
      max-width: 100%;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pick select {
      position: absolute;
      inset: 0;
      width: 100%;
      opacity: 0;
      cursor: pointer;
      font-size: 16px; /* smaller makes iOS zoom in */
    }
    .pick option {
      color: var(--primary-text-color);
      background: var(--card-background-color);
    }

    /* ---- Switch ---- */
    .switch {
      flex: none;
      width: 52px;
      height: 44px;
      background: none;
      display: grid;
      align-items: center;
    }
    .switch i {
      display: block;
      width: 52px;
      height: 30px;
      box-sizing: border-box;
      padding: 4px;
      border-radius: 15px;
      background: var(--dpc-track);
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease);
    }
    .switch i::after {
      content: "";
      display: block;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: var(--secondary-text-color);
      transition: transform var(--dpc-motion-slow) var(--dpc-ease), background-color var(--dpc-motion-slow) var(--dpc-ease);
    }
    .switch[aria-checked="true"] i {
      background: var(--c);
    }
    .switch[aria-checked="true"] i::after {
      transform: translateX(22px);
      background: var(--primary-background-color);
    }

    /* ---- Compact ---- */
    .compact .head {
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0;
    }
    .compact .icon {
      width: 52px;
      height: 52px;
    }
    .compact .icon.ring {
      background: none;
    }
    .icon svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
      fill: none;
      stroke-width: 3.5;
      stroke-linecap: round;
    }
    .icon svg .all {
      stroke: var(--dpc-track);
    }
    .icon svg .left {
      stroke: currentColor;
    }
    .icon svg.low .left {
      stroke: var(--dpc-warn);
    }
    .compact .big {
      font-size: 30px;
    }
    .compact .x {
      order: 3;
      flex: 1 0 100%;
      margin-top: 10px;
      min-height: 58px;
    }
    /* Two side by side stay level, whatever their lines need. */
    .body.compact {
      height: 100%;
    }
    .compact .modes {
      margin-top: auto;
      padding-top: 12px;
    }
    .compact .name {
      font-size: 15px;
    }
    .compact .mode {
      min-height: 44px;
    }

    /* ---- Vacuum ---- */
    .clean {
      display: grid;
      grid-template-columns: minmax(104px, 34%) 1fr;
      gap: 12px;
      margin-top: 14px;
    }
    .clean.no-map {
      grid-template-columns: 1fr;
    }
    .map {
      position: relative;
      min-height: 200px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      overflow: hidden;
    }
    .map img {
      position: absolute;
      inset: 8px;
      width: calc(100% - 16px);
      height: calc(100% - 16px);
      object-fit: contain;
    }
    .map.calm img {
      filter: grayscale(1) contrast(1.1);
      opacity: 0.55;
    }
    .map.calm.dark img {
      filter: grayscale(1) brightness(1.55) contrast(0.85);
      opacity: 0.8;
    }
    .rooms {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .room {
      flex: 1;
      min-height: 44px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 12px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-neutral-bg);
      color: var(--secondary-text-color);
      font-size: 14px;
      text-align: left;
      transition: background-color var(--dpc-motion-slow) var(--dpc-ease);
      --mdc-icon-size: 18px;
    }
    .room span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .room small {
      margin-left: auto;
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .run {
      display: flex;
      gap: 6px;
      margin-top: 14px;
    }
    .go {
      flex: 1;
      min-width: 0;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: var(--dpc-control-radius);
      background: var(--dpc-accent);
      color: var(--dpc-on-accent);
      font-size: 14px;
      font-weight: 600;
      transition: transform var(--dpc-motion-fast) var(--dpc-ease);
      --mdc-icon-size: 20px;
    }
    .run .round {
      width: 48px;
      height: 48px;
      border-radius: var(--dpc-control-radius);
    }
    .wear {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
      gap: 14px;
      margin-top: 16px;
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .wear div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0 4px;
      min-width: 0;
    }
    .wear span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .wear b {
      font-weight: 500;
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .wear i {
      grid-column: 1 / -1;
      height: 4px;
      margin-top: 6px;
      border-radius: 2px;
      background: var(--dpc-track);
      overflow: hidden;
    }
    .wear i::after {
      content: "";
      display: block;
      width: var(--w);
      height: 100%;
      border-radius: 2px;
      background: var(--secondary-text-color);
    }
    .wear .low b {
      color: var(--dpc-warn);
    }
    .wear .low i::after {
      background: var(--dpc-warn);
    }

    @media (prefers-reduced-motion: reduce) {
      * ,
      *::after {
        transition: none !important;
        animation: none !important;
      }
    }
  `,
];

export const alertStyles = [
  tokens,
  css`
    :host {
      --c: var(--dpc-warn);
    }
    .alert {
      width: 100%;
      min-height: 44px;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      text-align: left;
      border-radius: var(--dpc-control-radius);
    }
    .alert + .alert {
      margin-top: 21px;
    }
    .alert + .alert::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      height: 1px;
      transform: translateY(-33px);
      background: var(--divider-color);
    }
  `,
];
