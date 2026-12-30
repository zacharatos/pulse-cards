# Device Pulse Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)

One device in full: an air conditioner, a dehumidifier, an air purifier, a vacuum, a water heater on a switch. The number that matters is large, the target is a slider that also shows where the room is now, and the modes are buttons with the current one lit. Where [Tile Pulse](../tile-pulse-card/README.md) is a tile with buttons, this is the page a device deserves.

![Dark theme](docs/dark.png)
![Light theme](docs/light.png)

## Features

- **One `entity` is enough.** The reading, target, modes and drop-downs come from the device itself.
- **Target slider.** Drag it, use − and +, or the arrow keys. The short upright mark is the reading now, so you see how far there is to go. Several taps on + send one command.
- **Modes.** HVAC modes, humidifier modes, fan presets, or the options of any select. Tapping the lit HVAC mode turns the device off.
- **Compact.** `compact: true` fits two devices side by side, with a ring around the icon for what is left of the filter.
- **Vacuums.** The map, your rooms to pick and clean, the room it is in now, pause, dock, find, and the wear of its parts.
- **Device Pulse Alerts**, a second card for what needs you. It hides itself while there is nothing to do.
- **Answers at once.** A control shows what you asked for while the device catches up, and goes back if it refuses or doesn't answer in 8 seconds.
- **Pulse theme ready**, light and dark. **English, Greek and French.** Visual editor.

## Installation

Device Pulse Card ships in the **[Pulse Cards](../../README.md#installation)** bundle. Requires Home Assistant **2025.7+**. Cleaning by room uses the `vacuum.clean_area` action: it needs a Home Assistant version and a vacuum integration that have it, with the vacuum's segments mapped to areas in the vacuum's settings.

## Configuration

```yaml
type: custom:device-pulse-card
entity: climate.lounge
```

| Option | Default | What it does |
| :- | :- | :- |
| `entity` | **required** | A `climate`, `humidifier`, `fan`, `vacuum`, `switch`, `input_boolean` or `light`. |
| `name`, `icon` | the entity's | Override the name and icon. |
| `color` | HA's state colour | Colour while it runs (`amber`, `teal`, `#ff9800`…). |
| `compact` | `false` | For half a column: icon-only modes and the `level` as a ring. |
| `reading` | current temperature or humidity, fan speed, battery | The large number: an entity id, an attribute of the main entity, or `none`. |
| `reading_name` | – | Text under the number. |
| `target` | `true` | `false` hides the slider. |
| `mode_entity` | the main entity | Take the mode buttons from another entity (a `select`, say). `none` for no buttons. |
| `modes` | all but `off` | Which modes, in order: option names, or `{option, name, icon}`. |
| `selects` | fan and swing mode of a climate | Drop-downs: `fan_mode`, `swing_mode`, `preset_mode`, or `select` / `input_select` entities. |
| `info` | – | More for the line under the name: attributes or entities. |
| `level` | – | A percentage left (a filter): an attribute or entity. |
| `level_name`, `level_warn` | Filter, `10` | Its name, and the value at or under which it shows as a warning. |
| `schedule_entity` | – | An entity with a `next_trigger` attribute (a Scheduler schedule). Shows the next run while the device is off. |
| `warnings` | – | Text to show while something holds: `entity` (default: the main one), `attribute`, `state` / `above` / `below`, `text`. |
| `tap_action`, `hold_action` | more-info | Actions on the header. The icon turns the device on and off. |

### Vacuums

| Option | Default | What it does |
| :- | :- | :- |
| `map_entity` | – | A `camera` or `image` with the map. |
| `map_style` | `calm` | `calm` draws it in greys, `original` in its own colours. |
| `rooms` | – | Area ids, or `{area, name, icon}`. Names and icons come from the areas. |
| `room_entity` | – | A sensor with the room it is in. |
| `last_clean_entity` | – | A sensor with the time of the last clean. |
| `wear` | `filter_left`, `side_brush_left`, `main_brush_left` where present | Parts with a percentage left: attributes, entities, or `{source, name}`. |

Nothing picked: the button cleans everywhere. Rooms picked: it cleans those.

### Examples

```yaml
type: custom:device-pulse-card
entity: humidifier.basement
reading: sensor.basement_humidity
modes:
  - auto
  - option: clothes_dry
    name: Clothes
warnings:
  - entity: binary_sensor.tank_full
    state: "on"
    text: Tank full
```

```yaml
type: custom:device-pulse-card
entity: fan.study_purifier
compact: true
reading: sensor.study_pm25
level: filter_life
```

```yaml
type: custom:device-pulse-card
entity: vacuum.robot
map_entity: camera.robot_map
rooms: [lounge, study, kitchen]
room_entity: sensor.robot_room
last_clean_entity: sensor.robot_last_clean
```

## Device Pulse Alerts

```yaml
type: custom:device-pulse-alerts-card
alerts:
  - entity: binary_sensor.tank_full
    state: "on"
    name: Dehumidifier tank is full
    text: Empty it to carry on
    icon: mdi:cup-water
  - entity: fan.study_purifier
    attribute: filter_life
    below: 5
    name: Study purifier filter
    text: Replace it
```

Each alert needs an `entity`, a `name`, and at least one of `state` (a value or a list), `above`, `below`. Optional: `attribute`, `text`, `icon`, `tap_action`. An unavailable entity never raises an alert. While you edit the dashboard the card stays visible.

## Development

See the root [README](../../README.md#development). Test page: `test/harness.html` (`?dark`, `?lang=el`, `?theme=glass`, `?fail`, `?dead`).
