# Changelog

Every release of Pulse Cards, newest first. The bundle has one version; the changes are grouped by card, so each card's story stays readable. Format: [Keep a Changelog](https://keepachangelog.com), versions: [Semantic Versioning](https://semver.org). The release workflow copies a version's section into its GitHub release, and refuses to release a version that has no section here.

Sections inside a version, only those that apply: **All cards**, **Area Pulse Card**, **Home Pulse Card**, **Home Pulse Shortcuts**, **Tile Pulse Card**, **Scene Pulse Card**, **Device Pulse Card**, and one for each new card as it arrives (a new card's first entry is under *Added* in the release that brings it). Inside a section: *Added*, *Changed*, *Fixed*, *Removed*, and **Breaking** first when there is something the user has to act on.

## [1.5.0] - 2026-12-31

### Device Pulse Card

- **Added:** a new card, `custom:device-pulse-card`: one device in full. The reading is a large number, the target a slider that also marks where the room is now, and the modes are buttons with the current one lit. For air conditioners and thermostats, humidifiers and dehumidifiers, fans and purifiers (with a ring for the filter), and anything with a switch (with its next scheduled run). See its [README](https://github.com/zacharatos/pulse-cards/blob/main/cards/device-pulse-card/README.md).
- **Added:** for a vacuum: its map, your rooms to pick and clean, the room it is in now, and the wear of its parts.
- **Added:** a second card, `custom:device-pulse-alerts-card`: what needs you, such as a full tank or a worn filter. It takes no space while there is nothing to do.
- English, Greek and French, with a visual editor.

## [1.4.0] - 2026-11-29

### All cards

- **Added:** French. Every card follows your Home Assistant profile's language, now in English, Greek and French; house and room modes with French names (« Nuit », « Absent », « Cinéma »…) get the right icon too. The Home Pulse translation is by the person who asked for it, thank you! ([#29](https://github.com/zacharatos/pulse-cards/issues/29))
- **Added:** [Adding a language](https://github.com/zacharatos/pulse-cards/blob/main/docs/translations.md): how to bring the cards to your language, one dictionary per card and no code. ([#9](https://github.com/zacharatos/pulse-cards/issues/9))

### Area Pulse Card

- **Added:** `popup_cards`: choose the cards for the controls in the room popup and the chip popups, for a whole domain (`domains`) or one entity (`entities`), instead of the default tile. Any card works, custom ones too (a Mushroom light card for every light, say); an entity's card wins over its domain's. YAML only for now. ([#31](https://github.com/zacharatos/pulse-cards/issues/31))
- **Added:** the room popup can be grouped **by device** as well as by type: a switch next to the search puts each device's controls, status and readings together under its name, with entities that have no device last. By type stays the default; your choice is remembered for the next room until you close the tab. ([#30](https://github.com/zacharatos/pulse-cards/issues/30))
- **Fixed:** the dashboard behind the room popup and the chip popups no longer scrolls while the popup is open. Only the popup scrolls, and the dashboard stays where you left it. ([#32](https://github.com/zacharatos/pulse-cards/issues/32))

### Home Pulse Card

- **Fixed:** the same for Home Pulse's popups: the dashboard behind them stays still. ([#32](https://github.com/zacharatos/pulse-cards/issues/32))

## [1.3.0] - 2026-10-23

### All cards

- **Fixed:** on a phone, a tap or a hold that opens something (a popup, Home Assistant's more-info dialog, Scene Pulse's menu) no longer also taps whatever appears under your finger. Every card's buttons now act on the tap itself, the way Home Assistant's own cards do. ([#27](https://github.com/zacharatos/pulse-cards/issues/27))

### Area Pulse Card

- **Fixed:** on a phone, tapping the card no longer also taps the room popup row under your finger. ([#27](https://github.com/zacharatos/pulse-cards/issues/27))
- **Fixed:** chip popups on a phone show one column of tiles that fits the screen, instead of running off the edge; long names are shortened and the list scrolls inside the sheet. ([#28](https://github.com/zacharatos/pulse-cards/issues/28))
- **Changed:** quick actions show the room's state where it makes sense: *Lights on* / *Lights off* light up while a light is on, the cover buttons while a cover is open, *Fans off* while a fan runs. They still only act; *Lights* (`lights_toggle`) is the one that toggles, and the editor now calls it *Lights on/off (toggle)*. *All off* never lights up. ([#4](https://github.com/zacharatos/pulse-cards/issues/4))
- **Added:** quick actions for scenes, the thermostat and media: `scene` (one of the room's scenes, lit while it still holds), `climate_setpoint` (`temperature: 21` to set a value, or `step: 0.5` / `-0.5` to nudge it), `media_play_pause` and `media_next`. In the editor's preset list. ([#16](https://github.com/zacharatos/pulse-cards/issues/16))

### Tile Pulse Card

- **Added:** `features`: Home Assistant's own tile features (a brightness slider, fan speed, target temperature…) between the tile and the buttons, in the same YAML as the native tile card. In the editor under *Tile*. ([#17](https://github.com/zacharatos/pulse-cards/issues/17))

### Scene Pulse Card

- **Fixed:** holding a scene opens its menu and the menu stays open; before, it closed again as soon as you let go. ([#27](https://github.com/zacharatos/pulse-cards/issues/27))

## [1.2.0] - 2026-10-13

### Area Pulse Card

- **Added:** more air-quality readings (AQI, PM1, PM10, CO, NO₂, ozone and the rest of Home Assistant's air-quality classes) in *Extra sensor readings*. AQI and PM10 turn orange or red when out of range, like CO₂ and PM2.5. ([#1](https://github.com/zacharatos/pulse-cards/issues/1))
- **Added:** `sensor_entities`: a reading by entity, for sensors with no device class (a radon level). In the editor under *Climate & sensors*. ([#1](https://github.com/zacharatos/pulse-cards/issues/1))
- **Fixed:** template lights tint the card: a light whose colour or brightness attributes hold `None` or text no longer kills the glow; it glows in its colour when it reports one, otherwise in the theme's "on" colour. Lights reporting only xy or mireds now tint too. ([#2](https://github.com/zacharatos/pulse-cards/issues/2))
- **Added:** a switch can be the main light, for lights on a relay: `main_light` takes a `switch` or `input_boolean`, which glows in the theme's "on" colour and is toggled by the area icon. ([#2](https://github.com/zacharatos/pulse-cards/issues/2))
- **Added:** room modes on the area card, like the house modes on Home Pulse: `mode_entity` (an `input_select` or `select`), `show_mode_names`, `mode_default`, and `modes` in YAML. Off unless set. In the editor under *Room modes*. ([#3](https://github.com/zacharatos/pulse-cards/issues/3))

### Home Pulse Card

- **Fixed:** a mode called "Theater" got the dinner icon (it contains "eat"); it now gets the movie icon. Modes about cooking and reading get their own icons.

## [1.1.0] - 2026-10-11

### Home Pulse Card

- **Added:** house modes as icons only, with `show_mode_names: false` (the name stays the tooltip). In the editor, a mode without a name now asks for the option it selects.
- **Added:** a "back to normal" mode, `mode_default`: that option gets no button, tapping the lit mode again selects it, and while it is current no mode is lit. What "normal" means stays with your automations.
- **Added:** `label_filter` (the same as Area Pulse Card's) for the home pulse, the alerts, the "Nobody's home" hints and the shortcut badges, so a humidifier's child lock no longer counts as an unlocked lock. In the editor under *Filter by labels*.

### Home Pulse Shortcuts

- **Added:** *Open view* is now Home Assistant's own picker, listing your dashboards and views; a typed path like `lights` still works.
- **Added:** a badge from any entity in the editor (a Stock Pulse "expiring soon" count, open tasks…), under the group list. YAML already took one; nothing changes there.

### Tile Pulse Card

- **Added:** `button_rows`: more rows of buttons under the first, each from its own entity (the purifier's mode on top, its fan level under it), with their own buttons and columns. In the editor under *More rows of buttons*.
- **Added:** `number` and `input_number` as option entities: a button sets a value, and one with 2–6 steps gives a button per step on its own.

### Scene Pulse Card

- **Fixed:** Undo for scenes from integrations (Hue and the like), which don't say which entities they set: the card now remembers what is in the scene's area, or the stored scene's entities.
- **Added:** an *Undo* chip in the header for two minutes after a run, so Undo no longer depends on catching the toast (which can hide behind a dialog).

## [1.0.0] - 2026-10-11

### All cards

- **One repository, one HACS download.** The four card repositories are now one: `zacharatos/pulse-cards`, with one bundle, `pulse-cards.js`, that holds every card. Card types, options and editors are unchanged, so dashboards keep working as they are. Coming from the old repositories: see "Coming from the separate card repositories" in the README.
- **Smaller download.** Lit is loaded once instead of once per card: 293 KB for all five cards, against 347 KB for the four separate bundles.
- **One console banner,** `PULSE-CARDS v1.0.0`, instead of one per card.
- **The home of every Pulse card from now on.** New cards are added here and arrive with an ordinary update; only the Pulse integrations (which bring their own card) and the theme keep repositories of their own.

### Area Pulse Card

- Same as `area-pulse-card` v1.3.6, the last release of its own repository.

### Home Pulse Card and Home Pulse Shortcuts

- Same as `home-pulse-card` v1.3.7, the last release of its own repository.

### Tile Pulse Card

- Same as `tile-pulse-card` v0.1.0, the last release of its own repository.

### Scene Pulse Card

- Same as `scene-pulse-card` v0.1.0, the last release of its own repository.

[1.5.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.5.0
[1.4.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.4.0
[1.3.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.3.0
[1.2.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.2.0
[1.1.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.1.0
[1.0.0]: https://github.com/zacharatos/pulse-cards/releases/tag/v1.0.0
