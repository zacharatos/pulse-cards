import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  activeAlerts, conditionMet, deviceColor, doing, formatWhen, isActive, knowsSince, levelOf, mapUrl, modeCall, modeColumns, modesOf,
  num, position, readingOf, roomsOf, selectsOf, snap, targetOf, toggleCall, vacuumButton, vacuumCall, watchedEntities, wearOf,
} from "../src/device.ts";
import { localize } from "../src/localize.ts";

const st = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes, last_changed: "2026-01-01T00:00:00Z", last_updated: "2026-01-01T00:00:00Z" });
const home = (...list) => ({ language: "en", states: Object.fromEntries(list.map((s) => [s.entity_id, s])), areas: { study: { area_id: "study", name: "Study", icon: "mdi:desk" } } });
const t = (k, v) => localize({ language: "en" }, k, v);
const AC = { hvac_modes: ["off", "heat", "cool"], fan_modes: ["low", "high"], fan_mode: "low", swing_modes: [], temperature: 23, current_temperature: 20.5, min_temp: 16, max_temp: 30, target_temp_step: 0.5, supported_features: 441 };
const DRY = { device_class: "dehumidifier", available_modes: ["auto", "clothes_dry"], mode: "auto", humidity: 55, current_humidity: 60, min_humidity: 35, max_humidity: 85 };

test("num: only real numbers", () => {
  assert.deepEqual([num("4.5"), num(0), num(""), num(null), num("x"), num(true)], [4.5, 0, undefined, undefined, undefined, undefined]);
});

test("isActive: on, heating, cleaning; not docked, off or unavailable", () => {
  const on = (id, s) => isActive(st(id, s));
  assert.ok(on("climate.a", "heat") && on("fan.a", "on") && on("vacuum.a", "cleaning"));
  for (const [id, s] of [["climate.a", "off"], ["vacuum.a", "docked"], ["vacuum.a", "paused"], ["vacuum.a", "error"], ["fan.a", "unavailable"]]) assert.ok(!on(id, s), `${id} ${s}`);
});

test("reading: the domain's own, another entity, or none", () => {
  const h = home(st("climate.a", "heat", AC), st("sensor.t", "21.44", { unit_of_measurement: "°C" }), st("sensor.gone", "unavailable"));
  assert.equal(readingOf(h, { entity: "climate.a" }).value, "20.5");
  const r = readingOf(h, { entity: "climate.a", reading: "sensor.t" });
  assert.deepEqual([r.value, r.unit, r.number], ["21.4", "°", 21.44]);
  assert.equal(readingOf(h, { entity: "climate.a", reading: "none" }), undefined);
  assert.equal(readingOf(h, { entity: "climate.a", reading: "sensor.gone" }), undefined);
});

test("target: range, step and service; none without a single target or when turned off", () => {
  const target = targetOf(st("climate.a", "heat", AC), {});
  assert.deepEqual([target.value, target.min, target.max, target.step, target.service.join(".")], [23, 16, 30, 0.5, "climate.set_temperature"]);
  assert.equal(targetOf(st("humidifier.a", "on", DRY), {}).service.join("."), "humidifier.set_humidity");
  assert.equal(targetOf(st("climate.a", "heat_cool", { ...AC, temperature: null }), {}), undefined);
  assert.equal(targetOf(st("climate.a", "heat", AC), { target: false }), undefined);
  assert.equal(targetOf(st("fan.a", "on"), {}), undefined);
});

test("snap and position stay on the step and in the range", () => {
  const r = { min: 16, max: 30, step: 0.5 };
  assert.deepEqual([snap(r, 22.3), snap(r, 99), snap(r, -5)], [22.5, 30, 16]);
  assert.equal(snap({ min: 0, max: 1, step: 0.1 }, 0.3), 0.3);
  assert.deepEqual([position(r, 23), position(r, 5), position({ min: 1, max: 1 }, 1)], [50, 0, 0]);
});

test("modes: without off, the current one lit, a tap that isn't confirmed yet wins", () => {
  const h = home(st("climate.a", "heat", AC));
  assert.deepEqual(modesOf(h, { entity: "climate.a" }).map((m) => [m.option, m.active]), [["heat", true], ["cool", false]]);
  assert.deepEqual(modesOf(h, { entity: "climate.a" }, "cool").map((m) => m.active), [false, true]);
  assert.deepEqual(modesOf(h, { entity: "climate.a", modes: ["cool", "nope"] }).map((m) => m.option), ["cool"]);
  assert.deepEqual(modesOf(h, { entity: "climate.a", mode_entity: "none" }), []);
});

test("modeCall: sets the mode; the lit HVAC mode turns off, a lit preset does nothing", () => {
  assert.deepEqual(modeCall("climate.a", "cool", false).data, { hvac_mode: "cool" });
  assert.deepEqual(modeCall("climate.a", "cool", true).data, { hvac_mode: "off" });
  assert.equal(modeCall("fan.a", "Auto", true), undefined);
  assert.deepEqual(modeCall("select.a", "x", false).data, { option: "x" });
});

test("toggleCall: turn_on/off where supported, HVAC modes otherwise, nothing for a vacuum", () => {
  assert.equal(toggleCall(st("climate.a", "off", AC)).service, "turn_on");
  assert.deepEqual(toggleCall(st("climate.a", "off", { ...AC, supported_features: 1 })).data, { hvac_mode: "heat" });
  assert.equal(toggleCall(st("switch.a", "on")).service, "turn_off");
  assert.equal(toggleCall(st("vacuum.a", "docked")), undefined);
  assert.equal(toggleCall(st("switch.a", "unavailable")), undefined);
});

test("drop-downs: only lists that exist, and select entities", () => {
  const h = home(st("climate.a", "heat", AC), st("select.b", "x", { options: ["x", "y"], friendly_name: "B" }));
  assert.deepEqual(selectsOf(h, { entity: "climate.a" }).map((s) => s.key), ["fan_mode"]);
  const [b] = selectsOf(h, { entity: "climate.a", selects: ["select.b"] });
  assert.deepEqual(b.call("y"), { domain: "select", service: "select_option", data: { option: "y" }, entity: "select.b" });
});

test("conditions: state, above, below, attribute; false for a missing or unavailable entity", () => {
  const h = home(st("sensor.a", "4", { left: 0 }), st("binary_sensor.b", "on"), st("sensor.c", "unavailable"));
  assert.ok(conditionMet(h, { entity: "sensor.a", below: 5 }));
  assert.ok(!conditionMet(h, { entity: "sensor.a", below: 4 }));
  assert.ok(conditionMet(h, { entity: "sensor.a", attribute: "left", below: 1 }));
  assert.ok(conditionMet(h, { entity: "binary_sensor.b", state: ["on", "problem"] }));
  for (const c of [{ entity: "sensor.c", below: 5 }, { entity: "sensor.x", state: "on" }, { entity: "binary_sensor.b" }]) assert.ok(!conditionMet(h, c));
  assert.equal(activeAlerts(h, [{ entity: "sensor.a", above: 9, name: "x" }, { entity: "binary_sensor.b", state: "on", name: "y" }]).length, 1);
  assert.deepEqual([knowsSince({ state: "on" }), knowsSince({ below: 5 }), knowsSince({ state: "on", attribute: "x" })], [true, false, false]);
});

test("the line: what it does and where to", () => {
  const line = (s, v) => doing(home(s), { entity: s.entity_id }, t, v);
  assert.equal(line(st("climate.a", "heat", AC)), "heat to 23°");
  assert.equal(line(st("climate.a", "heat", { ...AC, hvac_action: "idle" })), "Idle");
  assert.equal(line(st("climate.a", "heat", { ...AC, hvac_action: "heating" }), 24), "Heating to 24°");
  assert.equal(line(st("humidifier.a", "on", DRY)), "Drying to 55%");
  assert.equal(line(st("humidifier.a", "on", { ...DRY, current_humidity: 50 })), "on");
  assert.equal(line(st("fan.a", "on", { preset_mode: "Sleep" })), "Sleep");
});

test("level: clamped, with its warning", () => {
  const h = home(st("fan.a", "on", { left: 104, low: 10 }));
  assert.deepEqual(levelOf(h, { entity: "fan.a", level: "left" }), { value: 100, low: false });
  assert.deepEqual(levelOf(h, { entity: "fan.a", level: "low" }), { value: 10, low: true });
  assert.equal(levelOf(h, { entity: "fan.a", level: "nope" }), undefined);
});

test("formatWhen: today without the day, later with it, never in the past", () => {
  const h = { language: "en", locale: { language: "en", time_format: "24", time_zone: "server" }, config: { time_zone: "UTC" } };
  const now = Date.parse("2026-03-04T08:00:00Z");
  assert.equal(formatWhen(h, "2026-03-04T14:20:00Z", now), "14:20");
  assert.match(formatWhen(h, "2026-03-05T14:20:00Z", now), /Thu.*14:20/);
  assert.equal(formatWhen(h, "2026-03-03T14:20:00Z", now), "");
  assert.equal(formatWhen(h, undefined, now), "");
});

test("vacuum: rooms, the button and its call", () => {
  const h = home(st("vacuum.a", "cleaning", { filter_left: 39, side_brush_left: 5 }), st("sensor.room", "study"));
  const rooms = roomsOf(h, { entity: "vacuum.a", rooms: ["study", { area: "big_hall" }], room_entity: "sensor.room" });
  assert.deepEqual(rooms.map((r) => [r.name, r.now]), [["Study", true], ["Big hall", false]]);
  const b = (s, n) => vacuumButton(st("vacuum.a", s), n);
  assert.deepEqual([b("cleaning", 2), b("paused", 0), b("paused", 1), b("docked", 0)], ["pause", "resume", "clean_rooms", "clean_all"]);
  assert.deepEqual(vacuumCall("vacuum.a", "clean_rooms", ["study"]), { domain: "vacuum", service: "clean_area", data: { cleaning_area_id: ["study"] }, entity: "vacuum.a" });
  assert.deepEqual(wearOf(h, { entity: "vacuum.a" }, t).map((w) => [w.name, w.low]), [["Filter", false], ["Side brush", true]]);
  assert.deepEqual(wearOf(h, { entity: "vacuum.a", wear: [] }, t), []);
});

test("map address follows the entity", () => {
  const h = { ...home(st("camera.m", "idle", { entity_picture: "/api/x?token=1" })), hassUrl: (p) => `https://ha${p}` };
  assert.match(mapUrl(h, "camera.m"), /^https:\/\/ha\/api\/x\?token=1&v=\d+$/);
  assert.equal(mapUrl(h, "camera.none"), undefined);
});

test("watched entities, colour and columns", () => {
  const w = watchedEntities({ entity: "climate.a", reading: "sensor.t", info: ["pm25", "sensor.p"], warnings: [{ entity: "binary_sensor.w", text: "x" }], wear: [{ source: "sensor.f" }] });
  assert.deepEqual([...w].sort(), ["binary_sensor.w", "climate.a", "sensor.f", "sensor.p", "sensor.t"]);
  assert.match(deviceColor(st("climate.a", "heat")), /^var\(--state-climate-heat-color/);
  assert.equal(deviceColor(st("climate.a", "heat"), "amber"), "var(--amber-color, amber)");
  assert.deepEqual([1, 5, 6, 7].map(modeColumns), [1, 5, 3, 4]);
});

test("every text the card asks for is in the dictionary", () => {
  for (const f of ["device-pulse-card", "alerts-card", "editor", "device"]) {
    const src = fs.readFileSync(new URL(`../src/${f}.ts`, import.meta.url), "utf8");
    for (const [, k] of src.matchAll(/(?:\b_?t|localize)\((?:hass, )?"(\w+)"/g)) assert.notEqual(t(k), k, `${f}: ${k}`);
  }
});
