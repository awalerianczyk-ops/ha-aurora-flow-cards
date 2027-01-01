/**
 * Aurora Flow Cards for Home Assistant (v2.5.0)
 * Modular Spatial Obsidian + Multi-Layer Aurora Ribbons cards & custom icons
 * Designed for Stiebel Eltron LWZ, AeroNode S3 (SCD41 + BME688 BSEC2), Sencor SWS 12500 (Next-Gen Canvas Sky + Orion), SolaX X3 + TP30 PV, Somfy Blinds, Hue/Govee/Twinkly Lights, Miele AGD, Dreame S10 & Home Command Center.
 *
 * Registered components:
 *  - custom:aurora-lwz-hub-card           (Animated thermal & ventilation flow hub)
 *  - custom:aurora-lwz-analytics-card     (Multi-period COP/SCOP & outdoor-temp analytics via HA Recorder)
 *  - custom:aurora-aeronode-hub-card      (AeroNode S3 SCD41 + BME688 BSEC2 air quality hub + LWZ bridge)
 *  - custom:aurora-aeronode-analytics-card (Multi-period CO2, IAQ, T/RH, pressure stats via HA Recorder)
 *  - custom:aurora-weather-hub-card       (Sencor SWS 12500 Next-Gen v2: Canvas sky, Orion, Moon phase, 3D Spatial Glass, Dynamic Island & 24h spline)
 *  - custom:aurora-weather-analytics-card (Multi-period weather stats, extremes & insights via HA Recorder)
 *  - custom:aurora-solax-hub-card         (SolaX X3 + TP30 realistic 2.5D hardware hub + LWZ heat pump energy)
 *  - custom:aurora-blinds-hub-card        (2.5D Venetian Blinds & Covers hub with live slat tilt, presets & wind guard)
 *  - custom:aurora-lights-hub-card        (Unified Hue / Govee / Twinkly lighting hub with auto-discovery, RGB glow, scenes, DreamView & per-group 24/7 schedules)
 *  - custom:aurora-miele-hub-card         (Miele Kitchen & Laundry AGD + BioFresh Fridge 2.5D hub with App-style launcher)
 *  - custom:aurora-dreame-hub-card        (Dreame S10 2.5D Robot Vacuum Hub: controls, consumables/service, rooms & AI/DND)
 *  - custom:aurora-home-hub-card          (Home Command Center Fusion 1+3: orbital house photo, live/finished processes, 6 wings & quick deck)
 *  - window.customIcons.aurora            (Custom SVG icon pack: aurora:lwz-unit, aurora:aeronode, aurora:solax-pv, aurora:blinds, aurora:lights, aurora:miele, aurora:vacuum, etc.)
 */

const CARD_VERSION = "2.5.1";
console.info(
  `%c AURORA-FLOW-CARDS %c v${CARD_VERSION} `,
  "color:#fff;background:#f97316;font-weight:700;padding:2px 6px;border-radius:4px 0 0 4px;",
  "color:#fdba74;background:#0f172a;font-weight:700;padding:2px 6px;border-radius:0 4px 4px 0;"
);

/* ============================================================================
 * 1. CUSTOM ICON PACK (window.customIcons.aurora)
 * Usage anywhere in HA: icon: aurora:lwz-unit, aurora:floor-heating, etc.
 * ============================================================================ */
const AURORA_ICONS = {
  "lwz-unit":
    "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1 3v3h10V5H7zm5 5.5A4.5 4.5 0 1 0 16.5 15 4.5 4.5 0 0 0 12 10.5zm0 2A2.5 2.5 0 1 1 9.5 15 2.5 2.5 0 0 1 12 12.5z",
  "floor-heating":
    "M3 19h18v2H3v-2zm2-3V9a2.5 2.5 0 0 1 5 0v5a1 1 0 0 0 2 0V9a2.5 2.5 0 0 1 5 0v7h-2V9a.5.5 0 0 0-1 0v5a3 3 0 0 1-6 0V9a.5.5 0 0 0-1 0v7H5zm2-12h2v2H7V4zm4-1h2v2h-2V3zm4 1h2v2h-2V4z",
  "recuperator":
    "M12 2L22 12L12 22L2 12L12 2zm0 3.2L5.2 12L12 18.8L18.8 12L12 5.2zm-3.5 3.3L12 12l3.5-3.5 1.4 1.4L13.4 13.4l3.5 3.5-1.4 1.4L12 14.8l-3.5 3.5-1.4-1.4 3.5-3.5-3.5-3.5 1.4-1.4z",
  "cwu-tank":
    "M8 2h8a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm0 2a1 1 0 0 0-1 1v4h10V5a1 1 0 0 0-1-1H8zm-1 7v4h10v-4H7zm0 6v2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2H7z",
  "solax-pv":
    "M4 11h16l2 9H2l2-9zm3.5 2l-.8 5H11v-5H7.5zm5.5 0v5h4.3l-.8-5H13zM12 2l1.5 3h-3L12 2zm6.4 2.6l1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1zM5.6 4.6l2.1 2.1-1.4 1.4L4.2 6l1.4-1.4z",
  "battery":
    "M9 2h6v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2zm-2 6v12h10V8H7zm5.5 1.5L9.5 14H12l-1 4.5 3.5-5H12l.5-4z",
  "sprinkler":
    "M11 13h2v8h-2v-8zm-2-2h6v2H9v-2zm3-7c3.5 0 6.8 1.5 9 4l-1.5 1.3C17.6 7.3 14.9 6 12 6S6.4 7.3 4.5 9.3L3 8c2.2-2.5 5.5-4 9-4zm0 3.5c2.2 0 4.3.9 5.8 2.4l-1.4 1.4c-1.1-1.1-2.7-1.8-4.4-1.8s-3.3.7-4.4 1.8L6.2 9.9C7.7 8.4 9.8 7.5 12 7.5z",
  "drip-line":
    "M2 6h20v3H2V6zm4 6c0 0-2 2.8-2 4.2a2 2 0 0 0 4 0C8 14.8 6 12 6 12zm6 2c0 0-2 2.8-2 4.2a2 2 0 0 0 4 0C14 16.8 12 14 12 14zm6-2c0 0-2 2.8-2 4.2a2 2 0 0 0 4 0C20 14.8 18 12 18 12z",
  "blinds":
    "M3 3h18v18H3V3zm2 2v2h14V5H5zm0 4v2h14V9H5zm0 4v2h14v-2H5zm0 4v2h14v-2H5z",
  "lights":
    "M12 2a7 7 0 0 0-4 12.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26A7 7 0 0 0 12 2zm-2 19h4v1a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1zm2-17a5 5 0 0 1 2.7 9.21l-.7.45V17h-4v-3.34l-.7-.45A5 5 0 0 1 12 4z",
  "miele":
    "M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1 3v3h12V5H6zm6 5a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 2.5A2.5 2.5 0 1 1 9.5 15 2.5 2.5 0 0 1 12 12.5z",
  "vacuum":
    "M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 2a7 7 0 1 1-7 7 7 7 0 0 1 7-7zm0 2.5A2.5 2.5 0 1 0 14.5 10 2.5 2.5 0 0 0 12 7.5zm-4.5 7.5a1.5 1.5 0 1 0 1.5 1.5 1.5 1.5 0 0 0-1.5-1.5zm9 0a1.5 1.5 0 1 0 1.5 1.5 1.5 1.5 0 0 0-1.5-1.5z",
  "aeronode":
    "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2.2A7.8 7.8 0 1 1 4.2 12 7.8 7.8 0 0 1 12 4.2zM6.8 10.6c1.2-1.4 2.8-1.4 4.1-.2 1.1 1 2.2 1 3.3-.1l1.2-1.2 1.3 1.3-1.2 1.2c-1.8 1.8-4 1.8-5.9.1-.6-.5-1.1-.5-1.6.1l-.9 1-1.3-1.2zm0 4.2c1.2-1.4 2.8-1.4 4.1-.2 1.1 1 2.2 1 3.3-.1l1.2-1.2 1.3 1.3-1.2 1.2c-1.8 1.8-4 1.8-5.9.1-.6-.5-1.1-.5-1.6.1l-.9 1-1.3-1.2z",
};

window.customIcons = window.customIcons || {};
window.customIcons.aurora = {
  getIcon: async (name) => {
    const path = AURORA_ICONS[name];
    if (!path) return null;
    return { path, viewBox: "0 0 24 24" };
  },
  getIconList: async () => Object.keys(AURORA_ICONS).map((name) => ({ name })),
};

function refreshAuroraIcons() {
  if (typeof document === "undefined") return;
  let visited = 0;
  const maxNodes = 4000;
  const stack = [document];
  while (stack.length && visited < maxNodes) {
    const root = stack.pop();
    if (!root) continue;
    let nodes = [];
    try {
      nodes = root.querySelectorAll ? root.querySelectorAll("*") : [];
    } catch (_err) {
      continue;
    }
    for (let i = 0; i < nodes.length && visited < maxNodes; i++) {
      visited++;
      const el = nodes[i];
      if (!el) continue;
      try {
        if (
          el.localName === "ha-icon" &&
          typeof el.icon === "string" &&
          el.icon.startsWith("aurora:") &&
          (el._legacy || !el._path)
        ) {
          const ic = el.icon;
          el._legacy = false;
          el.icon = "";
          const restore = () => {
            try {
              el._legacy = false;
              el.icon = ic;
            } catch (_e) {}
          };
          if (el.updateComplete && typeof el.updateComplete.then === "function") {
            el.updateComplete.then(restore).catch(() => setTimeout(restore, 0));
          } else {
            setTimeout(restore, 0);
          }
        }
        if (el.shadowRoot) {
          stack.push(el.shadowRoot);
        }
      } catch (_err) {
        // Ignore inaccessible elements/shadow roots
      }
    }
  }
}

if (typeof document !== "undefined") {
  refreshAuroraIcons();
  [120, 500, 1500].forEach((ms) => setTimeout(refreshAuroraIcons, ms));
}

/* ============================================================================
 * SHARED HELPERS
 * ============================================================================ */
function defaultLwzEntities(prefix = "kotlownia_stiebel_eltron_lwz_x04_sol_") {
  const p = prefix || "";
  return {
    compressor: `binary_sensor.${p}compressor_on`,
    compressor_frequency: `sensor.${p}compressor_speed`,
    pump_hk1: `binary_sensor.${p}pump_on_hk1`,
    evaporator_defrost: `binary_sensor.${p}evaporator_defrost`,
    electric_heating: `binary_sensor.${p}electric_reheating`,
    outdoor_temperature: `sensor.${p}outdoor_temperature`,
    hot_gas_temperature: `sensor.${p}hot_gas_temperature`,
    high_pressure: `sensor.${p}high_pressure`,
    low_pressure: `sensor.${p}low_pressure`,
    flow_temperature: `sensor.${p}flow_temperature`,
    return_temperature: `sensor.${p}return_temperature`,
    volume_stream: `sensor.${p}volume_stream`,
    heater_pressure: `sensor.${p}heater_pressure`,
    room_hk1: `sensor.${p}actual_room_temperature_hk1`,
    target_hk1: `sensor.${p}target_room_temperature_hk1`,
    room_hk2: `sensor.${p}actual_room_temperature_hk2`,
    target_hk2: `sensor.${p}target_room_temperature_hk2`,
    water_temperature: `sensor.${p}actual_temperature_water`,
    water_target: `sensor.${p}target_temperature_water`,
    extract_air_temperature: `sensor.${p}extract_air_temperature`,
    extract_air_humidity: `sensor.${p}extract_air_humidity`,
    extract_air_dew_point: `sensor.${p}extract_air_dew_point`,
    vent_fan_speed: `sensor.${p}ventilation_air_actual_fan_speed`,
    vent_flow_rate: `sensor.${p}ventilation_air_target_flow_rate`,
    extract_fan_speed: `sensor.${p}extract_air_actual_fan_speed`,
    extract_flow_rate: `sensor.${p}extract_air_target_flowrate`,
    fan_level_day: `number.${p}fan_level_day`,
    fan_level_night: `number.${p}fan_level_night`,
    filter_vent: `binary_sensor.${p}filter_ventilation_air`,
    filter_extract: `binary_sensor.${p}filter_extract_air`,
    error_status: `binary_sensor.${p}error_status`,
    operation_mode: `select.${p}operation_mode`,
    sg_ready_active: `switch.${p}sg_ready_active`,
    sg_ready_state: `sensor.${p}sg_ready_state`,
    // Analytics & Daily Energy counters (stiebel_eltron_isg)
    produced_heating: `sensor.${p}produced_heating`,
    consumed_heating: `sensor.${p}consumed_heating`,
    produced_water: `sensor.${p}produced_water_heating`,
    consumed_water: `sensor.${p}consumed_water_heating`,
    produced_recovery: `sensor.${p}produced_recovery`,
    produced_heating_today: `sensor.${p}produced_heating_today`,
    consumed_heating_today: `sensor.${p}consumed_heating_today`,
    produced_water_today: `sensor.${p}produced_water_heating_today`,
    consumed_water_today: `sensor.${p}consumed_water_heating_today`,
    produced_recovery_today: `sensor.${p}produced_recovery_today`,
    produced_heating_total: `sensor.${p}produced_heating_total`,
    consumed_heating_total: `sensor.${p}consumed_heating_total`,
    produced_water_total: `sensor.${p}produced_water_heating_total`,
    consumed_water_total: `sensor.${p}consumed_water_heating_total`,
    produced_recovery_total: `sensor.${p}produced_recovery_total`,
    booster_heating_total: `sensor.${p}produced_electrical_booster_heating_total`,
    booster_water_total: `sensor.${p}produced_electrical_booster_water_heating_total`,
    efficiency_heating_24h: `sensor.${p}efficiency_heating_1_24_h`,
    efficiency_heating_12m: `sensor.${p}efficiency_heating_1_12_m`,
    efficiency_heating_24m: `sensor.${p}efficiency_heating_13_24_m`,
    efficiency_dhw_24h: `sensor.${p}efficiency_dhw_1_24_h`,
    efficiency_dhw_12m: `sensor.${p}efficiency_dhw_1_12_m`,
    compressor_starts: `sensor.${p}compressor_starts`,
    compressor_hours_co: `sensor.${p}compressor_heating`,
    compressor_hours_cwu: `sensor.${p}compressor_heating_water`,
  };
}

function resolveEntityId(hass, candidates) {
  const list = (Array.isArray(candidates) ? candidates : [candidates]).filter(Boolean);
  if (!list.length) return "";
  if (hass?.states) {
    for (const id of list) {
      const st = hass.states[id];
      if (st && st.state !== "unavailable" && st.state !== "unknown") return id;
    }
    for (const id of list) {
      if (hass.states[id]) return id;
    }
  }
  return list[0];
}

function numState(hass, entityId, fallback = null) {
  if (!hass || !entityId || !hass.states[entityId]) return fallback;
  const v = parseFloat(hass.states[entityId].state);
  return Number.isFinite(v) ? v : fallback;
}

function strState(hass, entityId, fallback = "—") {
  if (!hass || !entityId || !hass.states[entityId]) return fallback;
  const s = hass.states[entityId].state;
  return s === "unknown" || s === "unavailable" ? fallback : s;
}

function boolState(hass, entityId) {
  if (!hass || !entityId || !hass.states[entityId]) return false;
  return hass.states[entityId].state === "on";
}

function energyToKwh(hass, entityId) {
  const v = numState(hass, entityId, null);
  if (v === null) return null;
  const unit = String(hass?.states?.[entityId]?.attributes?.unit_of_measurement || "").trim();
  if (unit === "Wh") return v / 1000;
  if (unit === "MWh") return v * 1000;
  return v;
}

function localDayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fmt(val, digits = 1, suffix = "") {
  if (val === null || val === undefined || !Number.isFinite(val)) return "—";
  return `${val.toFixed(digits)}${suffix}`;
}

function openMoreInfo(el, entityId) {
  if (!entityId) return;
  el.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: true,
      composed: true,
      detail: { entityId },
    })
  );
}

function navigateTo(path) {
  if (!path) return;
  if (path.startsWith("#")) {
    window.location.hash = path;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true }));
  }
}

function resolveLwzTelemetry(
  hass,
  prefix = "kotlownia_stiebel_eltron_lwz_x04_sol_",
  overrides = {},
  cache = null
) {
  const p = prefix === undefined || prefix === null ? "kotlownia_stiebel_eltron_lwz_x04_sol_" : String(prefix);
  const o = overrides || {};
  const todayKey = localDayKey();

  if (cache && cache.dayKey !== todayKey) {
    cache.dayKey = todayKey;
    cache.lastGood = {};
    cache.recorder = null;
    cache.recFetchedAt = 0;
  }

  const pick = (domain, ovKey, ...names) => {
    const cands = [];
    if (o[ovKey]) cands.push(o[ovKey]);
    if (p || o[ovKey] !== undefined) {
      for (const n of names) {
        if (!n) continue;
        cands.push(n.includes(".") ? n : `${domain}.${p}${n}`);
      }
    }
    return resolveEntityId(hass, cands);
  };

  const ids = {
    compressor: pick("binary_sensor", "compressor", "compressor_on", "compressor", "heat_pump_1_on"),
    compressor_frequency: pick("sensor", "compressor_frequency", "compressor_speed", "compressor_frequency"),
    current_power_consumption: pick("sensor", "current_power_consumption", "current_power_consumption"),
    is_heating: pick("binary_sensor", "is_heating", "is_heating"),
    is_heating_water: pick("binary_sensor", "is_heating_water", "is_heating_water"),
    is_cooling: pick("binary_sensor", "is_cooling", "is_cooling", "cooling_mode"),
    is_summer_mode: pick("binary_sensor", "is_summer_mode", "is_summer_mode"),
    pump_hk1: pick("binary_sensor", "pump_hk1", "pump_on_hk1", "pump_hk1", "heating_circuit_1_pump"),
    pump_hk2: pick("binary_sensor", "pump_hk2", "pump_on_hk2", "pump_hk2", "heating_circuit_2_pump"),
    evaporator_defrost: pick("binary_sensor", "evaporator_defrost", "evaporator_defrost"),
    electric_heating: pick(
      "binary_sensor",
      "electric_heating",
      "electric_reheating",
      "electric_heating",
      "nhz_stages_running",
      "emergency_heating_1",
      "emergency_heating_1_2",
      "electrical_booster_heating"
    ),
    outdoor_temperature: pick("sensor", "outdoor_temperature", "outdoor_temperature", "outside_air_temperature"),
    hot_gas_temperature: pick("sensor", "hot_gas_temperature", "hot_gas_temperature", "hot_gas_temperature_wp1"),
    high_pressure: pick("sensor", "high_pressure", "high_pressure", "high_pressure_wp1"),
    low_pressure: pick("sensor", "low_pressure", "low_pressure", "low_pressure_wp1"),
    flow_temperature: pick("sensor", "flow_temperature", "flow_temperature", "flow_temperature_wp", "flow_temperature_wp1"),
    return_temperature: pick("sensor", "return_temperature", "return_temperature", "return_temperature_wp1"),
    volume_stream: pick("sensor", "volume_stream", "volume_stream", "volume_stream_wp1"),
    heater_pressure: pick("sensor", "heater_pressure", "heater_pressure"),
    room_hk1: pick(
      "sensor",
      "room_hk1",
      "actual_room_temperature_hk1",
      "actual_room_temperature_hk_1",
      "actual_temperature_hk1",
      "actual_temperature_hk_1",
      "actual_temperature_fek"
    ),
    target_hk1: pick(
      "sensor",
      "target_hk1",
      "target_room_temperature_hk1",
      "target_room_temperature_hk_1",
      "target_temperature_hk1",
      "target_temperature_hk_1"
    ),
    room_hk2: pick(
      "sensor",
      "room_hk2",
      "actual_room_temperature_hk2",
      "actual_room_temperature_hk_2",
      "actual_temperature_hk2",
      "actual_temperature_hk_2"
    ),
    target_hk2: pick(
      "sensor",
      "target_hk2",
      "target_room_temperature_hk2",
      "target_room_temperature_hk_2",
      "target_temperature_hk2",
      "target_temperature_hk_2"
    ),
    climate_hk1: pick("climate", "climate_hk1", "heat_circuit_1", "climate_hk_1", "hk1"),
    climate_hk2: pick("climate", "climate_hk2", "heat_circuit_2", "climate_hk_2", "hk2"),
    water_temperature: pick("sensor", "water_temperature", "actual_temperature_water"),
    water_target: resolveEntityId(
      hass,
      [
        o.water_target,
        `sensor.${p}target_temperature_water`,
        `number.${p}comfort_water_temperature_target`,
        `number.${p}eco_water_temperature_target`,
      ].filter(Boolean)
    ),
    extract_air_temperature: pick("sensor", "extract_air_temperature", "extract_air_temperature"),
    extract_air_humidity: pick("sensor", "extract_air_humidity", "extract_air_humidity"),
    extract_air_dew_point: pick("sensor", "extract_air_dew_point", "extract_air_dew_point"),
    vent_fan_speed: pick("sensor", "vent_fan_speed", "ventilation_air_actual_fan_speed", "supply_air_fan_control"),
    vent_flow_rate: pick("sensor", "vent_flow_rate", "ventilation_air_target_flow_rate", "supply_air_flow_rate"),
    extract_fan_speed: pick(
      "sensor",
      "extract_fan_speed",
      "extract_air_actual_fan_speed",
      "extract_air_actual",
      "exhaust_air_fan_control"
    ),
    extract_flow_rate: pick(
      "sensor",
      "extract_flow_rate",
      "extract_air_target_flowrate",
      "extract_air_target_flow_rate",
      "exhaust_air_flow_rate"
    ),
    ventilation: pick("binary_sensor", "ventilation", "ventilation"),
    fan_level_day: pick(
      "number",
      "fan_level_day",
      "fan_level_day",
      "fan_level_comfort",
      "ventilation_stage_comfort"
    ),
    fan_level_night: pick(
      "number",
      "fan_level_night",
      "fan_level_night",
      "fan_level_eco",
      "ventilation_stage_eco"
    ),
    filter_vent: pick("binary_sensor", "filter_vent", "filter_ventilation_air", "filter"),
    filter_extract: pick("binary_sensor", "filter_extract", "filter_extract_air"),
    error_status: pick("binary_sensor", "error_status", "error_status"),
    active_error: pick("sensor", "active_error", "active_error"),
    operation_mode: pick("select", "operation_mode", "operation_mode"),
    sg_ready_active: resolveEntityId(
      hass,
      [o.sg_ready_active, `switch.${p}sg_ready_active`, `binary_sensor.${p}sg_ready_active`].filter(Boolean)
    ),
    sg_ready_state: pick("sensor", "sg_ready_state", "sg_ready_state"),
    // Energy & Analytics sensors
    consumed_heating_today: pick("sensor", "consumed_heating_today", "consumed_heating_today"),
    consumed_water_today: resolveEntityId(
      hass,
      [
        o.consumed_water_today,
        o.consumed_water_heating_today,
        `sensor.${p}consumed_water_heating_today`,
      ].filter(Boolean)
    ),
    consumed_heating: pick("sensor", "consumed_heating", "consumed_heating"),
    consumed_heating_total: pick("sensor", "consumed_heating_total", "consumed_heating_total"),
    consumed_water: resolveEntityId(
      hass,
      [o.consumed_water, o.consumed_water_heating, `sensor.${p}consumed_water_heating`].filter(Boolean)
    ),
    consumed_water_total: pick("sensor", "consumed_water_total", "consumed_water_heating_total"),
    produced_heating_today: pick("sensor", "produced_heating_today", "produced_heating_today"),
    produced_heating: pick("sensor", "produced_heating", "produced_heating"),
    produced_heating_total: pick("sensor", "produced_heating_total", "produced_heating_total"),
    produced_water_today: resolveEntityId(
      hass,
      [
        o.produced_water_today,
        o.produced_water_heating_today,
        `sensor.${p}produced_water_heating_today`,
      ].filter(Boolean)
    ),
    produced_water: resolveEntityId(
      hass,
      [o.produced_water, o.produced_water_heating, `sensor.${p}produced_water_heating`].filter(Boolean)
    ),
    produced_water_total: pick("sensor", "produced_water_total", "produced_water_heating_total"),
    produced_recovery_today: pick("sensor", "produced_recovery_today", "produced_recovery_today"),
    produced_recovery: pick("sensor", "produced_recovery", "produced_recovery"),
    produced_recovery_total: pick("sensor", "produced_recovery_total", "produced_recovery_total"),
    booster_heating_total: pick("sensor", "booster_heating_total", "produced_electrical_booster_heating_total"),
    booster_water_total: pick("sensor", "booster_water_total", "produced_electrical_booster_water_heating_total"),
    efficiency_heating_24h: pick("sensor", "efficiency_heating_24h", "efficiency_heating_1_24_h"),
    efficiency_heating_12m: pick("sensor", "efficiency_heating_12m", "efficiency_heating_1_12_m"),
    efficiency_heating_24m: pick("sensor", "efficiency_heating_24m", "efficiency_heating_13_24_m"),
    efficiency_dhw_24h: pick("sensor", "efficiency_dhw_24h", "efficiency_dhw_1_24_h"),
    efficiency_dhw_12m: pick("sensor", "efficiency_dhw_12m", "efficiency_dhw_1_12_m"),
    compressor_starts: pick("sensor", "compressor_starts", "compressor_starts"),
    compressor_hours_co: pick("sensor", "compressor_hours_co", "compressor_heating", "compressor_heating_hp_1"),
    compressor_hours_cwu: pick("sensor", "compressor_hours_cwu", "compressor_heating_water", "compressor_heating_water_hp_1"),
  };

  const resolveDailyChannel = (todayId, dayAndTotalId, totalBaseId, cacheKey, recKey, maxSaneDiff) => {
    let v = energyToKwh(hass, todayId);
    if (v === null) {
      const comb = energyToKwh(hass, dayAndTotalId);
      const base = energyToKwh(hass, totalBaseId);
      if (comb !== null && base !== null) {
        const diff = comb - base;
        if (diff >= -0.05 && diff <= maxSaneDiff) {
          v = Math.max(0, diff);
        }
      }
    }
    const recVal = cache?.dayKey === todayKey && typeof cache?.recorder?.[recKey] === "number" ? cache.recorder[recKey] : null;
    if (v === null && recVal !== null) v = recVal;
    if (cache) {
      cache.lastGood = cache.lastGood || {};
      if (v !== null) cache.lastGood[cacheKey] = v;
      else if (typeof cache.lastGood[cacheKey] === "number") v = cache.lastGood[cacheKey];
    }
    return v;
  };

  const coToday = resolveDailyChannel(
    ids.consumed_heating_today,
    ids.consumed_heating,
    ids.consumed_heating_total,
    "coToday",
    "co",
    120
  );
  const cwuToday = resolveDailyChannel(
    ids.consumed_water_today,
    ids.consumed_water,
    ids.consumed_water_total,
    "cwuToday",
    "cwu",
    120
  );
  const prodCoToday = resolveDailyChannel(
    ids.produced_heating_today,
    ids.produced_heating,
    ids.produced_heating_total,
    "prodCoToday",
    "prodCo",
    400
  );
  const prodCwuToday = resolveDailyChannel(
    ids.produced_water_today,
    ids.produced_water,
    ids.produced_water_total,
    "prodCwuToday",
    "prodCwu",
    400
  );
  const prodRecToday = resolveDailyChannel(
    ids.produced_recovery_today,
    ids.produced_recovery,
    ids.produced_recovery_total,
    "prodRecToday",
    "prodRec",
    400
  );

  const cCoLife = energyToKwh(hass, ids.consumed_heating) ?? energyToKwh(hass, ids.consumed_heating_total);
  const cCwuLife = energyToKwh(hass, ids.consumed_water) ?? energyToKwh(hass, ids.consumed_water_total);
  let consumedLifetime = cCoLife !== null || cCwuLife !== null ? (cCoLife || 0) + (cCwuLife || 0) : null;
  if (cache) {
    cache.lastGood = cache.lastGood || {};
    if (consumedLifetime !== null) cache.lastGood.consumedLifetime = consumedLifetime;
    else if (typeof cache.lastGood.consumedLifetime === "number") consumedLifetime = cache.lastGood.consumedLifetime;
  }

  const consumedToday = coToday !== null || cwuToday !== null ? (coToday || 0) + (cwuToday || 0) : null;
  const prodToday = prodCoToday !== null || prodCwuToday !== null ? (prodCoToday || 0) + (prodCwuToday || 0) : null;
  const copToday =
    prodToday !== null && consumedToday !== null && consumedToday > 0.1 ? prodToday / consumedToday : null;

  const hz = numState(hass, ids.compressor_frequency, 0) || 0;
  const compBit = boolState(hass, ids.compressor);
  const isHeatBit = boolState(hass, ids.is_heating);
  const isCwuBit = boolState(hass, ids.is_heating_water);
  const isCoolBit = boolState(hass, ids.is_cooling);
  const summerMode = boolState(hass, ids.is_summer_mode);
  const defrost = boolState(hass, ids.evaporator_defrost);
  const booster = boolState(hass, ids.electric_heating);
  const hk1Pump = boolState(hass, ids.pump_hk1);
  const hk2Pump = boolState(hass, ids.pump_hk2);
  const compOn = compBit || hz > 0 || isHeatBit || isCwuBit || isCoolBit;
  const hasNativeModeBits = Boolean(hass?.states?.[ids.is_heating] || hass?.states?.[ids.is_heating_water]);

  const cwuActive = !defrost && (hasNativeModeBits ? isCwuBit : compOn && !hk1Pump);
  const coActive = !defrost && (hasNativeModeBits ? isHeatBit : compOn && hk1Pump);
  const coolActive = !defrost && isCoolBit;

  let modeLabel = "Postój";
  let modeShort = "Postój";
  if (booster) {
    modeLabel = cwuActive ? "CWU + Grzałka" : "Grzanie + Grzałka";
    modeShort = "Grzałka";
  } else if (defrost) {
    modeLabel = "Odszranianie";
    modeShort = "Odszr.";
  } else if (cwuActive) {
    modeLabel = "Grzanie CWU";
    modeShort = "CWU";
  } else if (coActive) {
    modeLabel = "Grzanie CO";
    modeShort = "CO";
  } else if (coolActive) {
    modeLabel = "Chłodzenie";
    modeShort = "Chłodz.";
  } else if (compOn) {
    modeLabel = "Praca sprężarki";
    modeShort = "Praca";
  } else if (summerMode) {
    modeLabel = "Tryb Lato • Rekuperacja";
    modeShort = "Lato";
  }

  const climateAttrNum = (eid, attr) => {
    const val = Number(hass?.states?.[eid]?.attributes?.[attr]);
    return Number.isFinite(val) ? val : null;
  };
  const roomHk1 = numState(hass, ids.room_hk1, null) ?? climateAttrNum(ids.climate_hk1, "current_temperature");
  const targetHk1 = numState(hass, ids.target_hk1, null) ?? climateAttrNum(ids.climate_hk1, "temperature");
  const roomHk2 = numState(hass, ids.room_hk2, null) ?? climateAttrNum(ids.climate_hk2, "current_temperature");
  const targetHk2 = numState(hass, ids.target_hk2, null) ?? climateAttrNum(ids.climate_hk2, "temperature");

  const anyEntityExists = Boolean(
    hass?.states &&
      Object.values(ids).some((id) => typeof id === "string" && id && Boolean(hass.states[id]))
  );

  return {
    ids,
    anyEntityExists,
    coToday,
    cwuToday,
    consumedToday,
    consumedLifetime,
    prodCoToday,
    prodCwuToday,
    prodToday,
    prodRecToday,
    copToday,
    hz,
    compOn,
    defrost,
    booster,
    hk1Pump,
    hk2Pump,
    coActive,
    cwuActive,
    coolActive,
    summerMode,
    modeLabel,
    modeShort,
    roomHk1,
    targetHk1,
    roomHk2,
    targetHk2,
  };
}

async function fetchLwzRecorderToday(hass, ids, cache, onUpdate) {
  if (!hass?.callWS || !hass?.states || !ids || !cache) return;
  const todayKey = localDayKey();
  if (cache.dayKey !== todayKey) {
    cache.dayKey = todayKey;
    cache.lastGood = {};
    cache.recorder = null;
    cache.recFetchedAt = 0;
  }
  if (cache.recFetching) return;
  if (cache.recFetchedAt && Date.now() - cache.recFetchedAt < 300000) return;

  const mapPairs = [
    ["co", ids.consumed_heating],
    ["cwu", ids.consumed_water],
    ["prodCo", ids.produced_heating],
    ["prodCwu", ids.produced_water],
    ["prodRec", ids.produced_recovery],
  ].filter(([, eid]) => eid && hass.states[eid]);

  const statIds = [...new Set(mapPairs.map(([, eid]) => eid))];
  if (!statIds.length) return;

  cache.recFetching = true;
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const res = await hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: start.toISOString(),
      end_time: new Date().toISOString(),
      statistic_ids: statIds,
      period: "hour",
      types: ["change", "sum", "state"],
    });
    const nextRec = {};
    for (const [key, eid] of mapPairs) {
      const series = res?.[eid];
      if (!Array.isArray(series) || !series.length) continue;
      const unit = String(hass.states[eid]?.attributes?.unit_of_measurement || "").trim();
      const scale = unit === "Wh" ? 0.001 : unit === "MWh" ? 1000 : 1;
      let total = 0;
      let valid = false;
      for (let i = 0; i < series.length; i++) {
        const pt = series[i];
        let d = null;
        if (typeof pt.change === "number" && Number.isFinite(pt.change)) d = pt.change;
        else if (i > 0 && typeof pt.sum === "number" && typeof series[i - 1].sum === "number") d = pt.sum - series[i - 1].sum;
        else if (i > 0 && typeof pt.state === "number" && typeof series[i - 1].state === "number") d = pt.state - series[i - 1].state;
        if (d !== null && Number.isFinite(d)) {
          total += Math.max(0, d * scale);
          valid = true;
        }
      }
      if (valid) nextRec[key] = total;
    }
    cache.recorder = nextRec;
    cache.recFetchedAt = Date.now();
    if (typeof onUpdate === "function") onUpdate();
  } catch (_) {
    cache.recFetchedAt = Date.now();
  } finally {
    cache.recFetching = false;
  }
}

/* ============================================================================
 * 2. CARD 1: custom:aurora-lwz-hub-card
 * Spatial Obsidian + Multi-Layer Aurora Ribbons + Zero-Wobble Axial Rotors
 * ============================================================================ */
class AuroraLwzHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._lwzCache = {};
    this._lastIds = null;
    this._roleEntities = {};
  }

  static getConfigElement() {
    return document.createElement("aurora-lwz-hub-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Stiebel Eltron LWZ 8 CS Premium",
      entity_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#pompa-sterowanie",
      max_compressor_hz: 90,
      show_header: true,
    };
  }

  setConfig(config) {
    this._config = {
      title: "Stiebel Eltron LWZ 8 CS Premium",
      entity_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#pompa-sterowanie",
      max_compressor_hz: 90,
      show_header: true,
      ...config,
    };
    this._entities = {
      ...defaultLwzEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._lwzCache = {};
    this._lastIds = null;
    this._roleEntities = {};
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateValues();
    if (this._lastIds) {
      fetchLwzRecorderToday(hass, this._lastIds, this._lwzCache, () => this._updateValues());
    }
  }

  getCardSize() {
    return 7;
  }

  _renderSkeleton() {
    this._rendered = true;
    const showHeader = this._config.show_header !== false;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        @keyframes auroraGlide { 0% { stroke-dashoffset: 240; } 100% { stroke-dashoffset: 0; } }
        @keyframes spinCenter { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ambientBreath { 0%, 100% { opacity: 0.45; transform: scale(0.97); } 50% { opacity: 0.92; transform: scale(1.04); } }
        @keyframes shimmerSweep { 0% { transform: translateX(-90px) skewX(-22deg); opacity: 0; } 20% { opacity: 0.22; } 45% { opacity: 0; } 100% { transform: translateX(190px) skewX(-22deg); opacity: 0; } }
        @keyframes bubbleFloat { 0% { transform: translateY(14px) scale(0.5); opacity: 0; } 30% { opacity: 0.85; } 100% { transform: translateY(-28px) scale(1.1); opacity: 0; } }
        @keyframes heatRise { 0% { transform: translateY(4px); opacity: 0; } 45% { opacity: 0.85; } 100% { transform: translateY(-7px); opacity: 0; } }
        @keyframes waveFlow { 0% { transform: translateX(0); } 100% { transform: translateX(-44px); } }
        @keyframes boosterPulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }

        ha-card {
          background:
            radial-gradient(58% 52% at 50% 44%, var(--ambient-glow, rgba(251, 146, 60, 0.16)), transparent 70%),
            radial-gradient(42% 45% at 86% 45%, rgba(52, 211, 153, 0.09), transparent 65%),
            radial-gradient(42% 45% at 50% 92%, rgba(59, 130, 246, 0.09), transparent 65%),
            linear-gradient(165deg, #060911 0%, #0a101d 52%, #05080f 100%) !important;
          border: 1px solid var(--stage-border, rgba(251, 146, 60, 0.4)) !important;
          border-radius: 26px !important;
          box-shadow: 0 24px 64px rgba(0,0,0,0.55), 0 0 32px var(--stage-shadow, rgba(251,146,60,0.16)), inset 0 1px 0 rgba(255,255,255,0.12) !important;
          padding: 18px;
          color: #f8fafc;
          overflow: hidden;
          transition: border-color 0.5s ease, box-shadow 0.5s ease;
        }
        .header {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
          gap: 10px; margin-bottom: 14px;
        }
        .header-left { display: flex; align-items: center; gap: 12px; }
        .orb {
          width: 40px; height: 40px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(251, 146, 60, 0.16); border: 1px solid rgba(251, 146, 60, 0.4);
          box-shadow: 0 0 20px rgba(251, 146, 60, 0.3);
        }
        .title { font-size: 16px; font-weight: 700; color: #fff; margin: 0; line-height: 1.2; }
        .subtitle { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 2px; }
        .pill {
          font-size: 11px; font-weight: 600; padding: 2px 10px; border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06); color: #e2e8f0;
        }
        .pill-warn { background: rgba(239,68,68,0.22); border-color: rgba(239,68,68,0.55); color: #fca5a5; animation: boosterPulse 1.2s infinite; }
        .pill-sg { background: rgba(16,185,129,0.2); border-color: rgba(52,211,153,0.45); color: #6ee7b7; }
        .btn-ctrl {
          cursor: pointer; font-size: 12px; font-weight: 600; color: #f8fafc;
          background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18);
          border-radius: 12px; padding: 7px 12px; transition: background 0.2s;
        }
        .btn-ctrl:hover { background: rgba(255,255,255,0.16); }

        .svg-wrap { width: 100%; overflow-x: auto; }
        svg { width: 100%; min-width: 660px; height: auto; display: block; user-select: none; }
        .clickable { cursor: pointer; }
        .clickable:hover rect.card-bg { stroke: rgba(255,255,255,0.38); }

        .fan-rotor { transform-origin: 0px 0px; animation: spinCenter var(--spin, 1.5s) linear infinite; }
        .fan-stop { animation-play-state: paused !important; }
        .conduit-outer { fill: none; stroke: rgba(255, 255, 255, 0.055); stroke-linecap: round; }
        .conduit-spec { fill: none; stroke: rgba(255, 255, 255, 0.11); stroke-width: 1; stroke-linecap: round; }
        .aurora-bed { fill: none; stroke-linecap: round; transition: opacity 0.4s ease; }
        .aurora-r1 { fill: none; stroke-linecap: round; stroke-dasharray: 64 176; animation: auroraGlide var(--dur, 1.9s) linear infinite; transition: opacity 0.4s ease; }
        .aurora-r2 { fill: none; stroke-linecap: round; stroke-dasharray: 42 198; animation: auroraGlide var(--dur, 1.9s) linear infinite; animation-delay: calc(var(--dur, 1.9s) * -0.5); transition: opacity 0.4s ease; }
        .aurora-core { fill: none; stroke: #ffffff; stroke-linecap: round; stroke-dasharray: 20 220; opacity: 0.88; animation: auroraGlide var(--dur, 1.9s) linear infinite; transition: opacity 0.4s ease; }
        .flow-off { opacity: 0 !important; animation-play-state: paused !important; }
        .breath { transform-box: fill-box; transform-origin: center; animation: ambientBreath 3s ease-in-out infinite; }
        .shimmer { animation: shimmerSweep 5.5s ease-in-out infinite; }
        .bubble { animation: bubbleFloat 2.4s ease-in infinite; }
        .heat-w { animation: heatRise 1.8s ease-in-out infinite; }
        .wave-anim { animation: waveFlow 2.5s linear infinite; }
        .booster-anim { animation: boosterPulse 1.1s ease-in-out infinite; }
        .hidden { display: none; }

        .t-title { font-size: 13px; font-weight: 700; fill: #f8fafc; }
        .t-big { font-size: 18px; font-weight: 800; fill: #ffffff; font-variant-numeric: tabular-nums; }
        .t-val { font-size: 12px; font-weight: 600; fill: #e2e8f0; font-variant-numeric: tabular-nums; }
        .t-sub { font-size: 12px; font-weight: 500; fill: #94a3b8; font-variant-numeric: tabular-nums; }

        .lwz-daily {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
          margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.08);
        }
        .lwz-tile {
          background: rgba(12, 18, 32, 0.72); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 15px; padding: 9px 12px; transition: border-color 0.2s, background 0.2s;
        }
        .lwz-tile:hover { border-color: rgba(255,255,255,0.28); background: rgba(18, 27, 46, 0.85); }
        .lwz-tile .lk { font-size: 11px; font-weight: 650; color: #94a3b8; }
        .lwz-tile .lv { font-size: 17px; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }
        .lwz-tile .ls { font-size: 11px; color: #cbd5e1; margin-top: 2px; font-variant-numeric: tabular-nums; }
        @media (max-width: 780px) { .lwz-daily { grid-template-columns: repeat(2, 1fr); } }
      </style>

      <ha-card id="card">
        ${showHeader ? `
        <div class="header">
          <div class="header-left">
            <div class="orb" id="orb">
              <svg width="22" height="22" viewBox="0 0 24 24" style="min-width:0;width:22px;height:22px;">
                <path id="orb-ico" d="M12 3C12 3 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11-6-11Z" stroke="#fdba74" stroke-width="2" fill="#f97316" fill-opacity="0.28"/>
              </svg>
            </div>
            <div>
              <div class="badges">
                <h2 class="title">${this._config.title}</h2>
                <span class="pill" id="status-pill">Ładowanie...</span>
                <span class="pill pill-sg hidden" id="sg-pill">☀ SG Ready</span>
                <span class="pill pill-warn hidden" id="booster-pill">⚡ Grzałka ON</span>
                <span class="pill pill-warn hidden" id="error-pill">⚠ Błąd pompy</span>
              </div>
              <div class="subtitle" id="op-mode-sub">Tryb: —</div>
            </div>
          </div>
          ${this._config.popup_hash ? `<button class="btn-ctrl" id="btn-ctrl">⚙ Sterowanie</button>` : ""}
        </div>` : ""}

        <div class="svg-wrap">
          <svg viewBox="0 0 1060 450">
            <defs>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glowWide" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="12" />
              </filter>
              <linearGradient id="glassCard" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e293b" stop-opacity="0.74" />
                <stop offset="100%" stop-color="#0b1120" stop-opacity="0.90" />
              </linearGradient>
              <linearGradient id="glassBorder" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.04" />
              </linearGradient>
              <linearGradient id="lwzShell" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e293b" /><stop offset="55%" stop-color="#0f172a" /><stop offset="100%" stop-color="#020617" />
              </linearGradient>
              <linearGradient id="gCoSup" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stop-color="#fbbf24" /><stop offset="50%" stop-color="#f97316" /><stop offset="100%" stop-color="#ef4444" />
              </linearGradient>
              <linearGradient id="gCoRet" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#a855f7" /><stop offset="100%" stop-color="#f97316" />
              </linearGradient>
              <linearGradient id="gOut" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#22d3ee" /><stop offset="100%" stop-color="#38bdf8" />
              </linearGradient>
              <linearGradient id="gCwu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#60a5fa" /><stop offset="100%" stop-color="#2563eb" />
              </linearGradient>
              <linearGradient id="gRekSup" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#34d399" /><stop offset="100%" stop-color="#10b981" />
              </linearGradient>
              <linearGradient id="gRekExt" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stop-color="#fbbf24" /><stop offset="100%" stop-color="#34d399" />
              </linearGradient>
              <linearGradient id="tankWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f97316" stop-opacity="0.88" />
                <stop offset="45%" stop-color="#3b82f6" stop-opacity="0.85" />
                <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.72" />
              </linearGradient>
              <linearGradient id="floorIso" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f97316" stop-opacity="0.34" /><stop offset="100%" stop-color="#ea580c" stop-opacity="0.06" />
              </linearGradient>
              <clipPath id="cwuClip"><rect x="10" y="10" width="40" height="66" rx="14" /></clipPath>
              <clipPath id="lwzClip"><rect x="0" y="0" width="166" height="178" rx="18" /></clipPath>
            </defs>

            <!-- AURORA CONDUITS -->
            <path d="M 530 78 L 530 124" class="conduit-outer" stroke-width="14" />
            <path id="out-bed" d="M 530 78 L 530 124" class="aurora-bed" stroke="url(#gOut)" stroke-width="11" opacity="0.28" filter="url(#glow)" />
            <path id="out-r1" d="M 530 78 L 530 124" class="aurora-r1" stroke="url(#gOut)" stroke-width="6" filter="url(#glow)" style="--dur:1.5s" />
            <path id="out-c1" d="M 530 78 L 530 124" class="aurora-core" stroke-width="2" style="--dur:1.5s" />

            <path d="M 412 198 C 340 198, 330 176, 262 176" class="conduit-outer" stroke-width="16" />
            <path d="M 412 191 C 340 191, 330 169, 262 169" class="conduit-spec" />
            <path id="co-bed" d="M 412 198 C 340 198, 330 176, 262 176" class="aurora-bed" stroke="url(#gCoSup)" stroke-width="13" opacity="0.32" filter="url(#glow)" />
            <path id="co-r1" d="M 412 198 C 340 198, 330 176, 262 176" class="aurora-r1" stroke="url(#gCoSup)" stroke-width="7" filter="url(#glow)" style="--dur:1.45s" />
            <path id="co-r2" d="M 412 198 C 340 198, 330 176, 262 176" class="aurora-r2" stroke="#fdba74" stroke-width="5" filter="url(#glow)" style="--dur:1.45s" />
            <path id="co-c1" d="M 412 198 C 340 198, 330 176, 262 176" class="aurora-core" stroke-width="2.2" style="--dur:1.45s" />

            <path d="M 262 238 C 330 238, 340 248, 412 248" class="conduit-outer" stroke-width="13" />
            <path id="ret-bed" d="M 262 238 C 330 238, 340 248, 412 248" class="aurora-bed" stroke="url(#gCoRet)" stroke-width="9" opacity="0.24" filter="url(#glow)" />
            <path id="ret-r1" d="M 262 238 C 330 238, 340 248, 412 248" class="aurora-r1" stroke="url(#gCoRet)" stroke-width="5.5" filter="url(#glow)" style="--dur:1.85s" />
            <path id="ret-c1" d="M 262 238 C 330 238, 340 248, 412 248" class="aurora-core" stroke-width="1.8" style="--dur:1.85s" />

            <path d="M 530 330 L 530 364" class="conduit-outer" stroke-width="16" />
            <path id="cwu-bed" d="M 530 330 L 530 364" class="aurora-bed flow-off" stroke="url(#gCwu)" stroke-width="13" opacity="0.35" filter="url(#glow)" />
            <path id="cwu-r1" d="M 530 330 L 530 364" class="aurora-r1 flow-off" stroke="url(#gCwu)" stroke-width="7" filter="url(#glow)" style="--dur:1.3s" />
            <path id="cwu-c1" d="M 530 330 L 530 364" class="aurora-core flow-off" stroke-width="2.2" style="--dur:1.3s" />

            <path d="M 648 198 C 720 198, 730 176, 798 176" class="conduit-outer" stroke-width="15" />
            <path d="M 648 191 C 720 191, 730 169, 798 169" class="conduit-spec" />
            <path id="rek1-bed" d="M 648 198 C 720 198, 730 176, 798 176" class="aurora-bed" stroke="url(#gRekSup)" stroke-width="11" opacity="0.28" filter="url(#glow)" />
            <path id="rek1-r1" d="M 648 198 C 720 198, 730 176, 798 176" class="aurora-r1" stroke="url(#gRekSup)" stroke-width="6" filter="url(#glow)" style="--dur:1.7s" />
            <path id="rek1-c1" d="M 648 198 C 720 198, 730 176, 798 176" class="aurora-core" stroke-width="2" style="--dur:1.7s" />

            <path d="M 798 238 C 730 238, 720 248, 648 248" class="conduit-outer" stroke-width="13" />
            <path id="rek2-bed" d="M 798 238 C 730 238, 720 248, 648 248" class="aurora-bed" stroke="url(#gRekExt)" stroke-width="9" opacity="0.24" filter="url(#glow)" />
            <path id="rek2-r1" d="M 798 238 C 730 238, 720 248, 648 248" class="aurora-r1" stroke="url(#gRekExt)" stroke-width="5.5" filter="url(#glow)" style="--dur:1.95s" />

            <!-- TOP NODE: OUTDOOR -->
            <g class="clickable" data-role="outdoor" transform="translate(362, 6)">
              <rect class="card-bg" width="336" height="72" rx="22" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.4" />
              <circle cx="40" cy="36" r="20" fill="#22d3ee" fill-opacity="0.16" class="breath" />
              <path d="M40 22v28M28 29l24 14M52 29L28 43" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" />
              <text x="74" y="28" class="t-title">Powietrze zewnętrzne</text>
              <text id="v-out" x="74" y="52" class="t-big" style="fill:#67e8f9">— °C</text>
              <line x1="176" y1="15" x2="176" y2="57" stroke="rgba(255,255,255,0.1)" />
              <text x="192" y="29" class="t-sub">Gorący gaz / Ciśn.</text>
              <text id="v-hotgas" x="192" y="49" class="t-val" style="fill:#fca5a5">—</text>
            </g>

            <!-- CENTER HERO: LWZ UNIT (ZERO-WOBBLE CENTERED ROTOR AT 83,102) -->
            <g class="clickable" data-role="compressor" transform="translate(412, 124)">
              <ellipse id="center-aura" cx="118" cy="103" rx="130" ry="110" fill="#fb923c" fill-opacity="0.18" filter="url(#glowWide)" class="breath" />
              <rect class="card-bg" width="236" height="206" rx="28" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.6" />
              <g transform="translate(35, 14)">
                <rect width="166" height="178" rx="18" fill="url(#lwzShell)" stroke="rgba(255,255,255,0.16)" stroke-width="1.4" />
                <g clip-path="url(#lwzClip)">
                  <rect x="0" y="0" width="36" height="178" fill="#ffffff" fill-opacity="0.14" class="shimmer" />
                </g>
                <rect x="16" y="12" width="134" height="32" rx="9" fill="#020617" stroke="rgba(255,255,255,0.1)" />
                <rect id="oled-bar" x="24" y="19" width="118" height="4" rx="2" fill="#fb923c" filter="url(#glow)" />
                <text id="v-hz" x="83" y="38" text-anchor="middle" class="t-val" style="fill:#fdba74">SPRĘŻARKA —</text>

                <g transform="translate(83, 102)">
                  <circle cx="0" cy="0" r="40" fill="#020617" fill-opacity="0.9" stroke="rgba(255,255,255,0.09)" stroke-width="4" />
                  <circle id="hz-ring" cx="0" cy="0" r="40" fill="none" stroke="#fb923c" stroke-width="4.5" stroke-dasharray="0 252" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)" />
                  <circle id="booster-ring" cx="0" cy="0" r="46" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="8 6" class="hidden booster-anim" filter="url(#glow)" />
                  <g id="comp-fan" class="fan-rotor fan-stop">
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(0)" />
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(60)" />
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(120)" />
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(180)" />
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(240)" />
                    <path d="M 0,-6 C 7,-12 10,-24 3,-31 C -2,-32 -5,-22 -3,-6 Z" fill="#fb923c" transform="rotate(300)" />
                    <circle cx="0" cy="0" r="8" fill="#1e293b" stroke="#fdba74" stroke-width="2" />
                    <circle cx="0" cy="0" r="3" fill="#ffffff" />
                  </g>
                </g>
                <text id="v-power" x="83" y="166" text-anchor="middle" class="t-val">Moc: — kW</text>
              </g>
            </g>

            <!-- LEFT NODE: CO HK1 / HK2 -->
            <g class="clickable" data-role="co" transform="translate(18, 102)">
              <rect class="card-bg" width="244" height="218" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5" />
              <g transform="translate(18, 20)">
                <polygon points="34,8 66,24 34,40 2,24" fill="url(#floorIso)" stroke="#fb923c" stroke-width="1.4" />
                <path id="floor-coil" d="M14 24 L34 14 L46 20 L26 30 L38 36 L54 27" fill="none" stroke="#f97316" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" />
                <g id="floor-heat">
                  <path d="M24 8 Q26 3 24 -1" stroke="#fdba74" stroke-width="1.8" fill="none" stroke-linecap="round" class="heat-w" />
                  <path d="M36 5 Q38 0 36 -4" stroke="#fdba74" stroke-width="1.8" fill="none" stroke-linecap="round" class="heat-w" style="animation-delay:0.5s" />
                </g>
              </g>
              <text x="94" y="34" class="t-title">Ogrzewanie CO</text>
              <text id="v-flow" x="94" y="57" class="t-big" style="fill:#fdba74">— °C</text>
              <text id="v-ret" x="94" y="75" class="t-sub">Powrót: —</text>
              <line x1="20" y1="94" x2="224" y2="94" stroke="rgba(255,255,255,0.08)" />
              <text x="20" y="118" class="t-val" style="fill:#fb923c">● Obieg HK1</text>
              <text id="v-hk1" x="224" y="118" text-anchor="end" class="t-val">—</text>
              <text x="20" y="144" class="t-val" style="fill:#60a5fa">● Obieg HK2</text>
              <text id="v-hk2" x="224" y="144" text-anchor="end" class="t-val">—</text>
              <line x1="20" y1="162" x2="224" y2="162" stroke="rgba(255,255,255,0.08)" />
              <text id="v-pump" x="20" y="185" class="t-val">Pompa HK1: —</text>
              <text id="v-press" x="224" y="185" text-anchor="end" class="t-sub">Ciśn.: —</text>
              <text id="v-vol" x="20" y="204" class="t-sub">Przepływ: —</text>
            </g>

            <!-- RIGHT NODE: REKUPERACJA (ZERO-WOBBLE ROTOR AT 46,46) -->
            <g class="clickable" data-role="vent" transform="translate(798, 102)">
              <rect class="card-bg" width="244" height="218" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5" />
              <g transform="translate(46, 46)">
                <circle cx="0" cy="0" r="26" fill="#10b981" fill-opacity="0.14" class="breath" />
                <circle cx="0" cy="0" r="22" fill="#0b1120" fill-opacity="0.85" stroke="rgba(255,255,255,0.08)" stroke-width="3" />
                <circle id="vent-ring" cx="0" cy="0" r="22" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="92 138" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)" />
                <g id="rek-fan" class="fan-rotor" style="--spin:1.7s">
                  <path d="M 0,-4 C 4,-7 6,-14 2,-17 C -1,-18 -3,-12 -2,-4 Z" fill="#34d399" transform="rotate(0)" />
                  <path d="M 0,-4 C 4,-7 6,-14 2,-17 C -1,-18 -3,-12 -2,-4 Z" fill="#34d399" transform="rotate(72)" />
                  <path d="M 0,-4 C 4,-7 6,-14 2,-17 C -1,-18 -3,-12 -2,-4 Z" fill="#34d399" transform="rotate(144)" />
                  <path d="M 0,-4 C 4,-7 6,-14 2,-17 C -1,-18 -3,-12 -2,-4 Z" fill="#34d399" transform="rotate(216)" />
                  <path d="M 0,-4 C 4,-7 6,-14 2,-17 C -1,-18 -3,-12 -2,-4 Z" fill="#34d399" transform="rotate(288)" />
                  <circle cx="0" cy="0" r="4.5" fill="#0f172a" stroke="#a7f3d0" stroke-width="1.5" />
                  <circle cx="0" cy="0" r="1.8" fill="#ffffff" />
                </g>
              </g>
              <text x="84" y="34" class="t-title">Rekuperacja</text>
              <text id="v-ext-t" x="84" y="57" class="t-big" style="fill:#6ee7b7">— °C</text>
              <text id="v-ext-rh" x="84" y="75" class="t-sub">Wywiew • —</text>
              <line x1="20" y1="94" x2="224" y2="94" stroke="rgba(255,255,255,0.08)" />
              <text x="20" y="118" class="t-val" style="fill:#34d399">Nawiew</text>
              <text id="v-sup-flow" x="224" y="118" text-anchor="end" class="t-val">—</text>
              <text x="20" y="144" class="t-val" style="fill:#fde68a">Wywiew</text>
              <text id="v-ext-flow" x="224" y="144" text-anchor="end" class="t-val">—</text>
              <line x1="20" y1="162" x2="224" y2="162" stroke="rgba(255,255,255,0.08)" />
              <text id="v-dew" x="20" y="185" class="t-sub">Punkt rosy: —</text>
              <text id="v-filter" x="224" y="185" text-anchor="end" class="t-val" style="fill:#34d399">Filtry: OK</text>
              <text id="v-fan-lvl" x="20" y="204" class="t-sub">Bieg dzień: —</text>
            </g>

            <!-- BOTTOM NODE: CWU -->
            <g class="clickable" data-role="cwu" transform="translate(362, 362)">
              <rect class="card-bg" width="336" height="84" rx="24" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5" />
              <g transform="translate(14, -1)">
                <g clip-path="url(#cwuClip)">
                  <rect x="10" y="10" width="40" height="66" fill="url(#tankWater)" />
                  <path d="M0 24 Q11 20 22 24 T44 24 T66 24 T88 24 L88 38 L0 38 Z" fill="#ffffff" fill-opacity="0.14" class="wave-anim" />
                  <circle cx="24" cy="58" r="2.2" fill="#ffffff" fill-opacity="0.65" class="bubble" />
                  <circle cx="36" cy="52" r="1.8" fill="#ffffff" fill-opacity="0.55" class="bubble" style="animation-delay:0.9s" />
                </g>
                <rect x="10" y="10" width="40" height="66" rx="14" fill="none" stroke="#60a5fa" stroke-opacity="0.75" stroke-width="1.8" />
                <line x1="17" y1="18" x2="17" y2="66" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2.5" stroke-linecap="round" />
              </g>
              <text x="78" y="30" class="t-title">Zasobnik CWU</text>
              <text id="v-cwu" x="78" y="54" class="t-big" style="fill:#93c5fd">— °C</text>
              <text id="v-cwu-tgt" x="78" y="72" class="t-sub">Cel: —</text>
              <line x1="205" y1="16" x2="205" y2="68" stroke="rgba(255,255,255,0.1)" />
              <text x="220" y="33" class="t-sub">Status CWU</text>
              <text id="v-cwu-st" x="220" y="55" class="t-val" style="fill:#94a3b8">○ Czuwanie</text>
            </g>
          </svg>
        </div>

        <div class="lwz-daily">
          <div class="lwz-tile clickable" data-role="energy_in">
            <div class="lk">⚡ Prąd dziś (PC)</div>
            <div class="lv" id="d-cons" style="color:#fb923c">—</div>
            <div class="ls" id="d-cons-sub">CO — / CWU —</div>
          </div>
          <div class="lwz-tile clickable" data-role="energy_out">
            <div class="lk">🔥 Ciepło wyprod. dziś</div>
            <div class="lv" id="d-prod" style="color:#fde047">—</div>
            <div class="ls" id="d-prod-sub">CO — / CWU —</div>
          </div>
          <div class="lwz-tile clickable" data-role="recovery">
            <div class="lk">💨 Odzysk rekuperacji dziś</div>
            <div class="lv" id="d-rec" style="color:#34d399">—</div>
            <div class="ls" id="d-rec-sub">Wymiennik LWZ</div>
          </div>
          <div class="lwz-tile clickable" data-role="cop">
            <div class="lk">📊 COP dziś / Łącznie</div>
            <div class="lv" id="d-cop" style="color:#60a5fa">—</div>
            <div class="ls" id="d-life">Łącznie prąd: —</div>
          </div>
        </div>
      </ha-card>
    `;

    // Wire click events
    const ctrlBtn = this.shadowRoot.getElementById("btn-ctrl");
    if (ctrlBtn) {
      ctrlBtn.addEventListener("click", () => navigateTo(this._config.popup_hash));
    }
    this.shadowRoot.querySelectorAll(".clickable").forEach((g) => {
      g.addEventListener("click", () => {
        const role = g.dataset.role;
        const target = role ? this._roleEntities[role] : g.dataset.entity;
        if (target) openMoreInfo(this, target);
      });
    });
  }

  _setFlow(ids, active) {
    ids.forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("flow-off", !active);
    });
  }

  _updateValues() {
    if (!this._hass) return;
    const h = this._hass;
    const tel = resolveLwzTelemetry(h, this._config.entity_prefix, this._entities, this._lwzCache);
    const e = tel.ids;
    this._lastIds = e;
    const $ = (id) => this.shadowRoot.getElementById(id);

    this._roleEntities = {
      outdoor: e.outdoor_temperature,
      compressor: resolveEntityId(h, [e.compressor_frequency, e.compressor].filter(Boolean)),
      co: e.flow_temperature,
      vent: e.extract_air_temperature,
      cwu: e.water_temperature,
      energy_in: resolveEntityId(h, [e.consumed_heating_today, e.consumed_heating, e.consumed_heating_total].filter(Boolean)),
      energy_out: resolveEntityId(h, [e.produced_heating_today, e.produced_heating, e.produced_heating_total].filter(Boolean)),
      recovery: resolveEntityId(h, [e.produced_recovery_today, e.produced_recovery, e.produced_recovery_total].filter(Boolean)),
      cop: resolveEntityId(h, [e.efficiency_heating_24h, e.efficiency_heating_12m].filter(Boolean)),
    };

    const hz = tel.hz || 0;
    const comp = tel.compOn;
    const hk1 = tel.hk1Pump;
    const defrost = tel.defrost;
    const booster = tel.booster;
    const cwuActive = tel.cwuActive;
    const coActive = tel.coActive;
    const coolActive = tel.coolActive;
    const summerMode = tel.summerMode;

    const outT = numState(h, e.outdoor_temperature);
    const hotGas = numState(h, e.hot_gas_temperature);
    const highP = numState(h, e.high_pressure);
    const flowT = numState(h, e.flow_temperature);
    const retT = numState(h, e.return_temperature);
    const vol = numState(h, e.volume_stream, 0);
    const press = numState(h, e.heater_pressure);
    const dt = flowT !== null && retT !== null ? flowT - retT : null;
    const powerKw = vol > 0 && dt !== null && dt > 0 ? vol * dt * 0.0698 : 0;

    // Text updates
    $("v-out").textContent = fmt(outT, 1, " °C");
    $("v-hotgas").textContent =
      hotGas !== null ? `${fmt(hotGas, 1, "°C")}${highP !== null ? ` • ${fmt(highP, 1, " bar")}` : ""}` : "—";

    const maxHz = Number(this._config.max_compressor_hz) || 90;
    const dash = Math.min(252, Math.round((hz / maxHz) * 252));
    $("hz-ring").setAttribute("stroke-dasharray", `${dash} 252`);
    $("v-hz").textContent = comp
      ? (hz > 0 ? `SPRĘŻARKA ${Math.round(hz)} Hz` : `SPRĘŻARKA · ${tel.modeShort.toUpperCase()}`)
      : "SPRĘŻARKA • POSTÓJ";
    $("v-power").textContent = `Moc: ${fmt(powerKw, 1, " kW")} (${fmt(vol, 1, " l/m")})`;

    const compFan = $("comp-fan");
    compFan.classList.toggle("fan-stop", !comp);
    compFan.style.setProperty("--spin", `${Math.max(0.55, 2.2 - (hz / maxHz) * 1.55).toFixed(2)}s`);

    $("v-flow").textContent = fmt(flowT, 1, " °C");
    $("v-ret").textContent = `Powrót: ${fmt(retT, 1, "°C")}${dt !== null ? ` (ΔT ${dt.toFixed(1)}°C)` : ""}`;
    $("v-hk1").textContent = `${fmt(tel.roomHk1, 1, "°")} / ${fmt(tel.targetHk1, 1, "°C")}`;
    $("v-hk2").textContent = `${fmt(tel.roomHk2, 1, "°")} / ${fmt(tel.targetHk2, 1, "°C")}`;
    $("v-pump").textContent = `Pompa HK1: ${hk1 ? "ON" : "OFF"}`;
    $("v-pump").style.fill = hk1 ? "#fdba74" : "#64748b";
    $("v-press").textContent = `Ciśn.: ${fmt(press, 2, " bar")}`;
    $("v-vol").textContent = `Przepływ: ${fmt(vol, 1, " l/min")}`;

    // CWU
    $("v-cwu").textContent = fmt(numState(h, e.water_temperature), 1, " °C");
    $("v-cwu-tgt").textContent = `Cel: ${fmt(numState(h, e.water_target), 1, " °C")}`;
    $("v-cwu-st").textContent = cwuActive ? "● Grzanie CWU" : "○ Czuwanie";
    $("v-cwu-st").style.fill = cwuActive ? "#60a5fa" : "#94a3b8";

    // Recuperation
    const supFlow = numState(h, e.vent_flow_rate);
    const supSpd = numState(h, e.vent_fan_speed);
    const extFlow = numState(h, e.extract_flow_rate);
    const extSpd = numState(h, e.extract_fan_speed);
    const rawSupUnit = h.states[e.vent_fan_speed]?.attributes?.unit_of_measurement;
    const rawExtUnit = h.states[e.extract_fan_speed]?.attributes?.unit_of_measurement;
    const supUnit = rawSupUnit ? ` ${String(rawSupUnit).trim()}` : " Hz";
    const extUnit = rawExtUnit ? ` ${String(rawExtUnit).trim()}` : " Hz";
    const fanLvlDay = numState(h, e.fan_level_day);
    const fanLvlNight = numState(h, e.fan_level_night);
    const fanLvl = fanLvlDay ?? fanLvlNight;
    const ventBool = boolState(h, e.ventilation);
    const ventActive = ventBool || (supSpd !== null && supSpd > 0) || (supFlow !== null && supFlow > 0) || (fanLvl !== null && fanLvl > 0);

    const extT = numState(h, e.extract_air_temperature);
    const extRh = numState(h, e.extract_air_humidity);
    const extDew = numState(h, e.extract_air_dew_point) ?? calcDewPointC(extT, extRh);
    $("v-ext-t").textContent = fmt(extT, 1, " °C");
    $("v-ext-rh").textContent = `Wywiew • ${fmt(extRh, 0, "% RH")}`;
    $("v-sup-flow").textContent = `${fmt(supFlow, 0, " m³/h")}${supSpd !== null ? ` (${Math.round(supSpd)}${supUnit})` : ""}`;
    $("v-ext-flow").textContent = `${fmt(extFlow, 0, " m³/h")}${extSpd !== null ? ` (${Math.round(extSpd)}${extUnit})` : ""}`;
    $("v-dew").textContent = `Punkt rosy: ${fmt(extDew, 1, " °C")}`;
    $("v-fan-lvl").textContent = `Bieg dzień/noc: ${fanLvlDay !== null ? Math.round(fanLvlDay) : "—"} / ${fanLvlNight !== null ? Math.round(fanLvlNight) : "—"}`;

    const filterWarn = boolState(h, e.filter_vent) || boolState(h, e.filter_extract);
    $("v-filter").textContent = filterWarn ? "⚠ Wymień filtry!" : "Filtry: OK";
    $("v-filter").style.fill = filterWarn ? "#fbbf24" : "#34d399";

    const rekFan = $("rek-fan");
    rekFan.classList.toggle("fan-stop", !ventActive);
    const fanSpin = fanLvl >= 3 ? "0.9s" : fanLvl === 1 ? "2.8s" : "1.6s";
    rekFan.style.setProperty("--spin", fanSpin);
    const ventArc = fanLvl !== null ? Math.min(138, Math.round((fanLvl / 3) * 138)) : 92;
    $("vent-ring").setAttribute("stroke-dasharray", `${ventArc} 138`);

    // Ambient theme priority: booster -> defrost -> cwu -> co -> cool -> summer -> standby
    let theme = {
      glow: "rgba(52, 211, 153, 0.12)", border: "rgba(255, 255, 255, 0.14)", shadow: "rgba(0,0,0,0.4)",
      color: "#34d399", light: "#6ee7b7", label: tel.modeLabel,
    };
    if (booster) {
      theme = { glow: "rgba(239,68,68,0.22)", border: "rgba(239,68,68,0.65)", shadow: "rgba(239,68,68,0.26)", color: "#ef4444", light: "#fca5a5", label: tel.modeLabel };
    } else if (defrost) {
      theme = { glow: "rgba(34,211,238,0.20)", border: "rgba(34,211,238,0.60)", shadow: "rgba(34,211,238,0.25)", color: "#22d3ee", light: "#67e8f9", label: tel.modeLabel };
    } else if (cwuActive) {
      theme = { glow: "rgba(59,130,246,0.20)", border: "rgba(59,130,246,0.55)", shadow: "rgba(59,130,246,0.24)", color: "#3b82f6", light: "#93c5fd", label: tel.modeLabel };
    } else if (coActive) {
      theme = { glow: "rgba(251,146,60,0.18)", border: "rgba(251,146,60,0.48)", shadow: "rgba(251,146,60,0.2)", color: "#fb923c", light: "#fdba74", label: tel.modeLabel };
    } else if (coolActive) {
      theme = { glow: "rgba(56,189,248,0.20)", border: "rgba(56,189,248,0.55)", shadow: "rgba(56,189,248,0.24)", color: "#38bdf8", light: "#7dd3fc", label: tel.modeLabel };
    } else if (summerMode) {
      theme = { glow: "rgba(250,204,21,0.12)", border: "rgba(52,211,153,0.35)", shadow: "rgba(0,0,0,0.4)", color: "#34d399", light: "#fde047", label: tel.modeLabel };
    }

    const card = $("card");
    card.style.setProperty("--ambient-glow", theme.glow);
    card.style.setProperty("--stage-border", theme.border);
    card.style.setProperty("--stage-shadow", theme.shadow);
    $("center-aura").setAttribute("fill", theme.color);
    $("oled-bar").setAttribute("fill", theme.color);
    $("v-hz").style.fill = theme.light;
    $("hz-ring").setAttribute("stroke", theme.color);
    $("booster-ring").classList.toggle("hidden", !booster);
    $("floor-coil").setAttribute("stroke", hk1 || coActive ? "#f97316" : coolActive ? "#38bdf8" : "#475569");
    $("floor-heat").style.display = coActive ? "block" : "none";

    // Aurora flows
    this._setFlow(["out-bed", "out-r1", "out-c1"], comp);
    this._setFlow(["co-bed", "co-r1", "co-r2", "co-c1", "ret-bed", "ret-r1", "ret-c1"], (hk1 && comp) || coActive);
    this._setFlow(["cwu-bed", "cwu-r1", "cwu-c1"], cwuActive);
    this._setFlow(["rek1-bed", "rek1-r1", "rek1-c1", "rek2-bed", "rek2-r1"], ventActive);

    // Daily energy & COP strip
    if ($("d-cons")) {
      $("d-cons").textContent = tel.consumedToday !== null ? `${tel.consumedToday.toFixed(1)} kWh` : "— kWh";
      $("d-cons-sub").textContent =
        tel.coToday !== null || tel.cwuToday !== null
          ? `CO ${(tel.coToday ?? 0).toFixed(1)} · CWU ${(tel.cwuToday ?? 0).toFixed(1)} kWh`
          : "Brak licznika dobowego";
    }
    if ($("d-prod")) {
      $("d-prod").textContent = tel.prodToday !== null ? `${tel.prodToday.toFixed(1)} kWh` : "— kWh";
      $("d-prod-sub").textContent =
        tel.prodCoToday !== null || tel.prodCwuToday !== null
          ? `CO ${(tel.prodCoToday ?? 0).toFixed(1)} · CWU ${(tel.prodCwuToday ?? 0).toFixed(1)} kWh`
          : "Brak licznika dobowego";
    }
    if ($("d-rec")) {
      $("d-rec").textContent = tel.prodRecToday !== null ? `${tel.prodRecToday.toFixed(1)} kWh` : "— kWh";
      const cop24h = numState(h, e.efficiency_heating_24h);
      $("d-rec-sub").textContent = cop24h !== null ? `ISG COP CO 24h: ${cop24h.toFixed(2)}` : "Odzysk rekuperacji";
    }
    if ($("d-cop")) {
      const cop24h = numState(h, e.efficiency_heating_24h);
      const copShow = tel.copToday !== null ? tel.copToday : cop24h;
      $("d-cop").textContent = copShow !== null ? copShow.toFixed(2) : "—";
      $("d-life").textContent =
        tel.consumedLifetime !== null
          ? `Łącznie prąd: ${Math.round(tel.consumedLifetime).toLocaleString("pl-PL")} kWh`
          : "Łącznie prąd: —";
    }

    // Header badges
    if ($("status-pill")) {
      $("status-pill").textContent = theme.label;
      $("status-pill").style.color = theme.light;
      $("status-pill").style.borderColor = theme.border;
      $("booster-pill").classList.toggle("hidden", !booster);
      $("sg-pill").classList.toggle("hidden", !boolState(h, e.sg_ready_active));
      $("error-pill").classList.toggle("hidden", !boolState(h, e.error_status));
      $("op-mode-sub").textContent = `Tryb: ${strState(h, e.operation_mode)} · SG Ready: ${strState(h, e.sg_ready_state)}`;
    }
  }
}

/* Visual Editor for aurora-lwz-hub-card */
class AuroraLwzHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Tytuł karty
          <input id="title" type="text" value="${this._config.title || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Prefiks encji Stiebel Eltron
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Ścieżka / hash przycisku Sterowanie (np. #pompa-sterowanie)
          <input id="popup_hash" type="text" value="${this._config.popup_hash || "#pompa-sterowanie"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Maks. częstotliwość sprężarki (Hz)
          <input id="max_compressor_hz" type="number" value="${this._config.max_compressor_hz || 90}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
      </div>
    `;
    ["title", "entity_prefix", "popup_hash", "max_compressor_hz"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        const val = key === "max_compressor_hz" ? Number(ev.target.value) : ev.target.value;
        this._config = { ...this._config, [key]: val };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 3. CARD 2: custom:aurora-lwz-analytics-card
 * Multi-Period COP/SCOP (24h / 7d / 30d / 12m) & Outdoor-Temperature Bins
 * Queries native HA Recorder Long-Term Statistics (no InfluxDB needed!)
 * ============================================================================ */
class AuroraLwzAnalyticsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._period = "week";
    this._selectedBin = 3;
    this._lastFetch = 0;
    this._statsCache = {};
    this._lwzCache = {};
    this._tempBins = null;
    this._rendered = false;
  }

  static getConfigElement() {
    return document.createElement("aurora-lwz-analytics-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Centrum Statystyk i Sprawności LWZ",
      entity_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      default_period: "week",
    };
  }

  setConfig(config) {
    this._config = {
      title: "Centrum Statystyk i Sprawności LWZ",
      entity_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      default_period: "week",
      ...config,
    };
    this._period = this._config.default_period || "week";
    this._entities = {
      ...defaultLwzEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._lwzCache = {};
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._refreshAll(true);
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateLiveKpis();
    const tel = resolveLwzTelemetry(hass, this._config.entity_prefix, this._entities, this._lwzCache);
    fetchLwzRecorderToday(hass, tel.ids, this._lwzCache, () => {
      if (this._period === "day") this._refreshPeriod(false);
    });
    if (first || Date.now() - this._lastFetch > 300000) {
      this._refreshAll(false);
    }
  }

  getCardSize() {
    return 8;
  }

  _renderSkeleton() {
    this._rendered = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        ha-card {
          background: linear-gradient(165deg, #080d18 0%, #0d1526 100%) !important;
          border: 1px solid rgba(255,255,255,0.09) !important;
          border-radius: 26px !important;
          box-shadow: 0 20px 55px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.09) !important;
          padding: 18px;
          color: #f8fafc;
        }
        .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
        .title { font-size: 16px; font-weight: 700; margin: 0; color: #fff; }
        .sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 14px; background: rgba(15,23,42,0.9); border: 1px solid rgba(255,255,255,0.1); }
        .tab {
          cursor: pointer; border: 1px solid transparent; background: transparent; color: #cbd5e1;
          font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 10px; transition: all 0.2s;
        }
        .tab.active { background: rgba(16,185,129,0.22); border-color: rgba(52,211,153,0.45); color: #6ee7b7; }
        .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-bottom: 16px; }
        .tile {
          background: linear-gradient(155deg, rgba(255,255,255,0.05), rgba(15,23,42,0.7));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 12px;
        }
        .k-lbl { font-size: 12px; color: #94a3b8; }
        .k-val { font-size: 20px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
        .k-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
        .charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; }
        .chart-box {
          background: linear-gradient(155deg, rgba(255,255,255,0.04), rgba(15,23,42,0.68));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 14px;
        }
        .c-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px; }
        .c-title { font-size: 13px; font-weight: 700; color: #fff; margin: 0; }
        .c-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
        .svg-scroll { width: 100%; overflow-x: auto; }
        svg { width: 100%; min-width: 340px; height: auto; display: block; }
        .detail-bar {
          margin-top: 10px; padding: 8px 12px; border-radius: 12px;
          background: rgba(15,23,42,0.85); border: 1px solid rgba(255,255,255,0.09);
          display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-size: 12px;
        }
        .note { font-size: 11px; color: #94a3b8; margin-top: 12px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
      </style>

      <ha-card>
        <div class="head">
          <div>
            <h2 class="title">${this._config.title}</h2>
            <div class="sub">Statystyki wielookresowe i rozkład COP wg temperatur zewnętrznych (Recorder HA)</div>
          </div>
          <div class="tabs">
            <button class="tab" data-p="day">Dzień (24h)</button>
            <button class="tab" data-p="week">Tydzień (7d)</button>
            <button class="tab" data-p="month">Miesiąc (30d)</button>
            <button class="tab" data-p="year">Rok (12m)</button>
          </div>
        </div>

        <div class="kpis">
          <div class="tile"><div class="k-lbl">COP CO</div><div class="k-val" id="k-cop-co" style="color:#34d399">—</div><div class="k-sub" id="k-cop-co-s">Wybrany okres</div></div>
          <div class="tile"><div class="k-lbl">COP CWU</div><div class="k-val" id="k-cop-cwu" style="color:#60a5fa">—</div><div class="k-sub">Ciepła woda</div></div>
          <div class="tile"><div class="k-lbl">SCOP Łączny</div><div class="k-val" id="k-scop" style="color:#fff">—</div><div class="k-sub" id="k-scop-s">1–12m / 13–24m</div></div>
          <div class="tile"><div class="k-lbl">Ciepło wyprod.</div><div class="k-val" id="k-prod" style="color:#fdba74">—</div><div class="k-sub" id="k-rec">Odzysk: —</div></div>
          <div class="tile"><div class="k-lbl">Prąd pobrany</div><div class="k-val" id="k-cons" style="color:#7dd3fc">—</div><div class="k-sub" id="k-boost">Grzałka: —</div></div>
          <div class="tile"><div class="k-lbl">Śr. cykl sprężarki</div><div class="k-val" id="k-cycle" style="color:#fde68a">—</div><div class="k-sub" id="k-starts">Starty: —</div></div>
        </div>

        <div class="charts">
          <div class="chart-box">
            <div class="c-head">
              <div>
                <h3 class="c-title" id="c1-title">Energia i COP</h3>
                <div class="c-sub">Słupki: ciepło CO (pomar.) + CWU (nieb.) • Linia: COP (ziel.)</div>
              </div>
            </div>
            <div class="svg-scroll"><svg id="svg-period" viewBox="0 0 520 215"></svg></div>
          </div>

          <div class="chart-box">
            <div class="c-head">
              <div>
                <h3 class="c-title">Sprawność COP wg temperatury zewnętrznej</h3>
                <div class="c-sub">Korelacja z ostatnich 30 dni (kliknij przedział temperatury)</div>
              </div>
            </div>
            <div class="svg-scroll"><svg id="svg-temp" viewBox="0 0 520 185"></svg></div>
            <div class="detail-bar" id="temp-detail">Ładowanie statystyk temperatur z Recordera HA...</div>
          </div>
        </div>

        <div class="note">
          <span id="status-note">Synchronizacja z bazą statystyk Home Assistant...</span>
          <span id="hist-windows">Okna ISG: 1–12m CO — · 13–24m CO —</span>
        </div>
      </ha-card>
    `;

    this.shadowRoot.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._period = btn.dataset.p;
        this._updateTabs();
        this._refreshPeriod();
      });
    });
    this._updateTabs();
  }

  _updateTabs() {
    this.shadowRoot.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.p === this._period);
    });
  }

  _updateLiveKpis() {
    if (!this._hass) return;
    const h = this._hass;
    this._lwzCache = this._lwzCache || {};
    const tel = resolveLwzTelemetry(h, this._config.entity_prefix, this._entities, this._lwzCache);
    const e = tel.ids;
    const $ = (id) => this.shadowRoot.getElementById(id);

    // Cycle time from lifetime counters
    const hCo = numState(h, e.compressor_hours_co, 0);
    const hCwu = numState(h, e.compressor_hours_cwu, 0);
    const starts = numState(h, e.compressor_starts, 0);
    const avgMin = starts > 0 ? Math.round(((hCo + hCwu) / starts) * 60) : null;
    $("k-cycle").textContent = avgMin !== null ? `${avgMin} min` : "—";
    $("k-starts").textContent = starts > 0 ? `Starty: ${Math.round(starts)}` : "Brak licznika";

    // Built-in ISG efficiency windows
    const eff12 = numState(h, e.efficiency_heating_12m);
    const eff24 = numState(h, e.efficiency_heating_24m);
    const effDhw12 = numState(h, e.efficiency_dhw_12m);
    $("hist-windows").textContent =
      `Okna ISG: CO 1–12m: ${fmt(eff12, 2)} · CO 13–24m: ${fmt(eff24, 2)} · CWU 1–12m: ${fmt(effDhw12, 2)}`;
  }

  async _refreshAll(force) {
    this._lastFetch = Date.now();
    await Promise.all([this._refreshPeriod(force), this._refreshTempBins(force)]);
  }

  _statScale(entityId) {
    const u = String(this._hass?.states?.[entityId]?.attributes?.unit_of_measurement || "").trim();
    return u === "Wh" ? 0.001 : u === "MWh" ? 1000 : 1;
  }

  async _fetchStats(statisticIds, startDate, endDate, period) {
    if (!this._hass || !this._hass.callWS) return {};
    const uniqIds = [...new Set((statisticIds || []).filter(Boolean))];
    if (!uniqIds.length) return {};
    try {
      return await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: startDate.toISOString(),
        end_time: endDate.toISOString(),
        statistic_ids: uniqIds,
        period,
        types: ["change", "sum", "mean", "state"],
      });
    } catch (err) {
      console.warn("aurora-lwz-analytics-card: statistics fetch error", err);
      return {};
    }
  }

  _deltas(series, unitScale = 1) {
    if (!Array.isArray(series) || series.length === 0) return [];
    const out = [];
    for (let i = 0; i < series.length; i++) {
      const cur = series[i];
      const startMs = typeof cur.start === "number" ? cur.start : new Date(cur.start).getTime();
      if (!Number.isFinite(startMs)) continue;
      let d = null;
      if (typeof cur.change === "number" && Number.isFinite(cur.change)) d = cur.change;
      else if (i > 0 && typeof cur.sum === "number" && typeof series[i - 1].sum === "number") d = cur.sum - series[i - 1].sum;
      else if (i > 0 && typeof cur.state === "number" && typeof series[i - 1].state === "number") d = cur.state - series[i - 1].state;
      if (d !== null && Number.isFinite(d)) {
        out.push({ start: cur.start, startMs, val: Math.max(0, d * unitScale) });
      }
    }
    return out;
  }

  _chooseChannelSeries(data, dayTotalId, totalId, preferIntraday = false) {
    const sDay = dayTotalId ? this._deltas(data[dayTotalId], this._statScale(dayTotalId)) : [];
    const sTot = totalId ? this._deltas(data[totalId], this._statScale(totalId)) : [];
    const sumArr = (arr) => arr.reduce((a, b) => a + b.val, 0);
    if (!sDay.length) return sTot;
    if (!sTot.length) return sDay;
    const totDay = sumArr(sDay);
    const totTot = sumArr(sTot);
    if (preferIntraday && (totDay > 0.01 || totTot <= 0.01)) {
      return sDay;
    }
    const nzDay = sDay.filter((x) => x.val > 0.001).length;
    const nzTot = sTot.filter((x) => x.val > 0.001).length;
    if (nzTot > nzDay && totTot > totDay * 1.05) return sTot;
    return totDay >= totTot ? sDay : sTot;
  }

  async _refreshPeriod(force) {
    if (!this._hass) return;
    this._lwzCache = this._lwzCache || {};
    const tel = resolveLwzTelemetry(this._hass, this._config.entity_prefix, this._entities, this._lwzCache);
    const e = tel.ids;
    const now = new Date();
    const cfg = {
      day:   { ms: 24 * 3600e3,       wsPeriod: "hour",  title: "Energia i COP — Ostatnie 24h (godzinowo)" },
      week:  { ms: 7 * 24 * 3600e3,   wsPeriod: "day",   title: "Energia i COP — Ostatnie 7 dni" },
      month: { ms: 30 * 24 * 3600e3,  wsPeriod: "day",   title: "Energia i COP — Ostatnie 30 dni" },
      year:  { ms: 365 * 24 * 3600e3, wsPeriod: "month", title: "Energia i COP — Ostatnie 12 miesięcy" },
    }[this._period];

    this.shadowRoot.getElementById("c1-title").textContent = cfg.title;
    const start = new Date(now.getTime() - cfg.ms);
    const ids = [
      e.produced_heating,
      e.produced_heating_total,
      e.consumed_heating,
      e.consumed_heating_total,
      e.produced_water,
      e.produced_water_total,
      e.consumed_water,
      e.consumed_water_total,
      e.produced_recovery,
      e.produced_recovery_total,
      e.booster_heating_total,
      e.booster_water_total,
    ];

    const data = await this._fetchStats(ids, start, now, cfg.wsPeriod);
    const isDay = this._period === "day";
    const pCo = this._chooseChannelSeries(data, e.produced_heating, e.produced_heating_total, isDay);
    const cCo = this._chooseChannelSeries(data, e.consumed_heating, e.consumed_heating_total, isDay);
    const pCwu = this._chooseChannelSeries(data, e.produced_water, e.produced_water_total, isDay);
    const cCwu = this._chooseChannelSeries(data, e.consumed_water, e.consumed_water_total, isDay);
    const pRec = this._chooseChannelSeries(data, e.produced_recovery, e.produced_recovery_total, isDay);
    const pBstH = this._deltas(data[e.booster_heating_total], this._statScale(e.booster_heating_total));
    const pBstW = this._deltas(data[e.booster_water_total], this._statScale(e.booster_water_total));

    const sum = (arr) => arr.reduce((a, b) => a + b.val, 0);
    const totPCo = sum(pCo), totCCo = sum(cCo);
    const totPCwu = sum(pCwu), totCCwu = sum(cCwu);
    const totRecRaw = sum(pRec);
    const totBst = sum(pBstH) + sum(pBstW);
    const totProdRaw = totPCo + totPCwu;
    const totConsRaw = totCCo + totCCwu;

    const totProd = totProdRaw > 0.05 ? totProdRaw : (isDay && tel.prodToday !== null ? tel.prodToday : totProdRaw);
    const totCons = totConsRaw > 0.05 ? totConsRaw : (isDay && tel.consumedToday !== null ? tel.consumedToday : totConsRaw);
    const totRec = totRecRaw > 0.05 ? totRecRaw : (isDay && tel.prodRecToday !== null ? tel.prodRecToday : totRecRaw);

    const $ = (id) => this.shadowRoot.getElementById(id);
    const copCo = totCCo > 0.1
      ? totPCo / totCCo
      : (isDay && tel.prodCoToday !== null && tel.coToday !== null && tel.coToday > 0.1
          ? tel.prodCoToday / tel.coToday
          : numState(this._hass, e.efficiency_heating_24h));
    const copCwu = totCCwu > 0.1
      ? totPCwu / totCCwu
      : (isDay && tel.prodCwuToday !== null && tel.cwuToday !== null && tel.cwuToday > 0.1
          ? tel.prodCwuToday / tel.cwuToday
          : numState(this._hass, e.efficiency_dhw_24h));
    const scop = totCons > 0.1 ? totProd / totCons : null;

    $("k-cop-co").textContent = fmt(copCo, 2);
    $("k-cop-cwu").textContent = fmt(copCwu, 2);
    $("k-scop").textContent = fmt(scop, 2);
    $("k-prod").textContent = totProd > 0 ? `${fmt(totProd, totProd > 100 ? 0 : 1, " kWh")}` : "—";
    $("k-rec").textContent = `Odzysk: +${fmt(totRec, totRec > 100 ? 0 : 1, " kWh")}`;
    $("k-cons").textContent = totCons > 0 ? `${fmt(totCons, totCons > 100 ? 0 : 1, " kWh")}` : "—";
    $("k-boost").textContent = `Grzałka: ${totProd > 0 ? fmt((totBst / totProd) * 100, 1, "%") : "0%"}`;

    // Build chart bars
    const mapByStart = new Map();
    const addTo = (arr, field) => arr.forEach((pt) => {
      if (!mapByStart.has(pt.startMs)) mapByStart.set(pt.startMs, { start: pt.startMs, co: 0, cwu: 0, cCo: 0, cCwu: 0 });
      mapByStart.get(pt.startMs)[field] += pt.val;
    });
    addTo(pCo, "co"); addTo(pCwu, "cwu"); addTo(cCo, "cCo"); addTo(cCwu, "cCwu");

    const rows = Array.from(mapByStart.values()).sort((a, b) => a.start - b.start).slice(-14);
    this._drawPeriodSvg(rows, cfg.wsPeriod);
    $("status-note").textContent =
      rows.length > 0
        ? `Załadowano ${rows.length} punktów ze statystyk długoterminowych Home Assistant.`
        : (isDay && (tel.prodToday !== null || tel.consumedToday !== null)
            ? "Oczekiwanie na godzinowe statystyki Recordera (KPI pokazują bieżące liczniki dobowe)."
            : "Brak wystarczającej historii w Recorderze dla wybranego okresu (dane pojawią się po zebraniu statystyk).");
  }

  _drawPeriodSvg(rows, wsPeriod) {
    const svg = this.shadowRoot.getElementById("svg-period");
    if (!rows.length) {
      svg.innerHTML = `<text x="260" y="110" text-anchor="middle" font-size="12" fill="#94a3b8">Oczekiwanie na statystyki długoterminowe z Home Assistant...</text>`;
      return;
    }
    const W = 520, H = 215, padL = 32, padR = 32, padT = 20, padB = 28;
    const cW = W - padL - padR, cH = H - padT - padB;
    const maxKwh = Math.max(...rows.map((r) => r.co + r.cwu), 1) * 1.15;
    const maxCop = 5.5;
    const step = cW / rows.length;
    const barW = Math.min(26, step * 0.56);

    let out = "";
    for (let g = 0; g <= 4; g++) {
      const y = padT + (cH / 4) * g;
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="${W - padR + 5}" y="${y + 4}" font-size="10" fill="#34d399" opacity="0.75">${(maxCop - (maxCop / 4) * g).toFixed(1)}</text>`;
    }

    const copPts = [];
    rows.forEach((r, i) => {
      const cx = padL + step * i + step / 2;
      const hCo = (r.co / maxKwh) * cH;
      const hCwu = (r.cwu / maxKwh) * cH;
      const yCo = padT + cH - hCo;
      const yCwu = yCo - hCwu;
      if (hCo > 0) out += `<rect x="${cx - barW / 2}" y="${yCo}" width="${barW}" height="${hCo}" rx="3" fill="#f97316" fill-opacity="0.8"/>`;
      if (hCwu > 0) out += `<rect x="${cx - barW / 2}" y="${yCwu}" width="${barW}" height="${hCwu}" rx="3" fill="#3b82f6" fill-opacity="0.85"/>`;

      const dt = new Date(r.start);
      const lbl =
        wsPeriod === "hour"
          ? `${String(dt.getHours()).padStart(2, "0")}:00`
          : wsPeriod === "month"
          ? dt.toLocaleDateString("pl-PL", { month: "short" })
          : `${dt.getDate()}.${dt.getMonth() + 1}`;
      out += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#94a3b8">${lbl}</text>`;

      const totC = r.cCo + r.cCwu;
      if (totC > 0.05) {
        const cop = Math.min(maxCop, (r.co + r.cwu) / totC);
        copPts.push({ x: cx, y: padT + cH - (cop / maxCop) * cH, val: cop });
      }
    });

    if (copPts.length > 1) {
      const d = copPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    copPts.forEach((p) => {
      out += `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#064e3b" stroke="#34d399" stroke-width="2"/>`;
    });
    svg.innerHTML = out;
  }

  async _refreshTempBins() {
    if (!this._hass) return;
    const tel = resolveLwzTelemetry(this._hass, this._config.entity_prefix, this._entities);
    const e = tel.ids;
    const now = new Date();
    const start = new Date(now.getTime() - 30 * 24 * 3600e3);
    const data = await this._fetchStats(
      [
        e.outdoor_temperature,
        e.produced_heating,
        e.produced_heating_total,
        e.consumed_heating,
        e.consumed_heating_total,
        e.compressor_frequency,
      ],
      start,
      now,
      "hour"
    );

    const bins = [
      { range: "-15..-10°C", min: -50, max: -10, p: 0, c: 0, hzSum: 0, hours: 0 },
      { range: "-10..-5°C",  min: -10, max: -5,  p: 0, c: 0, hzSum: 0, hours: 0 },
      { range: "-5..0°C",    min: -5,  max: 0,   p: 0, c: 0, hzSum: 0, hours: 0 },
      { range: "0..+5°C",    min: 0,   max: 5,   p: 0, c: 0, hzSum: 0, hours: 0 },
      { range: "+5..+10°C",  min: 5,   max: 10,  p: 0, c: 0, hzSum: 0, hours: 0 },
      { range: "+10..+15°C", min: 10,  max: 40,  p: 0, c: 0, hzSum: 0, hours: 0 },
    ];

    const toMs = (s) => (typeof s === "number" ? s : new Date(s).getTime());
    const tMap = new Map((data[e.outdoor_temperature] || []).map((x) => [toMs(x.start), x.mean]));
    const hzMap = new Map((data[e.compressor_frequency] || []).map((x) => [toMs(x.start), x.mean]));
    const pSeries = this._chooseChannelSeries(data, e.produced_heating, e.produced_heating_total, true);
    const cSeries = this._chooseChannelSeries(data, e.consumed_heating, e.consumed_heating_total, true);
    const pMap = new Map(pSeries.map((x) => [x.startMs, x.val]));
    const cMap = new Map(cSeries.map((x) => [x.startMs, x.val]));

    tMap.forEach((temp, ts) => {
      if (typeof temp !== "number") return;
      const b = bins.find((x) => temp >= x.min && temp < x.max);
      if (!b) return;
      b.p += pMap.get(ts) || 0;
      b.c += cMap.get(ts) || 0;
      b.hzSum += hzMap.get(ts) || 0;
      b.hours += 1;
    });

    this._tempBins = bins.map((b) => ({
      range: b.range,
      cop: b.c > 0.1 ? Math.min(6, b.p / b.c) : null,
      hz: b.hours > 0 ? Math.round(b.hzSum / b.hours) : 0,
      hours: b.hours,
      kwh: b.p,
    }));
    this._drawTempSvg();
  }

  _drawTempSvg() {
    const svg = this.shadowRoot.getElementById("svg-temp");
    const bins = this._tempBins || [];
    const W = 520, H = 185, padL = 28, padR = 14, padT = 20, padB = 28;
    const cW = W - padL - padR, cH = H - padT - padB;
    const step = cW / bins.length;
    const maxCop = 6.0;

    let out = "";
    for (let g = 0; g <= 3; g++) {
      const y = padT + (cH / 3) * g;
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="4" y="${y + 4}" font-size="10" fill="#64748b">${6 - g * 2}</text>`;
    }

    const pts = [];
    bins.forEach((b, i) => {
      const cx = padL + step * i + step / 2;
      const sel = i === this._selectedBin;
      out += `<rect data-bin="${i}" x="${padL + step * i + 4}" y="${padT}" width="${step - 8}" height="${cH}" rx="10" fill="${sel ? "rgba(56,189,248,0.13)" : "transparent"}" stroke="${sel ? "rgba(56,189,248,0.45)" : "transparent"}" style="cursor:pointer" class="bin-hit"/>`;
      out += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="10" fill="${sel ? "#7dd3fc" : "#94a3b8"}" pointer-events="none">${b.range}</text>`;
      if (b.cop !== null) {
        pts.push({ x: cx, y: padT + cH - (b.cop / maxCop) * cH, val: b.cop, i });
      }
    });

    if (pts.length > 1) {
      const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
    }
    pts.forEach((p) => {
      out += `<circle cx="${p.x}" cy="${p.y}" r="${p.i === this._selectedBin ? 5 : 3.8}" fill="#064e3b" stroke="#34d399" stroke-width="2" pointer-events="none"/>`;
      out += `<text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="#6ee7b7" pointer-events="none">${p.val.toFixed(2)}</text>`;
    });

    if (!pts.length) {
      out += `<text x="260" y="95" text-anchor="middle" font-size="12" fill="#94a3b8">Zbieranie korelacji COP vs temperatura zewnętrzna...</text>`;
    }

    svg.innerHTML = out;
    svg.querySelectorAll(".bin-hit").forEach((r) => {
      r.addEventListener("click", () => {
        this._selectedBin = Number(r.dataset.bin);
        this._drawTempSvg();
      });
    });

    const b = bins[this._selectedBin];
    if (b) {
      this.shadowRoot.getElementById("temp-detail").innerHTML = `
        <span>Przedział <strong style="color:#7dd3fc">${b.range}</strong></span>
        <span>COP CO: <strong style="color:#34d399">${fmt(b.cop, 2)}</strong></span>
        <span>Śr. sprężarka: <strong style="color:#fdba74">${b.hz} Hz</strong></span>
        <span>Godziny w przedziale: <strong>${b.hours} h</strong></span>
        <span>Ciepło: <strong style="color:#fb923c">${fmt(b.kwh, 1, " kWh")}</strong></span>
      `;
    }
  }
}

/* Visual Editor for aurora-lwz-analytics-card */
class AuroraLwzAnalyticsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Tytuł karty
          <input id="title" type="text" value="${this._config.title || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Prefiks encji Stiebel Eltron
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Domyślny okres
          <select id="default_period" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);">
            <option value="day" ${this._config.default_period === "day" ? "selected" : ""}>Dzień (24h)</option>
            <option value="week" ${this._config.default_period === "week" ? "selected" : ""}>Tydzień (7d)</option>
            <option value="month" ${this._config.default_period === "month" ? "selected" : ""}>Miesiąc (30d)</option>
            <option value="year" ${this._config.default_period === "year" ? "selected" : ""}>Rok (12m)</option>
          </select>
        </label>
      </div>
    `;
    ["title", "entity_prefix", "default_period"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 4. CARD 3: custom:aurora-weather-hub-card
 * Sencor SWS 12500 Weather Station Hub + 9 Animated 2.5D/Glass Weather Scenes
 * ============================================================================ */
function defaultWeatherEntities(prefix = "weather_station_sws_12500_") {
  const p = prefix || "";
  return {
    outside_temperature: `sensor.${p}outside_temperature`,
    apparent_temperature: `sensor.${p}apparent_temperature`,
    wind_chill: `sensor.${p}wind_chill`,
    dew_point: `sensor.${p}dew_point`,
    outside_humidity: `sensor.${p}outside_humidity`,
    wind_speed: `sensor.${p}wind_speed`,
    wind_gust: `sensor.${p}wind_gust`,
    wind_direction: `sensor.${p}wind_direction`,
    bearing: `sensor.${p}bearing`,
    barometric_pressure: `sensor.${p}barometric_pressure`,
    uv_index: `sensor.${p}uv_index`,
    solar_irradiance: `sensor.${p}solar_irradiance`,
    rain: `sensor.${p}rain`,
    hourly_precipitation: `sensor.${p}hourly_precipitation`,
    daily_precipitation: `sensor.${p}daily_precipitation`,
    weekly_precipitation: `sensor.${p}weekly_precipitation`,
    monthly_precipitation: `sensor.${p}monthly_precipitation`,
    yearly_precipitation: `sensor.${p}yearly_precipitation`,
    indoor_temperature: `sensor.${p}indoor_temperature`,
    indoor_humidity: `sensor.${p}indoor_humidity`,
    console_battery: `sensor.${p}console_battery_level`,
    outside_battery: `sensor.${p}outside_battery_level`,
  };
}

const WEATHER_SCENE_SVGS = {
  sunny: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <circle cx="60" cy="60" r="36" fill="#f59e0b" fill-opacity="0.24" filter="url(#wg)" class="s-breath"/>
    <g transform="translate(60,60)">
      <g class="rot-slow" stroke="#fde047" stroke-width="3" stroke-linecap="round" filter="url(#wg)">
        <line x1="0" y1="-38" x2="0" y2="-29"/><line x1="0" y1="29" x2="0" y2="38"/>
        <line x1="-38" y1="0" x2="-29" y2="0"/><line x1="29" y1="0" x2="38" y2="0"/>
        <line x1="-27" y1="-27" x2="-20" y2="-20"/><line x1="20" y1="20" x2="27" y2="27"/>
        <line x1="27" y1="-27" x2="20" y2="-20"/><line x1="-20" y1="20" x2="-27" y2="27"/>
      </g>
      <circle cx="0" cy="0" r="22" fill="url(#sunCore)" filter="url(#wg)"/>
    </g></svg>`,
  partly: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g transform="translate(74,44)">
      <circle cx="0" cy="0" r="24" fill="#f59e0b" fill-opacity="0.22" filter="url(#wg)" class="s-breath"/>
      <circle cx="0" cy="0" r="15" fill="url(#sunCore)"/>
    </g>
    <g class="c-float"><path d="M26 84 H82 A15 15 0 0 0 84 55 A21 21 0 0 0 41 49 A16 16 0 0 0 26 84 Z" fill="url(#cloudLight)" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/></g></svg>`,
  cloudy: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g class="c-float-r" opacity="0.65"><path d="M44 62 H88 A12 12 0 0 0 90 39 A17 17 0 0 0 58 34 A12 12 0 0 0 44 62 Z" fill="url(#cloudDark)"/></g>
    <g class="c-float"><path d="M24 86 H86 A16 16 0 0 0 88 53 A23 23 0 0 0 42 46 A17 17 0 0 0 24 86 Z" fill="url(#cloudLight)" stroke="rgba(255,255,255,0.35)" stroke-width="1.3"/></g></svg>`,
  rain: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" filter="url(#wg)">
      <line x1="38" y1="76" x2="34" y2="87" class="r-drop"/>
      <line x1="54" y1="76" x2="50" y2="87" class="r-drop" style="animation-delay:0.25s"/>
      <line x1="70" y1="76" x2="66" y2="87" class="r-drop" style="animation-delay:0.5s"/>
      <line x1="84" y1="76" x2="80" y2="87" class="r-drop" style="animation-delay:0.75s"/>
    </g>
    <g class="c-float"><path d="M24 74 H86 A16 16 0 0 0 88 43 A22 22 0 0 0 43 37 A17 17 0 0 0 24 74 Z" fill="url(#cloudDark)" stroke="rgba(125,211,252,0.35)" stroke-width="1.3"/></g></svg>`,
  storm: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <ellipse cx="60" cy="70" rx="30" ry="12" fill="#fde047" class="bolt-glow" filter="url(#wg)"/>
    <g stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round">
      <line x1="36" y1="74" x2="31" y2="88" class="r-drop"/>
      <line x1="82" y1="74" x2="77" y2="88" class="r-drop" style="animation-delay:0.35s"/>
    </g>
    <polygon points="62,64 50,86 60,86 53,108 74,80 63,80 71,64" fill="#fde047" class="bolt"/>
    <g class="c-float"><path d="M22 72 H88 A16 16 0 0 0 90 41 A22 22 0 0 0 42 35 A17 17 0 0 0 22 72 Z" fill="url(#cloudDark)" stroke="rgba(165,180,252,0.45)" stroke-width="1.3"/></g></svg>`,
  snow: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g fill="#e0f2fe" filter="url(#wg)">
      <circle cx="40" cy="80" r="3.2" class="s-flake"/>
      <circle cx="58" cy="76" r="3.6" class="s-flake" style="animation-delay:0.6s"/>
      <circle cx="76" cy="82" r="3" class="s-flake" style="animation-delay:1.2s"/>
      <circle cx="66" cy="86" r="2.8" class="s-flake" style="animation-delay:1.7s"/>
    </g>
    <g class="c-float"><path d="M24 74 H86 A16 16 0 0 0 88 43 A22 22 0 0 0 43 37 A17 17 0 0 0 24 74 Z" fill="url(#cloudLight)" stroke="rgba(186,230,253,0.65)" stroke-width="1.4"/></g></svg>`,
  fog: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g class="c-float" opacity="0.82"><path d="M28 62 H84 A13 13 0 0 0 86 37 A19 19 0 0 0 46 32 A14 14 0 0 0 28 62 Z" fill="url(#cloudLight)"/></g>
    <g stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" filter="url(#wg)">
      <line x1="22" y1="74" x2="94" y2="74" class="fog-bar"/>
      <line x1="30" y1="86" x2="100" y2="86" class="fog-bar" style="animation-delay:0.8s"/>
      <line x1="20" y1="98" x2="84" y2="98" class="fog-bar" style="animation-delay:1.6s"/>
    </g></svg>`,
  wind: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <g fill="none" stroke="#2dd4bf" stroke-linecap="round" filter="url(#wg)">
      <path d="M18 46 H74 A10 10 0 1 0 67 29" stroke-width="4" class="wind-line"/>
      <path d="M14 64 H88 A12 12 0 1 1 80 85" stroke-width="4.5" class="wind-line" style="animation-delay:0.35s"/>
      <path d="M24 82 H64 A9 9 0 1 1 59 96" stroke-width="3.6" class="wind-line" style="animation-delay:0.7s"/>
    </g></svg>`,
  night: `<svg viewBox="0 0 120 120" style="width:100%;height:100%;min-width:0">
    <circle cx="58" cy="62" r="30" fill="#6366f1" fill-opacity="0.22" filter="url(#wg)" class="s-breath"/>
    <path d="M72 34 A27 27 0 1 0 89 79 A21 21 0 1 1 72 34 Z" fill="url(#moonGrad)" filter="url(#wg)"/>
    <g fill="#fef08a" filter="url(#wg)">
      <circle cx="84" cy="40" r="2.4" class="star"/><circle cx="94" cy="56" r="1.8" class="star" style="animation-delay:0.7s"/>
      <circle cx="34" cy="36" r="2" class="star" style="animation-delay:1.3s"/>
    </g></svg>`,
};

function auroraMoonPhase(date = new Date()) {
  const synodic = 29.53058867;
  const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
  const days = (date.getTime() - ref) / 86400000;
  return (((days % synodic) + synodic) % synodic) / synodic; // 0=new, 0.5=full
}

class AuroraWeatherHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._lastScene = null;
    this._raf = null;
    this._lastFrame = 0;
    this._wxState = { tod: "day", scene: "partly", wind: 8, dir: 225, elev: 30, azim: 180, temp: 12, rain: 0 };
    this._forecast = [];
    this._lastForecastFetch = 0;
    this._selectedHr = 0;
    this._onVisChange = () => {
      if (document.hidden) this._stopCanvas();
      else if (this.isConnected) this._startCanvas();
    };
  }

  static getConfigElement() {
    return document.createElement("aurora-weather-hub-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Stacja Sencor SWS 12500",
      entity_prefix: "weather_station_sws_12500_",
      weather_entity: "weather.dom",
      pv_power_entity: "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001",
      pv_peak_kw: 10,
      gust_alert_threshold: 40,
      show_header: true,
    };
  }

  connectedCallback() {
    document.addEventListener("visibilitychange", this._onVisChange);
    if (this._rendered) this._startCanvas();
  }

  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisChange);
    this._stopCanvas();
  }

  setConfig(config) {
    this._config = {
      title: "Stacja Sencor SWS 12500",
      entity_prefix: "weather_station_sws_12500_",
      weather_entity: "weather.dom",
      pv_power_entity: "",
      pv_peak_kw: 10,
      gust_alert_threshold: 40,
      show_header: true,
      ...config,
    };
    this._entities = {
      ...defaultWeatherEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._rendered = false;
    this._lastScene = null;
    this._renderSkeleton();
    if (this._hass) this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateValues();
    this._maybeFetchForecast();
  }

  getCardSize() {
    return 10;
  }

  _detectTod() {
    const sunObj = this._hass?.states?.["sun.sun"];
    const elev = typeof sunObj?.attributes?.elevation === "number" ? sunObj.attributes.elevation : 25;
    const azim = typeof sunObj?.attributes?.azimuth === "number" ? sunObj.attributes.azimuth : 180;
    const rising = Boolean(sunObj?.attributes?.rising);
    let tod = "day";
    if (elev < -4) tod = "night";
    else if (elev <= 9) tod = rising ? "dawn" : "sunset";
    return { tod, elev, azim, isNight: tod === "night" };
  }

  _estimateCloudCover(solar) {
    const { isNight, elev } = this._detectTod();
    if (isNight) return { isNight: true, cloudPct: null, pvKw: null, source: "Noc" };

    const clearFactor = Math.max(0.18, Math.sin((Math.max(5, elev) * Math.PI) / 180));
    let cloudIrr = null;
    if (solar !== null && solar >= 0) {
      const expectedIrr = 950 * clearFactor;
      const ratio = Math.min(1, solar / Math.max(80, expectedIrr));
      cloudIrr = Math.round((1 - ratio) * 100);
    }

    let cloudPv = null;
    let pvKw = null;
    const pvEnt =
      this._config.pv_power_entity ||
      (this._hass?.states?.["sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001"]
        ? "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001"
        : "");
    if (pvEnt && this._hass && this._hass.states[pvEnt]) {
      const raw = parseFloat(this._hass.states[pvEnt].state);
      if (Number.isFinite(raw)) {
        const unit = (this._hass.states[pvEnt].attributes && this._hass.states[pvEnt].attributes.unit_of_measurement) || "W";
        pvKw = unit.toLowerCase() === "w" ? raw / 1000 : raw;
        const peak = Number(this._config.pv_peak_kw) || 10;
        const expectedKw = peak * clearFactor * 0.85;
        const ratio = Math.min(1, Math.max(0, pvKw) / Math.max(0.4, expectedKw));
        cloudPv = Math.round((1 - ratio) * 100);
      }
    }

    if (cloudPv !== null && cloudIrr !== null) {
      return { isNight: false, cloudPct: Math.round(cloudPv * 0.6 + cloudIrr * 0.4), pvKw, source: "PV + SWS" };
    }
    if (cloudPv !== null) {
      return { isNight: false, cloudPct: cloudPv, pvKw, source: "PV Solax" };
    }
    return { isNight: false, cloudPct: cloudIrr !== null ? cloudIrr : 50, pvKw: null, source: "SWS W/m²" };
  }

  _detectScene(temp, hum, dew, solar, rain, gust) {
    const sky = this._estimateCloudCover(solar);
    const todInfo = this._detectTod();
    if (rain > 3.5 && gust >= 35) return { id: "storm", label: "Burza / Ulewa", color: "#818cf8", sky, todInfo };
    if (rain > 0 && temp !== null && temp <= 1.0) return { id: "snow", label: "Opady śniegu", color: "#67e8f9", sky, todInfo };
    if (rain > 0) return { id: "rain", label: rain > 3.5 ? "Ulewa" : "Opady deszczu", color: "#60a5fa", sky, todInfo };
    if (gust >= (Number(this._config.gust_alert_threshold) || 40)) return { id: "wind", label: "Wichura / Silny wiatr", color: "#2dd4bf", sky, todInfo };
    if (hum !== null && dew !== null && temp !== null && hum >= 93 && temp - dew <= 1.2) return { id: "fog", label: "Mgła / Zamglenie", color: "#cbd5e1", sky, todInfo };
    if (todInfo.isNight) {
      const wCond = String(this._hass?.states?.[this._config.weather_entity]?.state || "").toLowerCase();
      if (/cloud|overcast|partly/.test(wCond)) return { id: "partly", label: "Księżyc za chmurami · Orion", color: "#a5b4fc", sky, todInfo };
      return { id: "night", label: "Pogodna noc · Księżyc i Orion", color: "#818cf8", sky, todInfo };
    }
    if (sky.cloudPct !== null && sky.cloudPct <= 25) return { id: "sunny", label: "Słonecznie / Bezchmurnie", color: "#fbbf24", sky, todInfo };
    if (sky.cloudPct !== null && sky.cloudPct <= 68) return { id: "partly", label: "Płynące chmury · Przejaśnienia", color: "#38bdf8", sky, todInfo };
    return { id: "cloudy", label: "Pochmurno", color: "#94a3b8", sky, todInfo };
  }

  async _maybeFetchForecast() {
    const wEnt = this._config.weather_entity;
    if (!wEnt || !this._hass?.states?.[wEnt]) return;
    const now = Date.now();
    if (now - this._lastForecastFetch < 900000) return;
    this._lastForecastFetch = now;
    try {
      let res = await this._hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: "hourly" },
        target: { entity_id: wEnt },
        return_response: true,
      });
      let items = res?.response?.[wEnt]?.forecast || [];
      if (!items.length) {
        res = await this._hass.callWS({
          type: "call_service",
          domain: "weather",
          service: "get_forecasts",
          service_data: { type: "daily" },
          target: { entity_id: wEnt },
          return_response: true,
        });
        items = res?.response?.[wEnt]?.forecast || [];
      }
      if (items.length) {
        this._forecast = items.slice(0, 8);
        this._renderTimeline();
      }
    } catch (_) {
      // Silently ignore if weather entity has no forecast service
    }
  }

  _miniSvgIcon(cond) {
    const s = String(cond || "").toLowerCase();
    if (/storm|lightning/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 15h11a4 4 0 0 0 .5-7.96A5.5 5.5 0 0 0 7 6.5 4.2 4.2 0 0 0 6 15z" fill="#64748b"/><path d="M12 13l-2.5 5h2.2l-1 4 4.5-6h-2.4l1.2-3z" fill="#fde047"/></svg>`;
    if (/snow|sleet/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 14h11a4 4 0 0 0 .5-7.96A5.5 5.5 0 0 0 7 5.5 4.2 4.2 0 0 0 6 14z" fill="#94a3b8"/><circle cx="9" cy="18" r="1.5" fill="#bae6fd"/><circle cx="14" cy="19.5" r="1.5" fill="#e0f2fe"/><circle cx="17" cy="17.5" r="1.3" fill="#bae6fd"/></svg>`;
    if (/rain|pour/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 14h11a4 4 0 0 0 .5-7.96A5.5 5.5 0 0 0 7 5.5 4.2 4.2 0 0 0 6 14z" fill="#64748b"/><path d="M9 16l-1 4m4-4l-1 4m4-4l-1 4" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    if (/night/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M16.5 14.5A6.5 6.5 0 0 1 9.5 5a6.5 6.5 0 1 0 9.5 9.5z" fill="#e2e8f0"/><circle cx="17" cy="6" r="1" fill="#fde68a"/></svg>`;
    if (/sunny|clear/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#fbbf24"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    if (/partly/.test(s)) return `<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="15" cy="9" r="4" fill="#fbbf24"/><path d="M6 17h11a3.5 3.5 0 0 0 .4-6.96A5 5 0 0 0 7.5 9.5 3.8 3.8 0 0 0 6 17z" fill="#cbd5e1"/></svg>`;
    return `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 16h11a4 4 0 0 0 .5-7.96A5.5 5.5 0 0 0 7 7.5 4.2 4.2 0 0 0 6 16z" fill="#94a3b8"/></svg>`;
  }

  _renderTimeline() {
    const wrap = this.shadowRoot.getElementById("tl-wrap");
    const row = this.shadowRoot.getElementById("tl-row");
    const spline = this.shadowRoot.getElementById("tl-spline");
    if (!wrap || !row || !spline) return;
    if (!this._forecast.length) {
      wrap.classList.add("hidden");
      return;
    }
    wrap.classList.remove("hidden");

    const temps = this._forecast.map((f) => Number(f.temperature ?? 0));
    const tMin = Math.min(...temps);
    const tMax = Math.max(...temps);
    const span = Math.max(2, tMax - tMin);
    const w = 800, h = 52;
    const pts = this._forecast.map((f, i) => {
      const x = ((i + 0.5) / this._forecast.length) * w;
      const y = h - 10 - ((Number(f.temperature ?? tMin) - tMin) / span) * (h - 22);
      return { x, y, f };
    });
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const cx = ((pts[i - 1].x + pts[i].x) / 2).toFixed(1);
      d += ` C ${cx} ${pts[i - 1].y.toFixed(1)}, ${cx} ${pts[i].y.toFixed(1)}, ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
    }
    const areaD = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${h} L ${pts[0].x.toFixed(1)} ${h} Z`;
    spline.innerHTML = `
      <defs>
        <linearGradient id="splLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#818cf8"/></linearGradient>
        <linearGradient id="splFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>
      </defs>
      <path d="${areaD}" fill="url(#splFill)"/>
      <path d="${d}" fill="none" stroke="url(#splLine)" stroke-width="2.6" stroke-linecap="round"/>
      ${pts.map((p, idx) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${idx === this._selectedHr ? 4.5 : 3}" fill="${idx === this._selectedHr ? "#ffffff" : "#38bdf8"}" stroke="#060b16" stroke-width="1.5"/>`).join("")}
    `;

    row.innerHTML = this._forecast
      .map((f, i) => {
        const dt = f.datetime ? new Date(f.datetime) : null;
        const lbl = dt
          ? this._forecast.length > 1 && Math.abs(new Date(this._forecast[1].datetime) - new Date(this._forecast[0].datetime)) > 43200000
            ? dt.toLocaleDateString("pl-PL", { weekday: "short" })
            : dt.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })
          : `#${i + 1}`;
        const prec = f.precipitation_probability ?? (f.precipitation > 0 ? `${Number(f.precipitation).toFixed(1)}mm` : "0%");
        const precTxt = typeof prec === "number" ? `${Math.round(prec)}%` : prec;
        return `
          <div class="hr-pill ${i === this._selectedHr ? "sel" : ""}" data-hr="${i}">
            <div class="hr-t">${lbl}</div>
            <div class="hr-i">${this._miniSvgIcon(f.condition)}</div>
            <div class="hr-v">${Math.round(Number(f.temperature ?? 0))}°</div>
            <div class="hr-r">💧 ${precTxt}</div>
          </div>
        `;
      })
      .join("");

    row.querySelectorAll("[data-hr]").forEach((el) => {
      el.addEventListener("click", () => {
        this._selectedHr = Number(el.getAttribute("data-hr"));
        this._renderTimeline();
      });
    });
  }

  _renderSkeleton() {
    this._rendered = true;
    const e = this._entities;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f8fafc; }
        * { box-sizing: border-box; }
        @keyframes spinCenter { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ambientBreath { 0%, 100% { opacity: 0.48; transform: scale(0.97); } 50% { opacity: 0.95; transform: scale(1.04); } }
        @keyframes cloudFloat { 0%, 100% { transform: translateX(-3px); } 50% { transform: translateX(3px); } }
        @keyframes cloudFloatRev { 0%, 100% { transform: translateX(3px); } 50% { transform: translateX(-3px); } }
        @keyframes rainFall { 0% { transform: translate(3px, -10px); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translate(-7px, 24px); opacity: 0; } }
        @keyframes snowFall { 0% { transform: translate(-3px, -8px); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translate(3px, 24px); opacity: 0; } }
        @keyframes lightningFlash { 0%, 62%, 68%, 74%, 100% { opacity: 0.12; } 64%, 71% { opacity: 1; } }
        @keyframes fogSlide { 0%, 100% { transform: translateX(-6px); opacity: 0.45; } 50% { transform: translateX(6px); opacity: 0.92; } }
        @keyframes windDash { 0% { stroke-dashoffset: 90; } 100% { stroke-dashoffset: 0; } }
        @keyframes starTwinkle { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }

        ha-card {
          position: relative; overflow: hidden; border-radius: 26px !important;
          border: 1px solid rgba(148, 163, 184, 0.22) !important;
          box-shadow: 0 26px 68px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.08) !important;
          padding: 18px; color: #f8fafc;
          background: linear-gradient(170deg, #060b18 0%, #0b162d 55%, #040711 100%) !important;
          transition: background 0.9s ease, border-color 0.5s ease;
        }
        .wx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
        .flash {
          position: absolute; inset: 0; pointer-events: none; z-index: 2; opacity: 0; transition: opacity 0.08s ease;
          background: radial-gradient(circle at 58% 18%, rgba(224,242,254,0.85), rgba(56,189,248,0.25) 55%, transparent 80%);
        }
        .content { position: relative; z-index: 3; display: flex; flex-direction: column; gap: 15px; }

        .top-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
        .title-txt { font-size: 16px; font-weight: 800; color: #fff; margin: 0; }
        .chip-row { display: flex; flex-wrap: wrap; gap: 7px; font-size: 12px; }
        .chip {
          background: rgba(6, 11, 24, 0.68); backdrop-filter: blur(12px);
          border: 1px solid rgba(148,163,184,0.2); border-radius: 11px; padding: 5px 10px; color: #cbd5e1; cursor: pointer;
        }
        .chip strong { color: #fff; }

        .island-wrap { display: flex; justify-content: center; }
        .island {
          background: rgba(2, 6, 15, 0.86); backdrop-filter: blur(18px);
          border: 1.5px solid var(--isl-col, rgba(56, 189, 248, 0.6));
          box-shadow: 0 12px 34px rgba(0, 0, 0, 0.65), 0 0 24px var(--isl-glow, rgba(56, 189, 248, 0.25));
          border-radius: 32px; width: min(370px, 100%); padding: 8px 15px; cursor: pointer;
          transition: all 0.38s cubic-bezier(0.22, 1, 0.36, 1); overflow: hidden;
        }
        .island.expanded { width: min(560px, 100%); border-radius: 22px; padding: 14px 16px; }
        .isl-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .isl-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .isl-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--isl-col, #38bdf8); box-shadow: 0 0 10px var(--isl-col, #38bdf8); flex-shrink: 0; }
        .isl-title { font-size: 12px; font-weight: 800; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .isl-extra { max-height: 0; opacity: 0; overflow: hidden; transition: max-height 0.35s ease, opacity 0.25s ease, margin-top 0.25s ease; }
        .island.expanded .isl-extra { max-height: 150px; opacity: 1; margin-top: 11px; }
        .isl-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; text-align: center; }
        .isl-box { padding: 7px 6px; border-radius: 12px; background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(148,163,184,0.16); }
        .isl-lbl { font-size: 10px; color: #94a3b8; }
        .isl-val { font-size: 12px; font-weight: 800; margin-top: 2px; }

        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: stretch; }
        @media (max-width: 920px) { .grid-3 { grid-template-columns: 1fr; } }
        .tilt-wrap { perspective: 950px; }
        .s-card {
          position: relative; overflow: hidden; height: 100%;
          background: rgba(7, 13, 27, 0.72); backdrop-filter: blur(16px);
          border: 1px solid rgba(148, 163, 184, 0.20); border-radius: 21px; padding: 16px;
          box-shadow: 0 16px 42px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
          transform-style: preserve-3d; transition: transform 0.12s ease-out, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .s-card:hover { border-color: rgba(125, 211, 252, 0.55); }
        .s-card.is-frost {
          border-color: rgba(165, 243, 252, 0.65);
          box-shadow: 0 16px 42px rgba(0,0,0,0.5), 0 0 22px rgba(103, 232, 249, 0.24), inset 0 0 18px rgba(186, 230, 253, 0.14);
        }
        .s-card.is-wet::after {
          content: ""; position: absolute; top: 0; left: 12%; right: 12%; height: 3px; border-radius: 0 0 6px 6px;
          background: linear-gradient(90deg, transparent, rgba(125,211,252,0.8), transparent, rgba(186,230,253,0.9), transparent);
          pointer-events: none;
        }
        .s-glare {
          position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity 0.2s ease;
          background: radial-gradient(circle 210px at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.15), transparent 70%);
        }
        .s-card:hover .s-glare { opacity: 1; }

        .c-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
        .c-eyebrow { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #7dd3fc; }
        .c-sub { font-size: 12px; color: #cbd5e1; margin-top: 2px; }
        .scene-svg-box { width: 66px; height: 66px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .scene-svg-box svg { width: 64px; height: 64px; }

        .t-hero { font-size: 42px; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; line-height: 1; letter-spacing: -0.02em; cursor: pointer; }
        .t-feel { font-size: 12px; color: #cbd5e1; margin-top: 5px; }
        .kpi-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding-top: 10px; border-top: 1px solid rgba(148,163,184,0.14); text-align: center; }
        .kpi-b { padding: 7px 5px; border-radius: 12px; background: rgba(4, 9, 20, 0.62); border: 1px solid rgba(148,163,184,0.12); cursor: pointer; }
        .kpi-l { font-size: 10px; color: #94a3b8; }
        .kpi-v { font-size: 13px; font-weight: 800; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #f8fafc; margin-top: 2px; }

        .rose-wrap { display: flex; justify-content: center; cursor: pointer; }
        .rotor-0 { transform-origin: 0px 0px; animation: spinCenter var(--spin, 2.2s) linear infinite; }
        .rotor-stop { animation-play-state: paused !important; }
        .compass-needle { transform-origin: 100px 100px; transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
        .wind-foot { display: flex; justify-content: space-between; font-size: 12px; color: #cbd5e1; padding-top: 9px; border-top: 1px solid rgba(148,163,184,0.14); }

        .pv-box { padding: 11px 12px; border-radius: 14px; background: rgba(4, 9, 20, 0.65); border: 1px solid rgba(148,163,184,0.16); display: flex; flex-direction: column; gap: 7px; cursor: pointer; }
        .bar-bg { height: 7px; border-radius: 999px; background: rgba(30, 41, 59, 0.92); overflow: hidden; }
        .bar-fill { height: 100%; border-radius: 999px; transition: width 0.45s ease; }

        .tl-card { padding: 13px 15px; border-radius: 20px; background: rgba(7, 13, 27, 0.72); backdrop-filter: blur(14px); border: 1px solid rgba(148,163,184,0.18); display: flex; flex-direction: column; gap: 8px; }
        .tl-spline { width: 100%; height: 52px; display: block; }
        .tl-row { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
        @media (max-width: 680px) { .tl-row { grid-template-columns: repeat(4, 1fr); } }
        .hr-pill { padding: 7px 4px; border-radius: 12px; text-align: center; cursor: pointer; background: rgba(12, 20, 38, 0.72); border: 1px solid rgba(148,163,184,0.14); transition: all 0.15s ease; }
        .hr-pill:hover, .hr-pill.sel { border-color: rgba(56,189,248,0.68); background: rgba(14,165,233,0.18); }
        .hr-t { font-size: 10px; color: #94a3b8; font-family: monospace; }
        .hr-i { display: flex; justify-content: center; margin: 2px 0; }
        .hr-v { font-size: 13px; font-weight: 800; font-family: monospace; color: #fff; }
        .hr-r { font-size: 10px; color: #7dd3fc; font-family: monospace; }

        .breath, .s-breath { transform-box: fill-box; transform-origin: center; animation: ambientBreath 3.2s ease-in-out infinite; }
        .rot-slow { transform-origin: 0px 0px; animation: spinCenter 18s linear infinite; }
        .c-float { animation: cloudFloat 4.8s ease-in-out infinite; }
        .c-float-r { animation: cloudFloatRev 5.6s ease-in-out infinite; }
        .r-drop { animation: rainFall 1.05s linear infinite; }
        .s-flake { animation: snowFall 2.4s ease-in-out infinite; }
        .bolt, .bolt-glow { animation: lightningFlash 3.4s infinite; }
        .fog-bar { animation: fogSlide 4.2s ease-in-out infinite; }
        .wind-line { stroke-dasharray: 42 48; animation: windDash 1.4s linear infinite; }
        .star { animation: starTwinkle 2.4s ease-in-out infinite; }
        .hidden { display: none !important; }
      </style>

      <svg width="0" height="0" style="position:absolute">
        <defs>
          <filter id="wg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="sunCore" cx="38%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#ea580c"/></radialGradient>
          <linearGradient id="cloudLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc" stop-opacity="0.96"/><stop offset="60%" stop-color="#cbd5e1" stop-opacity="0.88"/><stop offset="100%" stop-color="#64748b" stop-opacity="0.82"/></linearGradient>
          <linearGradient id="cloudDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#64748b" stop-opacity="0.95"/><stop offset="55%" stop-color="#334155" stop-opacity="0.94"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0.96"/></linearGradient>
          <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef3c7"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
        </defs>
      </svg>

      <ha-card id="card">
        <canvas id="wx-canvas" class="wx-canvas"></canvas>
        <div id="wx-flash" class="flash"></div>

        <div class="content">
          ${this._config.show_header !== false ? `
            <div class="top-row">
              <h2 class="title-txt">${this._config.title}</h2>
              <div class="chip-row">
                <div class="chip" data-entity="${e.indoor_temperature}" id="chip-in">🏠 Dom: <strong>—</strong></div>
                <div class="chip" data-entity="${e.outside_battery}" id="chip-bat">🔋 Stacja: <strong>—</strong></div>
              </div>
            </div>
          ` : ""}

          <div class="island-wrap">
            <div class="island" id="island">
              <div class="isl-head">
                <div class="isl-left">
                  <span class="isl-dot" id="isl-dot"></span>
                  <span class="isl-title" id="isl-title">Ładowanie warunków atmosferycznych...</span>
                </div>
                <span style="font-size:10px;color:#94a3b8;font-weight:700;">szczegóły ▾</span>
              </div>
              <div class="isl-extra" id="isl-extra">
                <div class="isl-grid">
                  <div class="isl-box"><div class="isl-lbl">Rolety Somfy</div><div class="isl-val" id="isl-blinds">—</div></div>
                  <div class="isl-box"><div class="isl-lbl">Indeks PV</div><div class="isl-val" id="isl-pv">—</div></div>
                  <div class="isl-box"><div class="isl-lbl">Opad / Faza</div><div class="isl-val" id="isl-rain">—</div></div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid-3">
            <div class="tilt-wrap">
              <div class="s-card" id="sc-left">
                <div class="s-glare"></div>
                <div class="c-head">
                  <div>
                    <div class="c-eyebrow">Mikroklimat · Zewnątrz</div>
                    <div class="c-sub" id="v-cond">—</div>
                  </div>
                  <div class="scene-svg-box" id="v-scene-svg" data-entity="${e.outside_temperature}"></div>
                </div>
                <div>
                  <div class="t-hero" id="v-out-t" data-entity="${e.outside_temperature}">— °C</div>
                  <div class="t-feel" id="v-app-t">Odczuwalna: — · Punkt rosy: —</div>
                </div>
                <div class="kpi-3">
                  <div class="kpi-b" data-entity="${e.outside_humidity}"><div class="kpi-l">Wilgotność</div><div class="kpi-v" id="v-hum">—</div></div>
                  <div class="kpi-b" data-entity="${e.daily_precipitation}"><div class="kpi-l">Opad dziś</div><div class="kpi-v" id="v-rain-d">—</div></div>
                  <div class="kpi-b" data-entity="${e.wind_chill}"><div class="kpi-l">Wind Chill</div><div class="kpi-v" id="v-chill">—</div></div>
                </div>
              </div>
            </div>

            <div class="tilt-wrap">
              <div class="s-card" id="sc-mid">
                <div class="s-glare"></div>
                <div class="c-head">
                  <span class="c-eyebrow">🧭 Róża Wiatrów</span>
                  <span style="font-size:12px;font-weight:800;font-family:monospace;color:#7dd3fc;" id="v-wind-top">—</span>
                </div>
                <div class="rose-wrap" data-entity="${e.wind_speed}">
                  <svg width="176" height="176" viewBox="0 0 200 200">
                    <defs>
                      <radialGradient id="roseG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(14,165,233,0.18)"/><stop offset="100%" stop-color="rgba(2,6,18,0.82)"/></radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="88" fill="url(#roseG)" stroke="rgba(148,163,184,0.22)" stroke-width="1.5"/>
                    <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
                    <text x="100" y="25" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">N</text>
                    <text x="178" y="104" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">E</text>
                    <text x="100" y="185" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">S</text>
                    <text x="22" y="104" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">W</text>
                    <g id="w-needle" class="compass-needle">
                      <polygon points="100,18 93,42 107,42" fill="#38bdf8"/>
                      <line x1="100" y1="40" x2="100" y2="168" stroke="rgba(56,189,248,0.32)" stroke-width="2" stroke-dasharray="4 4"/>
                    </g>
                    <g transform="translate(100,100)">
                      <g id="w-rotor" class="rotor-0">
                        <line x1="0" y1="0" x2="0" y2="-26" stroke="#bae6fd" stroke-width="2.2"/>
                        <circle cx="0" cy="-26" r="5" fill="#38bdf8"/>
                        <line x1="0" y1="0" x2="22" y2="13" stroke="#bae6fd" stroke-width="2.2"/>
                        <circle cx="22" cy="13" r="5" fill="#38bdf8"/>
                        <line x1="0" y1="0" x2="-22" y2="13" stroke="#bae6fd" stroke-width="2.2"/>
                        <circle cx="-22" cy="13" r="5" fill="#38bdf8"/>
                        <circle r="6" fill="#0f172a" stroke="#7dd3fc" stroke-width="2"/>
                      </g>
                    </g>
                  </svg>
                </div>
                <div class="wind-foot">
                  <span data-entity="${e.wind_gust}" style="cursor:pointer;">Porywy: <strong id="v-gust" style="font-family:monospace;color:#fde68a;">—</strong></span>
                  <span>Próg: <strong style="font-family:monospace;">${Number(this._config.gust_alert_threshold) || 40} km/h</strong></span>
                </div>
              </div>
            </div>

            <div class="tilt-wrap">
              <div class="s-card" id="sc-right">
                <div class="s-glare"></div>
                <div class="c-head">
                  <span class="c-eyebrow" style="color:#fde68a;">☀️ Słońce, UV &amp; Ciśnienie</span>
                  <span id="v-baro" data-entity="${e.barometric_pressure}" style="font-size:13px;font-weight:800;font-family:monospace;color:#7dd3fc;cursor:pointer;">— hPa</span>
                </div>
                <div class="pv-box" data-entity="${e.solar_irradiance}">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;">
                    <span style="font-size:11px;color:#cbd5e1;font-weight:600;" id="v-sol-lbl">Nasłonecznienie</span>
                    <span style="font-size:16px;font-weight:900;font-family:monospace;color:#fde047;" id="v-solar">— W/m²</span>
                  </div>
                  <div class="bar-bg"><div class="bar-fill" id="v-pv-bar" style="width:0%;background:linear-gradient(90deg,#f59e0b,#fde047,#34d399);"></div></div>
                  <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;">
                    <span id="v-uv" data-entity="${e.uv_index}">UV: —</span>
                    <span id="v-cloud">Zachm.: —</span>
                  </div>
                </div>
                <div class="kpi-3">
                  <div class="kpi-b" data-entity="${e.rain}"><div class="kpi-l">Natężenie</div><div class="kpi-v" id="v-rain-r">—</div></div>
                  <div class="kpi-b" data-entity="${e.weekly_precipitation}"><div class="kpi-l">Tydzień</div><div class="kpi-v" id="v-rain-w">—</div></div>
                  <div class="kpi-b" data-entity="${e.monthly_precipitation}"><div class="kpi-l">Miesiąc</div><div class="kpi-v" id="v-rain-m">—</div></div>
                </div>
              </div>
            </div>
          </div>

          <div class="tl-card hidden" id="tl-wrap">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="c-eyebrow">📈 Oś Prognozy &amp; Krzywa Temperatury</span>
              <span style="font-size:11px;color:#94a3b8;" id="tl-src">${this._config.weather_entity || ""}</span>
            </div>
            <svg class="tl-spline" id="tl-spline" viewBox="0 0 800 52" preserveAspectRatio="none"></svg>
            <div class="tl-row" id="tl-row"></div>
          </div>
        </div>
      </ha-card>
    `;

    this.shadowRoot.querySelectorAll("[data-entity]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const eid = el.getAttribute("data-entity");
        if (eid) openMoreInfo(this, eid);
      });
    });
    const isl = this.shadowRoot.getElementById("island");
    if (isl) {
      isl.addEventListener("click", () => isl.classList.toggle("expanded"));
      this.shadowRoot.getElementById("isl-extra")?.addEventListener("click", (ev) => ev.stopPropagation());
    }
    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      this.shadowRoot.querySelectorAll(".tilt-wrap .s-card").forEach((card) => {
        card.addEventListener("mousemove", (ev) => {
          const r = card.getBoundingClientRect();
          const px = (ev.clientX - r.left) / r.width;
          const py = (ev.clientY - r.top) / r.height;
          card.style.transform = `rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 8}deg)`;
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "rotateX(0deg) rotateY(0deg)";
        });
      });
    }

    this._initCanvasData();
    this._startCanvas();
  }

  _initCanvasData() {
    this._clouds = Array.from({ length: 10 }, (_, i) => ({
      x: i * 145 - 100,
      y: 26 + (i % 4) * 46,
      scale: 0.72 + (i % 3) * 0.4,
      speed: 0.24 + (i % 3) * 0.22,
    }));
    this._parts = Array.from({ length: 115 }, () => ({
      x: Math.random() * 1200,
      y: Math.random() * 520,
      v: 3.5 + Math.random() * 5.5,
      r: 1.2 + Math.random() * 3.0,
      a: 0.25 + Math.random() * 0.65,
      depth: Math.random(),
    }));
    this._splashes = [];
    this._streaks = Array.from({ length: 14 }, () => ({
      x: Math.random() * 1200,
      y: 30 + Math.random() * 420,
      len: 70 + Math.random() * 120,
      speed: 6 + Math.random() * 7,
      a: 0.12 + Math.random() * 0.2,
    }));
    this._stars = Array.from({ length: 95 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.68,
      r: 0.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));
    this._meteor = null;
    this._bolt = null;
    this._nextFlash = performance.now() + 2600;
  }

  _stopCanvas() {
    if (this._raf) {
      cancelAnimationFrame(this._raf);
      this._raf = null;
    }
  }

  _startCanvas() {
    if (this._raf || document.hidden) return;
    const canvas = this.shadowRoot?.getElementById("wx-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const ORION = {
      stars: [
        { id: "meissa", x: 0.0, y: -0.58, r: 2.0, col: "#e0f2fe" },
        { id: "betelgeuse", x: -0.34, y: -0.36, r: 4.0, col: "#fb923c" },
        { id: "bellatrix", x: 0.28, y: -0.3, r: 3.0, col: "#bae6fd" },
        { id: "alnitak", x: -0.14, y: 0.05, r: 2.8, col: "#e0f2fe" },
        { id: "alnilam", x: 0.0, y: 0.0, r: 3.1, col: "#ffffff" },
        { id: "mintaka", x: 0.14, y: -0.05, r: 2.8, col: "#e0f2fe" },
        { id: "saiph", x: -0.24, y: 0.44, r: 2.7, col: "#bae6fd" },
        { id: "rigel", x: 0.34, y: 0.4, r: 4.1, col: "#7dd3fc" },
      ],
      lines: [
        ["meissa", "betelgeuse"], ["meissa", "bellatrix"], ["betelgeuse", "bellatrix"],
        ["betelgeuse", "alnitak"], ["bellatrix", "mintaka"], ["alnitak", "alnilam"],
        ["alnilam", "mintaka"], ["alnitak", "saiph"], ["mintaka", "rigel"], ["saiph", "rigel"],
      ],
    };

    const drawCloud = (c, fill, rim) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.scale, c.scale);
      const puffs = [{ x: 0, y: 0, r: 46 }, { x: 44, y: -12, r: 56 }, { x: 96, y: -4, r: 50 }, { x: 140, y: 6, r: 38 }, { x: -40, y: 10, r: 34 }];
      puffs.forEach((p) => {
        const g = ctx.createRadialGradient(p.x, p.y - p.r * 0.32, 6, p.x, p.y, p.r);
        g.addColorStop(0, rim);
        g.addColorStop(0.55, fill);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };

    const drawHorizon = (W, H) => {
      ctx.save();
      ctx.fillStyle = "rgba(3, 6, 14, 0.45)";
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H - 24);
      ctx.quadraticCurveTo(W * 0.14, H - 44, W * 0.28, H - 22);
      ctx.lineTo(W * 0.42, H - 22);
      ctx.lineTo(W * 0.42, H - 46);
      ctx.lineTo(W * 0.56, H - 46);
      ctx.lineTo(W * 0.56, H - 22);
      ctx.quadraticCurveTo(W * 0.78, H - 48, W, H - 20);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      this._raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const minStep = window.innerWidth < 768 ? 33 : 16;
      if (now - this._lastFrame < minStep) return;
      this._lastFrame = now;

      const W = canvas.clientWidth || 900;
      const H = canvas.clientHeight || 460;
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      ctx.clearRect(0, 0, W, H);

      const { tod, scene, wind, elev, azim } = this._wxState;
      const isNight = tod === "night";
      const wxPush = Math.max(0.4, wind / 15);
      const cloudPalette = {
        dawn: ["rgba(148,118,148,0.28)", "rgba(253,186,116,0.42)"],
        day: ["rgba(186,210,235,0.20)", "rgba(248,250,252,0.38)"],
        sunset: ["rgba(120,62,88,0.34)", "rgba(251,146,60,0.50)"],
        night: ["rgba(28,39,66,0.48)", "rgba(186,215,255,0.26)"],
      }[tod] || ["rgba(148,163,184,0.25)", "rgba(226,232,240,0.35)"];

      const starVis = isNight
        ? (scene === "night" || scene === "sunny" ? 1.0 : scene === "partly" || scene === "wind" ? 0.78 : scene === "snow" ? 0.35 : 0.14)
        : (tod === "dawn" || tod === "sunset") && scene === "sunny" ? 0.24 : 0;

      if (starVis > 0) {
        this._stars.forEach((st) => {
          const tw = (0.35 + 0.65 * Math.abs(Math.sin(now * 0.0018 + st.phase))) * starVis;
          ctx.fillStyle = `rgba(224,242,254,${tw})`;
          ctx.beginPath();
          ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2);
          ctx.fill();
        });

        const cx = W * 0.20, cy = H * 0.30, sc = Math.min(W, H) * 0.27;
        const byId = {};
        ctx.save();
        ctx.globalAlpha = starVis;
        ORION.stars.forEach((s) => (byId[s.id] = { px: cx + s.x * sc, py: cy + s.y * sc, ...s }));
        ctx.strokeStyle = "rgba(125,211,252,0.24)";
        ctx.lineWidth = 1.1;
        ctx.setLineDash([4, 4]);
        ORION.lines.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(byId[a].px, byId[a].py);
          ctx.lineTo(byId[b].px, byId[b].py);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        const ng = ctx.createRadialGradient(cx - 0.04 * sc, cy + 0.16 * sc, 1, cx - 0.04 * sc, cy + 0.16 * sc, 18);
        ng.addColorStop(0, "rgba(232,121,249,0.34)");
        ng.addColorStop(0.5, "rgba(56,189,248,0.16)");
        ng.addColorStop(1, "transparent");
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(cx - 0.04 * sc, cy + 0.16 * sc, 18, 0, Math.PI * 2);
        ctx.fill();
        ORION.stars.forEach((s, idx) => {
          const pt = byId[s.id];
          const tw = 0.78 + 0.22 * Math.sin(now * 0.0024 + idx * 1.7);
          const g = ctx.createRadialGradient(pt.px, pt.py, 0.5, pt.px, pt.py, s.r * 3.6);
          g.addColorStop(0, s.col);
          g.addColorStop(0.35, s.col + "88");
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, s.r * 3.6 * tw, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, s.r * 0.65, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        if (isNight && starVis > 0.5) {
          if (!this._meteor && Math.random() < 0.004) {
            this._meteor = { x: W * (0.35 + Math.random() * 0.55), y: 18 + Math.random() * 75, vx: -10, vy: 5, life: 1 };
          }
          if (this._meteor) {
            const m = this._meteor;
            ctx.strokeStyle = `rgba(186,230,253,${m.life})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x - m.vx * 6, m.y - m.vy * 6);
            ctx.stroke();
            m.x += m.vx; m.y += m.vy; m.life -= 0.032;
            if (m.life <= 0) this._meteor = null;
          }
        }
      }

      if (isNight) {
        const hr = new Date().getHours() + new Date().getMinutes() / 60;
        const nightProg = hr >= 18 ? (hr - 18) / 12 : (hr + 6) / 12;
        const mx = W * (0.18 + Math.max(0, Math.min(1, nightProg)) * 0.66);
        const my = H * (0.34 - Math.sin(Math.max(0, Math.min(1, nightProg)) * Math.PI) * 0.22);
        const mr = 30;
        const mVis = scene === "storm" ? 0.18 : scene === "rain" || scene === "fog" ? 0.42 : 0.95;
        const phase = auroraMoonPhase();

        ctx.save();
        ctx.globalAlpha = mVis;
        const halo = ctx.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 4.2);
        halo.addColorStop(0, "rgba(226,232,240,0.36)");
        halo.addColorStop(0.35, "rgba(148,163,184,0.12)");
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(mx, my, mr * 4.2, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "rgba(30,41,59,0.85)";
        ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();

        ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.clip();
        const lit = ctx.createRadialGradient(mx - mr * 0.2, my - mr * 0.2, 4, mx, my, mr);
        lit.addColorStop(0, "#f8fafc");
        lit.addColorStop(0.72, "#cbd5e1");
        lit.addColorStop(1, "#94a3b8");
        ctx.fillStyle = lit;
        const shift = Math.cos(phase * Math.PI * 2) * mr * 1.15;
        const waxing = phase < 0.5;
        ctx.beginPath();
        ctx.arc(mx, my, mr, -Math.PI / 2, Math.PI / 2, !waxing);
        ctx.ellipse(mx, my, Math.abs(shift), mr, 0, Math.PI / 2, -Math.PI / 2, waxing ? shift > 0 : shift < 0);
        ctx.fill();
        ctx.fillStyle = "rgba(71,85,105,0.22)";
        [[0.2, -0.18, 0.22], [-0.26, 0.12, 0.18], [0.1, 0.28, 0.15]].forEach(([dx, dy, cr]) => {
          ctx.beginPath(); ctx.arc(mx + dx * mr, my + dy * mr, cr * mr, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
      } else {
        const sunProg = Math.max(0.08, Math.min(0.92, (azim - 70) / 220));
        const sx = W * sunProg;
        const sy = H * Math.max(0.11, 0.44 - Math.max(0, elev) * 0.006);
        const sVis = scene === "sunny" ? 1.0 : scene === "partly" || scene === "wind" ? 0.62 : 0.16;
        const warm = tod !== "day";
        ctx.save();
        ctx.globalAlpha = sVis;
        ctx.translate(sx, sy);
        ctx.rotate(now * 0.00008);
        for (let i = 0; i < 10; i++) {
          ctx.rotate(Math.PI / 5);
          const rg = ctx.createLinearGradient(0, 0, 0, 300);
          rg.addColorStop(0, warm ? "rgba(251,146,60,0.20)" : "rgba(254,240,138,0.17)");
          rg.addColorStop(1, "transparent");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineTo(38, 300); ctx.lineTo(-38, 300); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = sVis;
        const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, 230);
        sg.addColorStop(0, warm ? "rgba(254,215,170,0.85)" : "rgba(254,249,195,0.85)");
        sg.addColorStop(0.24, warm ? "rgba(249,115,22,0.34)" : "rgba(251,191,36,0.26)");
        sg.addColorStop(1, "transparent");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sx, sy, 230, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const cCount = scene === "sunny" || scene === "night" ? 2 : scene === "partly" ? 7 : scene === "cloudy" || scene === "rain" || scene === "storm" ? 10 : scene === "wind" ? 8 : scene === "snow" ? 6 : 0;
      if (cCount > 0) {
        const cSpeed = Math.max(0.4, wind / 20) * (scene === "storm" || scene === "wind" ? 1.9 : 1.0);
        const fill = scene === "storm" ? "rgba(20,27,48,0.68)" : scene === "rain" ? "rgba(36,48,72,0.52)" : cloudPalette[0];
        const rim = scene === "storm" ? "rgba(99,102,241,0.28)" : cloudPalette[1];
        this._clouds.slice(0, cCount).forEach((c) => {
          c.x += c.speed * cSpeed;
          if (c.x > W + 200) c.x = -240;
          drawCloud(c, fill, rim);
        });
      }

      if (scene === "rain" || scene === "storm") {
        const cnt = scene === "storm" ? 115 : 76;
        ctx.strokeStyle = scene === "storm" ? "rgba(186,230,253,0.66)" : "rgba(125,211,252,0.50)";
        ctx.lineWidth = scene === "storm" ? 1.6 : 1.2;
        this._parts.slice(0, cnt).forEach((p) => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - wxPush * 2.4, p.y + 17);
          ctx.stroke();
          p.y += p.v * (scene === "storm" ? 2.1 : 1.5);
          p.x -= wxPush * 1.4;
          if (p.y > H - 6) {
            if (Math.random() < 0.2) this._splashes.push({ x: p.x, y: H - 4, r: 2, a: 0.62 });
            p.y = -18; p.x = Math.random() * (W + 140);
          }
          if (p.x < -20) p.x = W + 20;
        });
        for (let i = this._splashes.length - 1; i >= 0; i--) {
          const sp = this._splashes[i];
          ctx.strokeStyle = `rgba(125,211,252,${sp.a})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.ellipse(sp.x, sp.y, sp.r * 2.1, sp.r * 0.65, 0, 0, Math.PI * 2); ctx.stroke();
          sp.r += 0.65; sp.a -= 0.045;
          if (sp.a <= 0) this._splashes.splice(i, 1);
        }
        if (scene === "storm" && now > this._nextFlash) {
          const pts = [{ x: W * (0.2 + Math.random() * 0.6), y: 0 }];
          let bx = pts[0].x, by = 0;
          while (by < H * 0.72) { bx += (Math.random() - 0.5) * 42; by += 24 + Math.random() * 26; pts.push({ x: bx, y: by }); }
          this._bolt = { pts, born: now };
          const fl = this.shadowRoot?.getElementById("wx-flash");
          if (fl) {
            fl.style.opacity = "0.72";
            setTimeout(() => (fl.style.opacity = "0"), 90);
          }
          this._nextFlash = now + 3000 + Math.random() * 4000;
        }
        if (this._bolt) {
          const age = now - this._bolt.born;
          if (age < 240) {
            ctx.save();
            ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 16;
            ctx.strokeStyle = `rgba(224,242,254,${1 - age / 240})`;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            this._bolt.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
            ctx.stroke();
            ctx.restore();
          } else this._bolt = null;
        }
      }

      if (scene === "wind" || wind >= 34) {
        const mult = Math.max(1.0, wind / 34);
        this._streaks.forEach((s) => {
          s.x += s.speed * mult;
          if (s.x > W + 160) { s.x = -160; s.y = 30 + Math.random() * (H - 60); }
          const g = ctx.createLinearGradient(s.x, s.y, s.x + s.len, s.y);
          g.addColorStop(0, "rgba(186,230,253,0)");
          g.addColorStop(0.5, `rgba(186,230,253,${s.a})`);
          g.addColorStop(1, "rgba(186,230,253,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(s.x + s.len * 0.5, s.y - 7, s.x + s.len, s.y + 3); ctx.stroke();
        });
      }

      if (scene === "snow") {
        this._parts.slice(0, 90).forEach((p) => {
          const sz = p.depth > 0.8 ? p.r * 1.85 : p.r;
          ctx.fillStyle = `rgba(224,242,254,${p.depth > 0.8 ? p.a * 0.55 : p.a})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, sz, 0, Math.PI * 2); ctx.fill();
          p.y += p.v * (0.16 + p.depth * 0.16);
          p.x += Math.sin(p.y * 0.025 + p.depth * 6) * 0.8 - wxPush * 0.4;
          if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
          if (p.x < -10) p.x = W + 10;
        });
      }

      if (scene === "fog") {
        for (let i = 0; i < 5; i++) {
          const fx = ((now * 0.018 * (1 + (i % 3) * 0.45) + i * 260) % (W + 460)) - 230;
          const fy = 60 + i * 78 + Math.sin(now * 0.0008 + i) * 16;
          const fg = ctx.createRadialGradient(fx, fy, 25, fx, fy, 280);
          fg.addColorStop(0, "rgba(203,213,225,0.20)");
          fg.addColorStop(1, "transparent");
          ctx.fillStyle = fg;
          ctx.fillRect(0, 0, W, H);
        }
      }

      drawHorizon(W, H);
    };

    this._raf = requestAnimationFrame(tick);
  }

  _updateValues() {
    if (!this._hass || !this._rendered) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const temp = numState(h, e.outside_temperature);
    const app = numState(h, e.apparent_temperature);
    const chill = numState(h, e.wind_chill);
    const dew = numState(h, e.dew_point);
    const hum = numState(h, e.outside_humidity);
    const wind = numState(h, e.wind_speed, 0);
    const gust = numState(h, e.wind_gust, 0);
    const dir = numState(h, e.wind_direction, 0);
    const bearing = strState(h, e.bearing, "").toUpperCase();
    const baro = numState(h, e.barometric_pressure);
    const uv = numState(h, e.uv_index, 0);
    const solar = numState(h, e.solar_irradiance, 0);
    const rain = numState(h, e.rain, 0);
    const rainD = numState(h, e.daily_precipitation, 0);
    const rainW = numState(h, e.weekly_precipitation, 0);
    const rainM = numState(h, e.monthly_precipitation, 0);
    const inT = numState(h, e.indoor_temperature);
    const inH = numState(h, e.indoor_humidity);
    const batOut = numState(h, e.outside_battery);
    const batCon = numState(h, e.console_battery);

    const scene = this._detectScene(temp, hum, dew, solar, rain, gust);
    const tod = scene.todInfo.tod;

    this._wxState = {
      tod,
      scene: scene.id,
      wind: Math.max(wind, gust * 0.75),
      dir,
      elev: scene.todInfo.elev,
      azim: scene.todInfo.azim,
      temp,
      rain,
    };

    const todBgs = {
      dawn: "linear-gradient(170deg,#1a1740 0%,#582c4d 42%,#7c3a3e 78%,#0a0c18 100%)",
      day: "linear-gradient(165deg,#0c2d57 0%,#153f72 44%,#0b203d 82%,#050b16 100%)",
      sunset: "linear-gradient(170deg,#121738 0%,#4c1d4b 38%,#8a2f14 74%,#080a16 100%)",
      night: "linear-gradient(170deg,#030614 0%,#081028 52%,#040816 100%)",
    };
    const card = $("card");
    if (card) {
      card.style.setProperty("background", scene.id === "storm" ? "linear-gradient(170deg,#0c0d22 0%,#141533 55%,#03050c 100%)" : todBgs[tod], "important");
    }

    const isFrost = temp !== null && temp <= 0;
    const isWet = rain > 0;
    ["sc-left", "sc-mid", "sc-right"].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.classList.toggle("is-frost", isFrost);
      el.classList.toggle("is-wet", isWet);
    });

    if ($("chip-in")) $("chip-in").innerHTML = `🏠 Dom: <strong>${fmt(inT, 1, "°C")} / ${fmt(inH, 0, "%")}</strong>`;
    if ($("chip-bat")) {
      const bStr = batOut !== null ? `${Math.round(batOut)}%` : batCon !== null ? `${Math.round(batCon)}%` : "OK";
      $("chip-bat").innerHTML = `🔋 Stacja: <strong>${bStr}</strong>`;
    }

    const thresh = Number(this._config.gust_alert_threshold) || 40;
    const windAlert = gust >= thresh || scene.id === "storm";
    const isl = $("island");
    if (isl) {
      isl.style.setProperty("--isl-col", windAlert ? "#f43f5e" : scene.color);
      isl.style.setProperty("--isl-glow", windAlert ? "rgba(244,63,94,0.38)" : "rgba(56,189,248,0.28)");
    }
    const pvStr = scene.sky?.pvKw !== null && scene.sky?.pvKw !== undefined ? `${scene.sky.pvKw.toFixed(1)} kW` : `${fmt(solar, 0, " W/m²")}`;
    $("isl-title").textContent = windAlert
      ? `⚠️ Silny wiatr (${Math.round(gust)} km/h) · Ochrona rolet Somfy!`
      : `${scene.label} · ${fmt(temp, 1, "°C")} · ${pvStr}`;
    $("isl-blinds").textContent = windAlert ? "⚠️ Zwiń rolety!" : "Bezpieczne";
    $("isl-blinds").style.color = windAlert ? "#fda4af" : "#6ee7b7";
    $("isl-pv").textContent = scene.sky?.isNight ? "Noc (0 kW)" : pvStr;
    $("isl-pv").style.color = scene.sky?.isNight ? "#94a3b8" : "#fde047";
    const ph = auroraMoonPhase();
    const moonName = ph < 0.06 || ph > 0.94 ? "Nów" : ph < 0.44 ? "Rośnie" : ph < 0.56 ? "Pełnia" : "Ubywa";
    $("isl-rain").textContent = rain > 0 ? `Pada ${fmt(rain, 1, " mm/h")}` : `Księżyc: ${moonName}`;
    $("isl-rain").style.color = rain > 0 ? "#60a5fa" : "#c7d2fe";

    if (this._lastScene !== scene.id) {
      this._lastScene = scene.id;
      $("v-scene-svg").innerHTML = WEATHER_SCENE_SVGS[scene.id] || WEATHER_SCENE_SVGS.partly;
    }
    $("v-cond").textContent = scene.label;
    const tCol = temp === null ? "#fff" : temp <= 0 ? "#67e8f9" : temp < 12 ? "#38bdf8" : temp < 24 ? "#34d399" : "#fb923c";
    $("v-out-t").textContent = fmt(temp, 1, " °C");
    $("v-out-t").style.color = tCol;
    $("v-app-t").innerHTML = `Odczuwalna: <strong>${fmt(app, 1, "°C")}</strong> · Punkt rosy: <strong>${fmt(dew, 1, "°C")}</strong>`;
    $("v-hum").textContent = fmt(hum, 0, "%");
    $("v-rain-d").textContent = fmt(rainD, 1, " mm");
    $("v-chill").textContent = fmt(chill, 1, "°C");

    $("v-wind-top").textContent = `${fmt(wind, 1, " km/h")} ${bearing ? `· ${bearing}` : ""}`;
    $("v-gust").textContent = fmt(gust, 1, " km/h");
    $("w-needle").setAttribute("transform", `rotate(${dir} 100 100)`);
    const rotor = $("w-rotor");
    const wSpd = Math.max(wind, gust * 0.65);
    if (wSpd > 0.5) {
      rotor.classList.remove("rotor-stop");
      rotor.style.setProperty("--spin", `${Math.max(0.32, 6 / Math.max(1, wSpd / 5)).toFixed(2)}s`);
    } else {
      rotor.classList.add("rotor-stop");
    }

    $("v-baro").textContent = fmt(baro, 0, " hPa");
    $("v-solar").textContent = scene.sky?.pvKw !== null && scene.sky?.pvKw !== undefined
      ? `${scene.sky.pvKw.toFixed(1)} kW (${fmt(solar, 0, " W/m²")})`
      : fmt(solar, 0, " W/m²");
    const pvPct = scene.sky?.isNight ? 0 : scene.sky?.cloudPct !== null ? Math.max(4, 100 - scene.sky.cloudPct) : Math.min(100, Math.round((solar / 850) * 100));
    $("v-pv-bar").style.width = `${pvPct}%`;
    const uvTxt = uv < 3 ? "Niski" : uv < 6 ? "Umiark." : uv < 8 ? "Wysoki" : "B. wysoki";
    $("v-uv").textContent = `UV: ${fmt(uv, 1)} (${uvTxt})`;
    $("v-cloud").textContent = scene.sky?.isNight ? "Noc · Orion" : scene.sky?.cloudPct !== null ? `Zachm. ~${scene.sky.cloudPct}%` : "—";
    $("v-rain-r").textContent = fmt(rain, 1, " mm/h");
    $("v-rain-w").textContent = fmt(rainW, 1, " mm");
    $("v-rain-m").textContent = fmt(rainM, 1, " mm");
  }
}

class AuroraWeatherHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Tytuł karty
          <input id="title" type="text" value="${this._config.title || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Prefiks encji stacji pogodowej
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "weather_station_sws_12500_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Encja mocy PV (opcjonalnie, do korelacji zachmurzenia — np. sensor.solax_pv_power_total)
          <input id="pv_power_entity" type="text" value="${this._config.pv_power_entity || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Moc szczytowa instalacji PV (kWp)
          <input id="pv_peak_kw" type="number" step="0.5" value="${this._config.pv_peak_kw || 10}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Próg alertu porywów wiatru (km/h)
          <input id="gust_alert_threshold" type="number" value="${this._config.gust_alert_threshold || 40}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
      </div>
    `;
    ["title", "entity_prefix", "pv_power_entity", "pv_peak_kw", "gust_alert_threshold"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        const val = key === "gust_alert_threshold" || key === "pv_peak_kw" ? Number(ev.target.value) : ev.target.value;
        this._config = { ...this._config, [key]: val };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 5. CARD 4: custom:aurora-weather-analytics-card
 * Multi-Period Weather Statistics (24h / 7d / 30d / 12m), Extremes & PV/Cloud Insights
 * ============================================================================ */
class AuroraWeatherAnalyticsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._period = "week";
    this._lastFetch = 0;
    this._rendered = false;
  }

  static getConfigElement() {
    return document.createElement("aurora-weather-analytics-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Statystyki i Ekstrema Pogodowe",
      entity_prefix: "weather_station_sws_12500_",
      pv_power_entity: "",
      pv_peak_kw: 10,
      default_period: "week",
    };
  }

  setConfig(config) {
    this._config = {
      title: "Statystyki i Ekstrema Pogodowe",
      entity_prefix: "weather_station_sws_12500_",
      pv_power_entity: "",
      pv_peak_kw: 10,
      default_period: "week",
      ...config,
    };
    this._period = this._config.default_period || "week";
    this._entities = {
      ...defaultWeatherEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._refreshPeriod();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateLiveInsights();
    if (first || Date.now() - this._lastFetch > 300000) {
      this._refreshPeriod();
    }
  }

  getCardSize() {
    return 8;
  }

  _renderSkeleton() {
    this._rendered = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        ha-card {
          background: linear-gradient(165deg, #080d18 0%, #0d1526 100%) !important;
          border: 1px solid rgba(255,255,255,0.09) !important;
          border-radius: 26px !important;
          box-shadow: 0 20px 55px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.09) !important;
          padding: 18px;
          color: #f8fafc;
        }
        .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
        .title { font-size: 16px; font-weight: 700; margin: 0; color: #fff; }
        .sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 14px; background: rgba(15,23,42,0.9); border: 1px solid rgba(255,255,255,0.1); }
        .tab {
          cursor: pointer; border: 1px solid transparent; background: transparent; color: #cbd5e1;
          font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 10px; transition: all 0.2s;
        }
        .tab.active { background: rgba(56,189,248,0.22); border-color: rgba(56,189,248,0.45); color: #7dd3fc; }
        .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 16px; }
        .tile {
          background: linear-gradient(155deg, rgba(255,255,255,0.05), rgba(15,23,42,0.7));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 12px;
        }
        .k-lbl { font-size: 12px; color: #94a3b8; }
        .k-val { font-size: 19px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
        .k-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }
        .charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; margin-bottom: 14px; }
        .chart-box {
          background: linear-gradient(155deg, rgba(255,255,255,0.04), rgba(15,23,42,0.68));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 14px;
        }
        .c-title { font-size: 13px; font-weight: 700; color: #fff; margin: 0 0 2px; }
        .c-sub { font-size: 11px; color: #94a3b8; margin-bottom: 8px; }
        .svg-scroll { width: 100%; overflow-x: auto; }
        svg { width: 100%; min-width: 340px; height: auto; display: block; }
        .insights { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; }
        .ins-chip {
          background: rgba(15,23,42,0.82); border: 1px solid rgba(255,255,255,0.09);
          border-radius: 14px; padding: 10px 12px; font-size: 12px;
        }
        .ins-chip strong { display: block; margin-top: 3px; font-size: 13px; }
      </style>

      <ha-card>
        <div class="head">
          <div>
            <h2 class="title">${this._config.title}</h2>
            <div class="sub">Ekstrema temperatur, porywy wiatru, opady, ciśnienie i korelacja PV (Recorder HA)</div>
          </div>
          <div class="tabs">
            <button class="tab" data-p="day">Dzień (24h)</button>
            <button class="tab" data-p="week">Tydzień (7d)</button>
            <button class="tab" data-p="month">Miesiąc (30d)</button>
            <button class="tab" data-p="year">Rok (12m)</button>
          </div>
        </div>

        <div class="kpis">
          <div class="tile"><div class="k-lbl">Temp. Min / Max</div><div class="k-val" id="w-tminmax" style="color:#7dd3fc">—</div><div class="k-sub" id="w-tmean">Średnia: —</div></div>
          <div class="tile"><div class="k-lbl">Rekord porywów</div><div class="k-val" id="w-gmax" style="color:#f43f5e">—</div><div class="k-sub" id="w-wmean">Śr. wiatr: —</div></div>
          <div class="tile"><div class="k-lbl">Suma opadów</div><div class="k-val" id="w-rsum" style="color:#60a5fa">—</div><div class="k-sub" id="w-ryear">Rok łącznie: —</div></div>
          <div class="tile"><div class="k-lbl">Maks. Słońce / UV</div><div class="k-val" id="w-smax" style="color:#fde047">—</div><div class="k-sub" id="w-umax">Maks. UV: —</div></div>
          <div class="tile"><div class="k-lbl">Ciśnienie Min / Max</div><div class="k-val" id="w-pminmax" style="color:#a5b4fc">—</div><div class="k-sub" id="w-pamp">Amplituda: —</div></div>
        </div>

        <div class="charts">
          <div class="chart-box">
            <h3 class="c-title" id="wc1-title">Zakres temperatur (Min / Śr / Max)</h3>
            <div class="c-sub">Pasma temperatur zewnętrznych (°C) z długoterminowych statystyk HA</div>
            <div class="svg-scroll"><svg id="svg-w-temp" viewBox="0 0 520 195"></svg></div>
          </div>
          <div class="chart-box">
            <h3 class="c-title">Maksymalne porywy wiatru i nasłonecznienie</h3>
            <div class="c-sub">Słupki: porywy (czerw./turkus.) • Linia: szczyt W/m² (złota)</div>
            <div class="svg-scroll"><svg id="svg-w-wind" viewBox="0 0 520 195"></svg></div>
          </div>
        </div>

        <div class="insights">
          <div class="ins-chip"><span style="color:#94a3b8">Ryzyko przymrozku / lodu</span><strong id="ins-frost">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Korelacja PV ↔ Zachmurzenie</span><strong id="ins-pv">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Komfort / Punkt rosy</span><strong id="ins-dew">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Wskazówka Hydrawise</span><strong id="ins-hydro">—</strong></div>
        </div>
      </ha-card>
    `;

    this.shadowRoot.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._period = btn.dataset.p;
        this._updateTabs();
        this._refreshPeriod();
      });
    });
    this._updateTabs();
  }

  _updateTabs() {
    this.shadowRoot.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.p === this._period);
    });
  }

  _updateLiveInsights() {
    if (!this._hass) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const t = numState(h, e.outside_temperature);
    const dew = numState(h, e.dew_point);
    const hum = numState(h, e.outside_humidity);
    const rain = numState(h, e.rain, 0);
    const rainD = numState(h, e.daily_precipitation, 0);
    const rainW = numState(h, e.weekly_precipitation, 0);
    const rainY = numState(h, e.yearly_precipitation, 0);
    const solar = numState(h, e.solar_irradiance, 0);

    $("w-ryear").textContent = `Rok: ${fmt(rainY, 0, " mm")} · Tydz.: ${fmt(rainW, 1, " mm")}`;

    // Frost risk
    if (t === null) $("ins-frost").textContent = "Brak danych";
    else if (t <= 0) { $("ins-frost").textContent = `Mróz (${t.toFixed(1)}°C) — ślisko!`; $("ins-frost").style.color = "#60a5fa"; }
    else if (t <= 3) { $("ins-frost").textContent = `Ryzyko przymrozku (${t.toFixed(1)}°C)`; $("ins-frost").style.color = "#fbbf24"; }
    else { $("ins-frost").textContent = "Brak ryzyka przymrozku"; $("ins-frost").style.color = "#34d399"; }

    // PV <-> Cloud correlation
    const pvEnt = this._config.pv_power_entity;
    if (pvEnt && h.states[pvEnt]) {
      const raw = parseFloat(h.states[pvEnt].state);
      const unit = (h.states[pvEnt].attributes && h.states[pvEnt].attributes.unit_of_measurement) || "W";
      const pvKw = Number.isFinite(raw) ? (unit.toLowerCase() === "w" ? raw / 1000 : raw) : 0;
      const peak = Number(this._config.pv_peak_kw) || 10;
      const pct = Math.min(100, Math.round((pvKw / peak) * 100));
      $("ins-pv").textContent = `PV ${pvKw.toFixed(1)} kW (${pct}%) · ${fmt(solar, 0, " W/m²")}`;
      $("ins-pv").style.color = pct > 50 ? "#fde047" : "#38bdf8";
    } else {
      $("ins-pv").textContent = solar > 400 ? `Bezchmurnie (${fmt(solar, 0, " W/m²")})` : `SWS: ${fmt(solar, 0, " W/m²")} (dodaj pv_power_entity)`;
      $("ins-pv").style.color = "#cbd5e1";
    }

    // Comfort / Dew point
    if (dew !== null && t !== null) {
      const spread = t - dew;
      $("ins-dew").textContent = spread <= 1.5 ? `Mgła / kondensacja (Δ ${spread.toFixed(1)}°C)` : `Punkt rosy ${dew.toFixed(1)}°C · ${fmt(hum, 0, "%")}`;
      $("ins-dew").style.color = spread <= 1.5 ? "#fbbf24" : "#7dd3fc";
    }

    // Hydrawise irrigation hint
    if (rain > 0 || rainD >= 8) {
      $("ins-hydro").textContent = `Wstrzymaj podlewanie (dziś ${fmt(rainD, 1, " mm")})`;
      $("ins-hydro").style.color = "#60a5fa";
    } else if (t !== null && t <= 2) {
      $("ins-hydro").textContent = "Zbyt zimno na podlewanie";
      $("ins-hydro").style.color = "#93c5fd";
    } else {
      $("ins-hydro").textContent = `Optymalnie (opad 7d: ${fmt(rainW, 1, " mm")})`;
      $("ins-hydro").style.color = "#34d399";
    }
  }

  async _refreshPeriod() {
    if (!this._hass || !this._hass.callWS) return;
    this._lastFetch = Date.now();
    const e = this._entities;
    const now = new Date();
    const cfg = {
      day:   { ms: 24 * 3600e3,       wsPeriod: "hour",  title: "Temperatury — Ostatnie 24h" },
      week:  { ms: 7 * 24 * 3600e3,   wsPeriod: "day",   title: "Temperatury — Ostatnie 7 dni" },
      month: { ms: 30 * 24 * 3600e3,  wsPeriod: "day",   title: "Temperatury — Ostatnie 30 dni" },
      year:  { ms: 365 * 24 * 3600e3, wsPeriod: "month", title: "Temperatury — Ostatnie 12 miesięcy" },
    }[this._period];

    this.shadowRoot.getElementById("wc1-title").textContent = cfg.title;
    const start = new Date(now.getTime() - cfg.ms);
    let data = {};
    try {
      data = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: start.toISOString(),
        end_time: now.toISOString(),
        statistic_ids: [
          e.outside_temperature,
          e.wind_gust,
          e.wind_speed,
          e.barometric_pressure,
          e.solar_irradiance,
          e.uv_index,
          e.daily_precipitation,
        ],
        period: cfg.wsPeriod,
      });
    } catch (err) {
      console.warn("aurora-weather-analytics-card: fetch error", err);
    }

    const $ = (id) => this.shadowRoot.getElementById(id);
    const tArr = data[e.outside_temperature] || [];
    const gArr = data[e.wind_gust] || [];
    const wArr = data[e.wind_speed] || [];
    const pArr = data[e.barometric_pressure] || [];
    const sArr = data[e.solar_irradiance] || [];
    const uArr = data[e.uv_index] || [];

    const mins = tArr.map((x) => x.min).filter((v) => typeof v === "number");
    const maxs = tArr.map((x) => x.max).filter((v) => typeof v === "number");
    const means = tArr.map((x) => x.mean).filter((v) => typeof v === "number");
    const tMin = mins.length ? Math.min(...mins) : null;
    const tMax = maxs.length ? Math.max(...maxs) : null;
    const tMean = means.length ? means.reduce((a, b) => a + b, 0) / means.length : null;
    $("w-tminmax").textContent = tMin !== null && tMax !== null ? `${tMin.toFixed(1)}° / ${tMax.toFixed(1)}°` : "—";
    $("w-tmean").textContent = `Średnia: ${fmt(tMean, 1, "°C")}`;

    const gMaxs = gArr.map((x) => x.max).filter((v) => typeof v === "number");
    const wMeans = wArr.map((x) => x.mean).filter((v) => typeof v === "number");
    $("w-gmax").textContent = gMaxs.length ? `${Math.max(...gMaxs).toFixed(1)}` : "—";
    $("w-wmean").textContent = `Śr. wiatr: ${wMeans.length ? (wMeans.reduce((a, b) => a + b, 0) / wMeans.length).toFixed(1) : "—"}`;

    const rainFallback = this._period === "day" ? numState(this._hass, e.daily_precipitation, 0)
      : this._period === "week" ? numState(this._hass, e.weekly_precipitation, 0)
      : this._period === "month" ? numState(this._hass, e.monthly_precipitation, 0)
      : numState(this._hass, e.yearly_precipitation, 0);
    $("w-rsum").textContent = fmt(rainFallback, 1, " mm");

    const sMaxs = sArr.map((x) => x.max).filter((v) => typeof v === "number");
    const uMaxs = uArr.map((x) => x.max).filter((v) => typeof v === "number");
    $("w-smax").textContent = sMaxs.length ? `${Math.round(Math.max(...sMaxs))} W/m²` : "—";
    $("w-umax").textContent = `Maks. UV: ${uMaxs.length ? Math.max(...uMaxs).toFixed(1) : "—"}`;

    const pMins = pArr.map((x) => x.min).filter((v) => typeof v === "number");
    const pMaxs = pArr.map((x) => x.max).filter((v) => typeof v === "number");
    if (pMins.length && pMaxs.length) {
      const pMn = Math.min(...pMins), pMx = Math.max(...pMaxs);
      $("w-pminmax").textContent = `${Math.round(pMn)} / ${Math.round(pMx)}`;
      $("w-pamp").textContent = `Amplituda: ${(pMx - pMn).toFixed(1)} hPa`;
    } else {
      $("w-pminmax").textContent = "—";
    }

    this._drawTempChart(tArr.slice(-14), cfg.wsPeriod);
    this._drawWindSolarChart(gArr.slice(-14), sArr.slice(-14), cfg.wsPeriod);
  }

  _drawTempChart(rows, wsPeriod) {
    const svg = this.shadowRoot.getElementById("svg-w-temp");
    if (!rows.length) {
      svg.innerHTML = `<text x="260" y="100" text-anchor="middle" font-size="12" fill="#94a3b8">Brak historii temperatur w Recorderze dla tego okresu.</text>`;
      return;
    }
    const W = 520, H = 195, padL = 34, padR = 16, padT = 18, padB = 26;
    const cW = W - padL - padR, cH = H - padT - padB;
    const allV = rows.flatMap((r) => [r.min, r.max, r.mean]).filter((v) => typeof v === "number");
    const minV = Math.floor(Math.min(...allV) - 2);
    const maxV = Math.ceil(Math.max(...allV) + 2);
    const span = Math.max(4, maxV - minV);
    const yOf = (v) => padT + cH - ((v - minV) / span) * cH;
    const step = cW / rows.length;

    let out = "";
    for (let g = 0; g <= 3; g++) {
      const val = maxV - (span / 3) * g;
      const y = yOf(val);
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="4" y="${y + 4}" font-size="10" fill="#64748b">${val.toFixed(0)}°</text>`;
    }

    const meanPts = [];
    rows.forEach((r, i) => {
      const cx = padL + step * i + step / 2;
      if (typeof r.min === "number" && typeof r.max === "number") {
        const yTop = yOf(r.max), yBot = yOf(r.min);
        out += `<rect x="${cx - 6}" y="${yTop}" width="12" height="${Math.max(4, yBot - yTop)}" rx="6" fill="#38bdf8" fill-opacity="0.35" stroke="#38bdf8" stroke-opacity="0.65"/>`;
      }
      if (typeof r.mean === "number") meanPts.push({ x: cx, y: yOf(r.mean) });
      const dt = new Date(r.start);
      const lbl = wsPeriod === "hour" ? `${dt.getHours()}h` : wsPeriod === "month" ? dt.toLocaleDateString("pl-PL", { month: "short" }) : `${dt.getDate()}.${dt.getMonth() + 1}`;
      out += `<text x="${cx}" y="${H - 7}" text-anchor="middle" font-size="10" fill="#94a3b8">${lbl}</text>`;
    });

    if (meanPts.length > 1) {
      const d = meanPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    svg.innerHTML = out;
  }

  _drawWindSolarChart(gRows, sRows, wsPeriod) {
    const svg = this.shadowRoot.getElementById("svg-w-wind");
    if (!gRows.length && !sRows.length) {
      svg.innerHTML = `<text x="260" y="100" text-anchor="middle" font-size="12" fill="#94a3b8">Brak historii wiatru / słońca w Recorderze.</text>`;
      return;
    }
    const W = 520, H = 195, padL = 30, padR = 32, padT = 18, padB = 26;
    const cW = W - padL - padR, cH = H - padT - padB;
    const n = Math.max(gRows.length, sRows.length);
    const maxG = Math.max(...gRows.map((x) => x.max || 0), 40) * 1.1;
    const maxS = Math.max(...sRows.map((x) => x.max || 0), 300) * 1.1;
    const step = cW / n;
    const barW = Math.min(20, step * 0.5);

    let out = "";
    const sPts = [];
    for (let i = 0; i < n; i++) {
      const cx = padL + step * i + step / 2;
      const g = gRows[i];
      if (g && typeof g.max === "number") {
        const bh = (g.max / maxG) * cH;
        const col = g.max >= 40 ? "#f43f5e" : "#2dd4bf";
        out += `<rect x="${cx - barW / 2}" y="${padT + cH - bh}" width="${barW}" height="${bh}" rx="4" fill="${col}" fill-opacity="0.72"/>`;
      }
      const s = sRows[i];
      if (s && typeof s.max === "number") {
        sPts.push({ x: cx, y: padT + cH - (s.max / maxS) * cH });
      }
      const ts = (g && g.start) || (s && s.start);
      if (ts) {
        const dt = new Date(ts);
        const lbl = wsPeriod === "hour" ? `${dt.getHours()}h` : wsPeriod === "month" ? dt.toLocaleDateString("pl-PL", { month: "short" }) : `${dt.getDate()}.${dt.getMonth() + 1}`;
        out += `<text x="${cx}" y="${H - 7}" text-anchor="middle" font-size="10" fill="#94a3b8">${lbl}</text>`;
      }
    }
    if (sPts.length > 1) {
      const d = sPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    svg.innerHTML = out;
  }
}

class AuroraWeatherAnalyticsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Tytuł karty
          <input id="title" type="text" value="${this._config.title || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Prefiks encji stacji pogodowej
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "weather_station_sws_12500_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Encja mocy PV (opcjonalnie, np. sensor.solax_pv_power_total)
          <input id="pv_power_entity" type="text" value="${this._config.pv_power_entity || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">
          Domyślny okres
          <select id="default_period" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);">
            <option value="day" ${this._config.default_period === "day" ? "selected" : ""}>Dzień (24h)</option>
            <option value="week" ${this._config.default_period === "week" ? "selected" : ""}>Tydzień (7d)</option>
            <option value="month" ${this._config.default_period === "month" ? "selected" : ""}>Miesiąc (30d)</option>
            <option value="year" ${this._config.default_period === "year" ? "selected" : ""}>Rok (12m)</option>
          </select>
        </label>
      </div>
    `;
    ["title", "entity_prefix", "pv_power_entity", "default_period"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 6. CARD 5: custom:aurora-solax-hub-card
 * SolaX X3 Hybrid G4 + Triple Power T30 Realistic 2.5D Hardware Hub
 * + Live Stiebel Eltron LWZ Heat Pump Energy Consumption Integration
 * ============================================================================ */
function defaultSolaxEntities(cfg = {}) {
  const inv = cfg.inverter_id || "h34t10h7309001";
  const bat = cfg.battery_id || "tp30ah806ad132";
  const plant = cfg.plant_id || "1556702531429089282";
  const lwz = cfg.lwz_prefix !== undefined ? cfg.lwz_prefix : "kotlownia_stiebel_eltron_lwz_x04_sol_";
  const wxp = cfg.weather_prefix || "weather_station_sws_12500_";
  return {
    pv_total: `sensor.system_solax_developer_mppttotal_input_power_device_${inv}`,
    mppt1: `sensor.system_solax_developer_mppt_map_mppt1_power_device_${inv}`,
    mppt2: `sensor.system_solax_developer_mppt_map_mppt2_power_device_${inv}`,
    ac_power: "sensor.system_solax_developer_system_ac_power_solax",
    house_load: cfg.house_load || "",
    grid_power: `sensor.system_solax_developer_grid_power_device_${inv}`,
    inv_status: `sensor.system_solax_developer_device_status_device_${inv}`,
    inv_temp: `sensor.system_solax_developer_inverter_temperature_device_${inv}`,
    inv_eff: "sensor.system_solax_developer_system_efficiency_solax",
    ac_p1: `sensor.system_solax_developer_ac_power1_device_${inv}`,
    ac_p2: `sensor.system_solax_developer_ac_power2_device_${inv}`,
    ac_p3: `sensor.system_solax_developer_ac_power3_device_${inv}`,
    ac_v1: `sensor.system_solax_developer_ac_voltage1_device_${inv}`,
    ac_v2: `sensor.system_solax_developer_ac_voltage2_device_${inv}`,
    ac_v3: `sensor.system_solax_developer_ac_voltage3_device_${inv}`,
    ac_freq: `sensor.system_solax_developer_ac_frequency1_device_${inv}`,
    bat_soc: `sensor.system_solax_developer_battery_soc_device_${bat}`,
    bat_power: `sensor.system_solax_developer_charge_discharge_power_device_${bat}`,
    bat_rem: `sensor.system_solax_developer_battery_remainings_device_${bat}`,
    bat_temp: `sensor.system_solax_developer_battery_temperature_device_${bat}`,
    bat_cycles: `sensor.system_solax_developer_battery_cycle_times_device_${bat}`,
    daily_yield: `sensor.system_solax_developer_plant_${plant}_daily_yield`,
    month_yield: `sensor.system_solax_developer_plant_${plant}_month_pv_generation`,
    year_earnings: `sensor.system_solax_developer_plant_${plant}_year_earnings`,
    daily_import: `sensor.system_solax_developer_plant_${plant}_daily_imported`,
    daily_export: `sensor.system_solax_developer_plant_${plant}_daily_exported`,
    // Heat pump energy correlation (Stiebel Eltron LWZ)
    hp_consumed_co_today: lwz ? `sensor.${lwz}consumed_heating_today` : "",
    hp_consumed_cwu_today: lwz ? `sensor.${lwz}consumed_water_heating_today` : "",
    hp_consumed_co: lwz ? `sensor.${lwz}consumed_heating` : "",
    hp_consumed_co_total: lwz ? `sensor.${lwz}consumed_heating_total` : "",
    hp_consumed_cwu: lwz ? `sensor.${lwz}consumed_water_heating` : "",
    hp_consumed_cwu_total: lwz ? `sensor.${lwz}consumed_water_heating_total` : "",
    hp_compressor: lwz ? `binary_sensor.${lwz}compressor_on` : "",
    hp_freq: lwz ? `sensor.${lwz}compressor_speed` : "",
    // Live weather sky correlation (Sencor SWS 12500)
    weather_entity: cfg.weather_entity || "weather.dom",
    wx_temp: `sensor.${wxp}outside_temperature`,
    wx_rain: `sensor.${wxp}rain_rate`,
  };
}

class AuroraSolaxHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._variant = "cinema";
    this._wxMode = "sun";
    this._raf = null;
    this._lastFrame = 0;
    this._lightning = 0;
    this._histCache = null;
    this._histTs = 0;
    this._histFetching = false;
    this._lwzCache = {};
    this._lastLwzIds = null;
    this._lastLivePv = 0;
    this._lastLiveHm = 0;
    this._onVisChange = () => {
      if (document.hidden) this._stopCanvas();
      else this._startCanvas();
    };
    this._onResize = () => this._resizeCanvas();
  }

  static getConfigElement() {
    return document.createElement("aurora-solax-hub-card-editor");
  }

  static getStubConfig() {
    return {
      title: "SolaX X3 Hybrid + TP30",
      inverter_id: "h34t10h7309001",
      battery_id: "tp30ah806ad132",
      plant_id: "1556702531429089282",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#solax-diag",
      pv_peak_w: 10000,
      default_view: "cinema",
      weather_entity: "weather.dom",
      show_header: true,
    };
  }

  setConfig(config) {
    this._config = {
      title: "SolaX X3 Hybrid + TP30",
      inverter_id: "h34t10h7309001",
      battery_id: "tp30ah806ad132",
      plant_id: "1556702531429089282",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#solax-diag",
      pv_peak_w: 10000,
      default_view: "cinema",
      weather_entity: "weather.dom",
      show_header: true,
      ...config,
    };
    this._entities = {
      ...defaultSolaxEntities(this._config),
      ...(this._config.entities || {}),
    };
    this._lwzCache = {};
    this._lastLwzIds = null;
    this._storageKey = `aurora_solax_variant_${this._config.inverter_id || "default"}`;
    let saved = null;
    try { saved = localStorage.getItem(this._storageKey); } catch (_) {}
    const valid = ["cinema", "cockpit", "house"];
    this._variant = valid.includes(saved)
      ? saved
      : (valid.includes(this._config.default_view) ? this._config.default_view : "cinema");

    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateValues();
    if (this._lastLwzIds) {
      fetchLwzRecorderToday(hass, this._lastLwzIds, this._lwzCache, () => this._updateValues());
    }
    this._maybeFetchHistory();
  }

  connectedCallback() {
    document.addEventListener("visibilitychange", this._onVisChange);
    window.addEventListener("resize", this._onResize);
    if (this._rendered) this._startCanvas();
  }

  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisChange);
    window.removeEventListener("resize", this._onResize);
    this._stopCanvas();
  }

  getCardSize() {
    return 8;
  }

  _setVariant(v) {
    if (!["cinema", "cockpit", "house"].includes(v)) return;
    this._variant = v;
    try { localStorage.setItem(this._storageKey, v); } catch (_) {}
    this.shadowRoot.querySelectorAll(".v-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.v === v);
    });
    this.shadowRoot.querySelectorAll(".v-pane").forEach((p) => {
      p.classList.toggle("active", p.dataset.pane === v);
    });
    setTimeout(() => this._resizeCanvas(), 30);
  }

  _initParticles() {
    this._stars = Array.from({ length: 64 }, () => ({
      x: Math.random(), y: Math.random() * 0.65, r: 0.5 + Math.random() * 1.4, ph: Math.random() * 6.28,
    }));
    this._clouds = Array.from({ length: 7 }, (_, i) => ({
      x: i * 0.2, y: 0.08 + (i % 3) * 0.08, rx: 115 + (i % 4) * 42, sp: 0.00014 + (i % 3) * 0.00008,
    }));
    this._rain = Array.from({ length: 78 }, () => ({
      x: Math.random(), y: Math.random(), len: 10 + Math.random() * 14, sp: 0.012 + Math.random() * 0.011,
    }));
    this._snow = Array.from({ length: 58 }, () => ({
      x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 3.0, sp: 0.0012 + Math.random() * 0.002, ph: Math.random() * 6.28,
    }));
    this._motes = Array.from({ length: 24 }, () => ({
      x: Math.random(), y: Math.random(), sp: 0.00038 + Math.random() * 0.00048, r: 1.1 + Math.random() * 1.7,
    }));
    this._orion = {
      betelgeuse: [0.68, 0.14, 2.6, "#fdba74"],
      bellatrix:  [0.76, 0.16, 2.0, "#e0f2fe"],
      mintaka:    [0.74, 0.27, 1.8, "#e0f2fe"],
      alnilam:    [0.72, 0.28, 2.0, "#ffffff"],
      alnitak:    [0.70, 0.29, 1.8, "#e0f2fe"],
      saiph:      [0.67, 0.40, 1.8, "#bae6fd"],
      rigel:      [0.77, 0.39, 2.6, "#93c5fd"],
    };
    this._orionLines = [
      ["betelgeuse", "bellatrix"], ["betelgeuse", "alnitak"], ["bellatrix", "mintaka"],
      ["mintaka", "alnilam"], ["alnilam", "alnitak"], ["alnitak", "saiph"], ["mintaka", "rigel"], ["saiph", "rigel"],
    ];
  }

  _resizeCanvas() {
    const c = this.shadowRoot.getElementById("sky-canvas");
    const card = this.shadowRoot.getElementById("card");
    if (!c || !card) return;
    const r = card.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    c.width = Math.round(r.width);
    c.height = Math.round(r.height);
  }

  _startCanvas() {
    if (this._raf || document.hidden) return;
    this._resizeCanvas();
    const tick = (ts) => {
      const minInterval = window.innerWidth < 768 ? 33 : 16;
      if (ts - this._lastFrame >= minInterval) {
        this._lastFrame = ts;
        this._drawSky(ts * 0.001);
      }
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  _stopCanvas() {
    if (this._raf) {
      cancelAnimationFrame(this._raf);
      this._raf = null;
    }
  }

  _drawSky(t) {
    const c = this.shadowRoot.getElementById("sky-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cw = c.width, ch = c.height;
    if (!cw || !ch) return;
    ctx.clearRect(0, 0, cw, ch);

    const mode = this._wxMode;
    const bg = ctx.createLinearGradient(0, 0, 0, ch);
    if (mode === "sun") {
      bg.addColorStop(0, "rgba(30, 58, 138, 0.42)");
      bg.addColorStop(0.5, "rgba(15, 23, 42, 0.30)");
      bg.addColorStop(1, "rgba(5, 9, 19, 0.78)");
    } else if (mode === "clouds") {
      bg.addColorStop(0, "rgba(51, 65, 85, 0.46)");
      bg.addColorStop(1, "rgba(5, 9, 19, 0.82)");
    } else if (mode === "rain") {
      bg.addColorStop(0, "rgba(15, 23, 42, 0.78)");
      bg.addColorStop(1, "rgba(4, 7, 15, 0.92)");
    } else if (mode === "snow") {
      bg.addColorStop(0, "rgba(30, 41, 59, 0.56)");
      bg.addColorStop(1, "rgba(7, 13, 28, 0.86)");
    } else {
      bg.addColorStop(0, "rgba(9, 13, 34, 0.76)");
      bg.addColorStop(1, "rgba(3, 6, 15, 0.94)");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    if (mode === "sun") {
      const sx = cw * 0.16, sy = ch * 0.12;
      const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, cw * 0.42);
      sg.addColorStop(0, "rgba(254, 240, 138, 0.36)");
      sg.addColorStop(0.28, "rgba(250, 204, 21, 0.15)");
      sg.addColorStop(1, "transparent");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, cw, ch);
      ctx.beginPath();
      ctx.arc(sx, sy, 16, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(254, 240, 138, 0.92)";
      ctx.fill();
      for (const m of this._motes) {
        m.y -= m.sp;
        if (m.y < 0) { m.y = 1; m.x = Math.random(); }
        ctx.beginPath();
        ctx.arc(m.x * cw, m.y * ch, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 224, 71, ${(0.12 + 0.16 * Math.sin(t * 2 + m.x * 9)).toFixed(2)})`;
        ctx.fill();
      }
    }

    if (mode === "clouds" || mode === "rain") {
      if (mode === "clouds") {
        const sx = cw * 0.22, sy = ch * 0.14;
        const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 120);
        sg.addColorStop(0, "rgba(254, 240, 138, 0.24)");
        sg.addColorStop(1, "transparent");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, cw, ch);
      }
      for (const cl of this._clouds) {
        cl.x = (cl.x + cl.sp) % 1.35;
        const cx = (cl.x - 0.17) * cw, cy = cl.y * ch;
        const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, cl.rx);
        cg.addColorStop(0, mode === "rain" ? "rgba(71, 85, 105, 0.34)" : "rgba(148, 163, 184, 0.22)");
        cg.addColorStop(1, "transparent");
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx, cy, cl.rx, cl.rx * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (mode === "rain") {
      ctx.strokeStyle = "rgba(147, 197, 253, 0.32)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const d of this._rain) {
        d.y += d.sp; d.x -= d.sp * 0.18;
        if (d.y > 1) { d.y = -0.05; d.x = Math.random() * 1.15; }
        const x = d.x * cw, y = d.y * ch;
        ctx.moveTo(x, y); ctx.lineTo(x - 3, y + d.len);
      }
      ctx.stroke();
      if (Math.random() < 0.003) this._lightning = 0.24;
      if (this._lightning > 0.01) {
        ctx.fillStyle = `rgba(224, 242, 254, ${this._lightning.toFixed(3)})`;
        ctx.fillRect(0, 0, cw, ch);
        this._lightning *= 0.86;
      }
    }

    if (mode === "snow") {
      for (const f of this._snow) {
        f.y += f.sp;
        f.x += Math.sin(t + f.ph) * 0.0004;
        if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
        ctx.beginPath();
        ctx.arc(f.x * cw, f.y * ch, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.r > 2.6 ? 0.35 : 0.65})`;
        ctx.fill();
      }
    }

    if (mode === "night") {
      for (const s of this._stars) {
        const a = 0.22 + 0.62 * (0.5 + 0.5 * Math.sin(t * 1.7 + s.ph));
        ctx.beginPath();
        ctx.arc(s.x * cw, s.y * ch, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(2)})`;
        ctx.fill();
      }
      // Orion Constellation + M42 Nebula
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [a, b] of this._orionLines) {
        ctx.moveTo(this._orion[a][0] * cw, this._orion[a][1] * ch);
        ctx.lineTo(this._orion[b][0] * cw, this._orion[b][1] * ch);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const neb = ctx.createRadialGradient(0.72 * cw, 0.33 * ch, 1, 0.72 * cw, 0.33 * ch, 13);
      neb.addColorStop(0, "rgba(244, 114, 182, 0.34)");
      neb.addColorStop(1, "transparent");
      ctx.fillStyle = neb;
      ctx.beginPath(); ctx.arc(0.72 * cw, 0.33 * ch, 13, 0, Math.PI * 2); ctx.fill();
      for (const k in this._orion) {
        const [ox, oy, r, col] = this._orion[k];
        ctx.beginPath(); ctx.arc(ox * cw, oy * ch, r, 0, Math.PI * 2);
        ctx.fillStyle = col; ctx.fill();
      }
      ctx.restore();

      // Astronomical Moon Phase
      const mp = typeof auroraMoonPhase === "function" ? auroraMoonPhase() : { illum: 0.68, waxing: true };
      const mx = cw * 0.88, my = ch * 0.14, mr = 14;
      const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 48);
      mg.addColorStop(0, "rgba(199, 210, 254, 0.30)");
      mg.addColorStop(1, "transparent");
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 48, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fillStyle = "#e0e7ff"; ctx.fill();
      if (mp.illum < 0.96) {
        const shift = (mp.waxing ? -1 : 1) * (mr * (0.25 + mp.illum * 1.15));
        ctx.beginPath(); ctx.arc(mx + shift, my - 1, mr * 0.96, 0, Math.PI * 2);
        ctx.fillStyle = "#080d22"; ctx.fill();
      }
    }
  }

  async _maybeFetchHistory() {
    if (!this._hass || this._histFetching) return;
    if (Date.now() - this._histTs < 15 * 60 * 1000 && this._histCache) return;
    const e = this._entities;
    const histIds = [e.pv_total, e.house_load || "", e.ac_power, e.grid_power].filter(Boolean);
    if (!histIds.length || !e.pv_total) return;
    this._histFetching = true;
    try {
      const start = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      const url = `history/period/${encodeURIComponent(start)}?filter_entity_id=${encodeURIComponent(histIds.join(","))}&minimal_response&no_attributes`;
      const res = await this._hass.callApi("GET", url);
      if (Array.isArray(res) && res.length) {
        const tNow = Date.now();
        const t0 = tNow - 24 * 3600 * 1000;
        const buckets = Array.from({ length: 12 }, (_, i) => ({
          ts: tNow - (11 - i) * 2 * 3600 * 1000,
          pvSum: 0, pvN: 0,
          hmSum: 0, hmN: 0,
          acSum: 0, acN: 0,
          grSum: 0, grN: 0,
        }));
        const hmUnit = e.house_load ? String(this._hass.states[e.house_load]?.attributes?.unit_of_measurement || "").trim() : "";
        for (const series of res) {
          if (!Array.isArray(series) || !series.length) continue;
          const eid = series[0].entity_id;
          for (const pt of series) {
            const v = parseFloat(pt.state);
            if (!Number.isFinite(v)) continue;
            const t = new Date(pt.last_changed || pt.last_updated).getTime();
            const idx = Math.max(0, Math.min(11, Math.floor(((t - t0) / (24 * 3600 * 1000)) * 12)));
            if (eid === e.pv_total) { buckets[idx].pvSum += v; buckets[idx].pvN++; }
            else if (e.house_load && eid === e.house_load) { buckets[idx].hmSum += (hmUnit === "kW" ? v * 1000 : v); buckets[idx].hmN++; }
            else if (eid === e.ac_power) { buckets[idx].acSum += v; buckets[idx].acN++; }
            else if (eid === e.grid_power) { buckets[idx].grSum += v; buckets[idx].grN++; }
          }
        }
        this._histCache = buckets.map((b) => {
          const avgAc = b.acN ? b.acSum / b.acN : 0;
          const avgGr = b.grN ? b.grSum / b.grN : 0;
          const avgHm = b.hmN ? b.hmSum / b.hmN : (b.acN || b.grN ? Math.max(0, avgAc - avgGr) : 0);
          return {
            h: new Date(b.ts).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
            pv: b.pvN ? b.pvSum / b.pvN : 0,
            ld: Math.max(0, avgHm),
          };
        });
        this._histTs = Date.now();
        this._renderSpline(this._lastLivePv, this._lastLiveHm);
      }
    } catch (_) {
      // Empty state rendered in _renderSpline
    } finally {
      this._histFetching = false;
    }
  }

  _buildSmoothPath(pts) {
    if (!pts.length) return "";
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i], p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  }

  _renderSpline(livePv = 0, liveLd = 0) {
    const svg = this.shadowRoot.getElementById("solax-spline");
    if (!svg) return;
    const peak = Number(this._config.pv_peak_w) || 10000;
    if (!this._histCache || !this._histCache.length) {
      svg.innerHTML = `<line x1="22" y1="72" x2="938" y2="72" stroke="rgba(148,163,184,0.18)"/><text x="480" y="48" text-anchor="middle" font-size="12" fill="#94a3b8">Ładowanie rzeczywistej 24h historii PV i obciążenia domu…</text>`;
      return;
    }
    const data = this._histCache.map((d, i, arr) =>
      i === arr.length - 1 && (livePv > 0 || liveLd > 0)
        ? { ...d, pv: livePv, ld: liveLd }
        : d
    );
    const maxV = Math.max(peak * 0.5, ...data.map((d) => Math.max(d.pv, d.ld)), 1000);
    const w = 960, h = 92, pL = 22, pR = 22, pT = 10, pB = 20;
    const baseY = h - pB;
    const pvPts = data.map((d, i) => ({
      x: pL + (i / (data.length - 1)) * (w - pL - pR),
      y: pT + (1 - Math.min(1, d.pv / maxV)) * (baseY - pT),
    }));
    const ldPts = data.map((d, i) => ({
      x: pL + (i / (data.length - 1)) * (w - pL - pR),
      y: pT + (1 - Math.min(1, d.ld / maxV)) * (baseY - pT),
    }));
    const pvD = this._buildSmoothPath(pvPts);
    const ldD = this._buildSmoothPath(ldPts);
    const pvArea = `${pvD} L ${pvPts[pvPts.length - 1].x.toFixed(1)} ${baseY} L ${pvPts[0].x.toFixed(1)} ${baseY} Z`;
    const ldArea = `${ldD} L ${ldPts[ldPts.length - 1].x.toFixed(1)} ${baseY} L ${ldPts[0].x.toFixed(1)} ${baseY} Z`;
    const lp = pvPts[pvPts.length - 1], ll = ldPts[ldPts.length - 1];
    const lblIdx = [0, 3, 6, 9, 11];
    svg.innerHTML = `
      <defs>
        <linearGradient id="spPv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#facc15" stop-opacity="0.34"/><stop offset="100%" stop-color="#facc15" stop-opacity="0"/></linearGradient>
        <linearGradient id="spLd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>
      </defs>
      <line x1="${pL}" y1="${baseY}" x2="${w - pR}" y2="${baseY}" stroke="rgba(148,163,184,0.18)"/>
      <path d="${pvArea}" fill="url(#spPv)"/>
      <path d="${ldArea}" fill="url(#spLd)"/>
      <path d="${pvD}" fill="none" stroke="#facc15" stroke-width="2.5"/>
      <path d="${ldD}" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <circle cx="${lp.x.toFixed(1)}" cy="${lp.y.toFixed(1)}" r="4.5" fill="#facc15" stroke="#050811" stroke-width="1.8"/>
      <circle cx="${ll.x.toFixed(1)}" cy="${ll.y.toFixed(1)}" r="4" fill="#38bdf8" stroke="#050811" stroke-width="1.8"/>
      ${lblIdx.map((idx) => `<text x="${pvPts[idx].x.toFixed(1)}" y="${h - 4}" text-anchor="${idx === 0 ? "start" : idx === 11 ? "end" : "middle"}" font-size="10.5" fill="${idx === 11 ? "#fde047" : "#94a3b8"}" font-weight="${idx === 11 ? "700" : "500"}">${idx === 11 ? "Teraz" : data[idx].h}</text>`).join("")}
    `;
  }

  _renderSkeleton() {
    this._rendered = true;
    this._initParticles();
    const e = this._entities;
    const v = this._variant;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        @keyframes dashFlow { to { stroke-dashoffset: -48; } }
        @keyframes dashFlowRev { to { stroke-dashoffset: 48; } }
        @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        ha-card {
          position: relative;
          border-radius: 26px !important;
          overflow: hidden;
          background: linear-gradient(160deg, rgba(10,17,34,0.92), rgba(5,9,19,0.96)) !important;
          border: 1px solid var(--stage-border, rgba(148,163,184,0.22)) !important;
          box-shadow: 0 24px 60px rgba(0,0,0,0.56), 0 0 32px var(--stage-shadow, rgba(250,204,21,0.12)), inset 0 1px 0 rgba(255,255,255,0.10) !important;
          color: #f8fafc;
          transition: transform 0.18s ease-out, border-color 0.45s ease, box-shadow 0.45s ease;
          isolation: isolate;
        }
        ha-card.is-wet::before {
          content: "";
          position: absolute; top: 0; left: 0; right: 0; height: 4px; z-index: 6;
          background: linear-gradient(90deg, transparent, rgba(125,211,252,0.75) 20%, rgba(224,242,254,0.95) 50%, rgba(125,211,252,0.75) 80%, transparent);
          filter: blur(0.5px);
        }
        ha-card.is-frost {
          border-color: rgba(186,230,253,0.58) !important;
          box-shadow: 0 24px 60px rgba(0,0,0,0.58), inset 0 0 26px rgba(186,230,253,0.22) !important;
        }
        #sky-canvas {
          position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;
        }
        .glare {
          position: absolute; inset: 0; z-index: 5; pointer-events: none;
          background: radial-gradient(460px circle at var(--gx, 50%) var(--gy, 20%), rgba(255,255,255,0.08), transparent 60%);
          opacity: 0; transition: opacity 0.3s ease;
        }
        ha-card:hover .glare { opacity: 1; }
        .inner {
          position: relative; z-index: 3; padding: 18px 20px 18px;
          display: flex; flex-direction: column; gap: 14px;
        }
        .top-row {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
        }
        .brand { display: flex; align-items: center; gap: 11px; }
        .brand-ico {
          width: 38px; height: 38px; border-radius: 12px; flex-shrink: 0;
          background: linear-gradient(135deg, rgba(250,204,21,0.24), rgba(56,189,248,0.18));
          border: 1px solid rgba(250,204,21,0.42);
          display: grid; place-items: center;
        }
        .brand h2 { margin: 0; font-size: 16px; font-weight: 760; color: #fff; line-height: 1.2; }
        .brand-sub { font-size: 11.5px; color: #cbd5e1; display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 2px; }
        .wx-chip {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 2px 8px; border-radius: 999px;
          background: rgba(15,23,42,0.68); border: 1px solid rgba(148,163,184,0.28);
          font-size: 11px; font-weight: 650; color: #e2e8f0;
        }
        .controls {
          display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
        }
        .v-switch {
          display: inline-flex; padding: 3px; border-radius: 999px;
          background: rgba(7,12,24,0.75); border: 1px solid rgba(148,163,184,0.22);
          backdrop-filter: blur(12px);
        }
        .v-btn {
          border: 0; background: transparent; color: #94a3b8;
          padding: 5px 11px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
          cursor: pointer; transition: all 0.2s ease; white-space: nowrap;
        }
        .v-btn:hover { color: #f8fafc; }
        .v-btn.active {
          background: linear-gradient(135deg, rgba(250,204,21,0.28), rgba(56,189,248,0.24));
          color: #fff; box-shadow: inset 0 0 0 1px rgba(250,204,21,0.65);
        }
        .btn-diag {
          cursor: pointer; font-size: 11.5px; font-weight: 700; color: #e2e8f0;
          background: rgba(15,23,42,0.68); border: 1px solid rgba(148,163,184,0.26);
          border-radius: 999px; padding: 6px 11px;
        }
        .btn-diag:hover { border-color: rgba(250,204,21,0.6); color: #fff; }

        .island-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
        .dynamic-island {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 7px 14px; border-radius: 999px;
          background: rgba(5,9,19,0.76); border: 1px solid rgba(250,204,21,0.38);
          backdrop-filter: blur(16px); font-size: 12px; font-weight: 600; color: #f8fafc;
          box-shadow: 0 8px 22px rgba(0,0,0,0.38);
        }
        .i-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; animation: pulseDot 2s infinite; }
        .i-tag {
          font-size: 10.5px; font-weight: 750; padding: 2px 8px; border-radius: 999px;
          background: rgba(255,255,255,0.09); letter-spacing: 0.05em; white-space: nowrap;
        }
        .v-alert {
          font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
          background: rgba(239,68,68,0.22); border: 1px solid rgba(239,68,68,0.55); color: #fca5a5;
        }
        .hidden { display: none !important; }

        .v-pane { display: none; flex-direction: column; gap: 12px; }
        .v-pane.active { display: flex; }

        .glass {
          border-radius: 18px; background: rgba(8,13,26,0.56);
          border: 1px solid rgba(148,163,184,0.16); backdrop-filter: blur(10px); padding: 13px 15px;
        }
        .stage-glass {
          border-radius: 18px; background: rgba(6,10,22,0.34);
          border: 1px solid rgba(148,163,184,0.16); backdrop-filter: blur(6px); padding: 10px 8px 6px;
          overflow-x: auto;
        }
        .box-head {
          display: flex; align-items: center; justify-content: space-between;
          font-size: 11px; font-weight: 750; letter-spacing: 0.06em; text-transform: uppercase;
          color: #94a3b8; margin-bottom: 9px;
        }
        .tag-sm {
          font-size: 10.5px; padding: 2px 8px; border-radius: 999px;
          background: rgba(56,189,248,0.14); color: #7dd3fc; border: 1px solid rgba(56,189,248,0.28);
          text-transform: none; letter-spacing: 0;
        }
        .svg-full { width: 100%; height: auto; display: block; user-select: none; }
        .clickable { cursor: pointer; }
        .clickable:hover { filter: brightness(1.09); }
        .anim-flow { stroke-dasharray: 8 16; animation: dashFlow 1.2s linear infinite; transition: opacity 0.35s ease; }
        .anim-flow-rev { stroke-dasharray: 8 16; animation: dashFlowRev 1.2s linear infinite; transition: opacity 0.35s ease; }
        .flow-off { opacity: 0.08 !important; animation-play-state: paused !important; }

        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; }
        .grid-2-cp { display: grid; grid-template-columns: 1.32fr 1fr; gap: 12px; align-items: stretch; }
        .bento-col { display: flex; flex-direction: column; gap: 10px; }
        .kpi-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .kpi-tile {
          border-radius: 14px; padding: 10px 12px; background: rgba(8,13,26,0.58);
          border: 1px solid rgba(148,163,184,0.16); backdrop-filter: blur(10px);
        }
        .kpi-tile .k { font-size: 11px; color: #94a3b8; font-weight: 600; }
        .kpi-tile .v { font-size: 17px; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }
        .kpi-tile .s { font-size: 11px; color: #cbd5e1; margin-top: 2px; }

        .phase-row {
          display: grid; grid-template-columns: 24px 1fr 58px 44px;
          align-items: center; gap: 7px; font-size: 11.5px; margin-bottom: 6px;
        }
        .phase-row:last-child { margin-bottom: 0; }
        .bar-bg { height: 7px; border-radius: 999px; background: rgba(148,163,184,0.16); overflow: hidden; }
        .bar-fill { height: 100%; border-radius: 999px; transition: width 0.45s ease; }
        .v-high { color: #fb7185 !important; font-weight: 700; }

        @media (max-width: 820px) {
          .grid-3, .grid-2-cp { grid-template-columns: 1fr; }
          .kpi-strip { grid-template-columns: repeat(2, 1fr); }
          .inner { padding: 14px; }
        }
      </style>

      <ha-card id="card">
        <canvas id="sky-canvas"></canvas>
        <div class="glare"></div>

        <div class="inner">
          ${this._config.show_header !== false ? `
          <div class="top-row">
            <div class="brand">
              <div class="brand-ico">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="4.5" fill="#facc15"/>
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div>
                <h2>${this._config.title}</h2>
                <div class="brand-sub">
                  <span class="wx-chip" id="wx-chip">☀️ SolaX Live</span>
                  <span id="sub-meta">10.0 kWp · 50.0 Hz</span>
                </div>
              </div>
            </div>
            <div class="controls">
              <div class="v-switch" role="tablist" aria-label="Wybór wizualizacji PV">
                <button class="v-btn ${v === "cinema" ? "active" : ""}" data-v="cinema">🎬 Cinema</button>
                <button class="v-btn ${v === "cockpit" ? "active" : ""}" data-v="cockpit">🛸 Cockpit</button>
                <button class="v-btn ${v === "house" ? "active" : ""}" data-v="house">🏠 Dom 2.5D</button>
              </div>
              ${this._config.popup_hash ? `<button class="btn-diag" id="btn-diag">⚙ Diagnostyka</button>` : ""}
            </div>
          </div>` : ""}

          <div class="island-row">
            <div class="dynamic-island" id="dyn-island">
              <span class="i-dot" id="i-dot" style="background:#facc15;box-shadow:0 0 10px #facc15"></span>
              <span id="i-text">Ładowanie telemetrii SolaX...</span>
              <span class="i-tag" id="i-tag" style="color:#fde047">LIVE</span>
            </div>
            <span class="v-alert hidden" id="v-alert">⚠ Napięcie ≥ 250V</span>
          </div>

          <!-- ═══ WARIANT A: SOLAR CINEMA 2.5D ═══ -->
          <div class="v-pane ${v === "cinema" ? "active" : ""}" data-pane="cinema">
            <div class="stage-glass">
              <svg class="svg-full" viewBox="0 0 1020 300" style="min-width:620px">
                <defs>
                  <filter id="gA" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  <linearGradient id="pvG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
                  <linearGradient id="batG" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#4ade80"/></linearGradient>
                </defs>
                <path d="M 195 82 C 325 82, 365 148, 455 148" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="5"/>
                <path class="anim-flow flow-off" id="a-beam-pv" d="M 195 82 C 325 82, 365 148, 455 148" fill="none" stroke="#facc15" stroke-width="4.5" filter="url(#gA)"/>

                <path d="M 195 224 C 325 224, 365 166, 455 166" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="5"/>
                <path class="anim-flow-rev flow-off" id="a-beam-bc" d="M 195 224 C 325 224, 365 166, 455 166" fill="none" stroke="#22c55e" stroke-width="4" filter="url(#gA)"/>
                <path class="anim-flow flow-off" id="a-beam-bd" d="M 195 224 C 325 224, 365 166, 455 166" fill="none" stroke="#38bdf8" stroke-width="4" filter="url(#gA)"/>

                <path d="M 565 148 C 655 148, 695 82, 825 82" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="5"/>
                <path class="anim-flow flow-off" id="a-beam-hm" d="M 565 148 C 655 148, 695 82, 825 82" fill="none" stroke="#38bdf8" stroke-width="4" filter="url(#gA)"/>

                <path d="M 565 166 C 655 166, 695 224, 825 224" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="5"/>
                <path class="anim-flow flow-off" id="a-beam-ge" d="M 565 166 C 655 166, 695 224, 825 224" fill="none" stroke="#14b8a6" stroke-width="4" filter="url(#gA)"/>
                <path class="anim-flow-rev flow-off" id="a-beam-gi" d="M 565 166 C 655 166, 695 224, 825 224" fill="none" stroke="#f97316" stroke-width="4" filter="url(#gA)"/>

                <!-- PV Node -->
                <g transform="translate(20, 22)" class="clickable" data-entity="${e.pv_total}">
                  <rect width="175" height="114" rx="16" fill="rgba(9,15,30,0.72)" stroke="rgba(250,204,21,0.36)"/>
                  <polygon points="20,42 74,20 132,32 78,54" fill="url(#pvG)" stroke="#60a5fa" stroke-width="1.2"/>
                  <line x1="46" y1="31" x2="104" y2="43" stroke="rgba(147,197,253,0.45)"/>
                  <line x1="50" y1="48" x2="104" y2="26" stroke="rgba(147,197,253,0.45)"/>
                  <text x="16" y="75" font-size="11" font-weight="700" fill="#94a3b8">PRODUKCJA PV</text>
                  <text x="16" y="98" font-size="19" font-weight="800" fill="#f8fafc" class="m-pv">—</text>
                  <text x="160" y="98" text-anchor="end" font-size="11.5" font-weight="700" fill="#fde047" class="m-pv-pct">—</text>
                </g>

                <!-- Battery TP30 Node -->
                <g transform="translate(20, 166)" class="clickable" data-entity="${e.bat_soc}">
                  <rect width="175" height="114" rx="16" fill="rgba(9,15,30,0.72)" stroke="rgba(34,197,94,0.36)"/>
                  <rect x="16" y="18" width="34" height="58" rx="7" fill="#0f172a" stroke="#334155" stroke-width="1.4"/>
                  <rect id="a-bat-liq" x="20" y="28" width="26" height="44" rx="4" fill="url(#batG)"/>
                  <line x1="18" y1="38" x2="48" y2="38" stroke="#050811" stroke-width="2"/>
                  <line x1="18" y1="56" x2="48" y2="56" stroke="#050811" stroke-width="2"/>
                  <text x="60" y="32" font-size="10.5" font-weight="700" fill="#94a3b8">MAGAZYN TP30</text>
                  <text x="60" y="56" font-size="19" font-weight="800" fill="#f8fafc" class="m-soc">—</text>
                  <text x="60" y="74" font-size="12" font-weight="700" fill="#4ade80" class="m-bat">—</text>
                  <text x="16" y="100" font-size="10.5" fill="#cbd5e1" class="m-bat-sub">—</text>
                </g>

                <!-- Center Inverter -->
                <g transform="translate(454, 78)" class="clickable" data-entity="${e.inv_status}">
                  <circle id="a-inv-halo" cx="56" cy="78" r="64" fill="rgba(250,204,21,0.12)" filter="url(#gA)"/>
                  <rect x="8" y="10" width="96" height="134" rx="18" fill="rgba(18,27,48,0.9)" stroke="rgba(148,163,184,0.42)" stroke-width="1.5"/>
                  <text x="56" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#e2e8f0" letter-spacing="0.1em">SOLAX X3</text>
                  <circle cx="56" cy="78" r="24" fill="#050811" stroke="#facc15" stroke-width="3.5" stroke-dasharray="95 35" filter="url(#gA)" id="a-inv-ring"/>
                  <text x="56" y="82" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" class="m-eff">—</text>
                  <rect x="20" y="114" width="72" height="18" rx="6" fill="#050811" stroke="rgba(56,189,248,0.35)"/>
                  <text x="56" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7dd3fc" class="m-inv-t">—</text>
                </g>

                <!-- Home + LWZ Node -->
                <g transform="translate(825, 22)" class="clickable" data-entity="${e.ac_power}">
                  <rect width="175" height="114" rx="16" fill="rgba(9,15,30,0.72)" stroke="rgba(56,189,248,0.36)"/>
                  <polygon points="36,16 58,34 58,58 14,58 14,34" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
                  <polygon points="10,35 36,13 62,35" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
                  <rect x="24" y="39" width="10" height="10" rx="1.5" fill="#fde047"/>
                  <text x="70" y="32" font-size="10.5" font-weight="700" fill="#94a3b8">DOM + LWZ</text>
                  <text x="70" y="56" font-size="19" font-weight="800" fill="#f8fafc" class="m-hm">—</text>
                  <text x="70" y="74" font-size="11.5" font-weight="700" fill="#fb923c" class="m-lwz">—</text>
                  <text x="16" y="100" font-size="10.5" fill="#cbd5e1" class="m-hm-sub">—</text>
                </g>

                <!-- Grid Node -->
                <g transform="translate(825, 166)" class="clickable" data-entity="${e.grid_power}">
                  <rect width="175" height="114" rx="16" fill="rgba(9,15,30,0.72)" stroke="rgba(20,184,166,0.36)"/>
                  <g transform="translate(16, 18)" stroke="#14b8a6" stroke-width="1.7" fill="none" id="a-pylon">
                    <path d="M20,2 L8,54 M20,2 L32,54 M5,18 L35,18 M9,34 L31,34 M12,46 L28,46"/>
                  </g>
                  <text x="60" y="32" font-size="10.5" font-weight="700" fill="#94a3b8" class="m-grid-lbl">SIEĆ</text>
                  <text x="60" y="56" font-size="19" font-weight="800" fill="#5eead4" class="m-grid">—</text>
                  <text x="60" y="74" font-size="11.5" fill="#cbd5e1" class="m-volts-sm">—</text>
                  <text x="16" y="100" font-size="10.5" fill="#cbd5e1" class="m-grid-day">—</text>
                </g>
              </svg>
            </div>

            <div class="grid-3">
              <div class="glass">
                <div class="box-head"><span>3 Fazy L1 / L2 / L3</span><span class="tag-sm m-ph-badge">Symetria OK</span></div>
                <div class="m-phases-box"></div>
              </div>
              <div class="glass clickable" data-entity="${e.hp_consumed_co_today || e.hp_consumed_co}" data-lwz-entity="1">
                <div class="box-head"><span>Pompa Ciepła LWZ</span><span class="tag-sm" style="color:#fdba74;border-color:rgba(249,115,22,0.35);background:rgba(249,115,22,0.14)">Stiebel</span></div>
                <div style="font-size:19px;font-weight:800;color:#fb923c"><span class="m-hp-kwh">—</span> <span style="font-size:11.5px;color:#94a3b8;font-weight:600">dziś (CO + CWU)</span></div>
                <div style="font-size:11.5px;color:#cbd5e1;margin-top:6px" class="m-hp-status">—</div>
              </div>
              <div class="glass clickable" data-entity="${e.daily_yield}">
                <div class="box-head"><span>Autarkia & Bilans</span><span class="tag-sm" style="color:#86efac;border-color:rgba(34,197,94,0.35);background:rgba(34,197,94,0.14)">Dziś</span></div>
                <div style="font-size:19px;font-weight:800;color:#4ade80"><span class="m-aut">—</span> <span style="font-size:11.5px;color:#94a3b8;font-weight:600">autarkii</span></div>
                <div style="font-size:11.5px;color:#cbd5e1;margin-top:6px">PV: <b style="color:#fde047" class="m-daily-pv">—</b> · Rok: <b style="color:#5eead4" class="m-year-pln">—</b></div>
              </div>
            </div>
          </div>

          <!-- ═══ WARIANT B: COMMAND COCKPIT (ORBITAL + BENTO) ═══ -->
          <div class="v-pane ${v === "cockpit" ? "active" : ""}" data-pane="cockpit">
            <div class="grid-2-cp">
              <div class="stage-glass" style="display:flex;align-items:center;justify-content:center">
                <svg class="svg-full" viewBox="0 0 540 356">
                  <defs>
                    <filter id="gB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  </defs>
                  <circle cx="270" cy="178" r="126" fill="none" stroke="rgba(148,163,184,0.15)" stroke-width="1.5" stroke-dasharray="4 6"/>
                  <line id="b-beam-pv" x1="270" y1="178" x2="270" y2="54" stroke="#facc15" stroke-width="4" class="anim-flow-rev flow-off" filter="url(#gB)"/>
                  <line id="b-beam-bat" x1="270" y1="178" x2="112" y2="222" stroke="#22c55e" stroke-width="3.5" class="anim-flow flow-off" filter="url(#gB)"/>
                  <line id="b-beam-hm" x1="270" y1="178" x2="428" y2="222" stroke="#38bdf8" stroke-width="3.5" class="anim-flow flow-off" filter="url(#gB)"/>
                  <line id="b-beam-gr" x1="270" y1="178" x2="270" y2="302" stroke="#14b8a6" stroke-width="3.5" class="anim-flow flow-off" filter="url(#gB)"/>

                  <g class="clickable" data-entity="${e.inv_status}">
                    <circle cx="270" cy="178" r="62" fill="rgba(7,12,24,0.9)" stroke="rgba(250,204,21,0.35)" stroke-width="2"/>
                    <circle id="b-inv-ring" cx="270" cy="178" r="52" fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="240 90" stroke-linecap="round" filter="url(#gB)"/>
                    <text x="270" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">SOLAX X3</text>
                    <text x="270" y="188" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" class="m-pv">—</text>
                    <text x="270" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#86efac">Autarkia <tspan class="m-aut">—</tspan></text>
                  </g>

                  <g transform="translate(175, 8)" class="clickable" data-entity="${e.pv_total}">
                    <rect width="190" height="50" rx="25" fill="rgba(12,18,34,0.88)" stroke="rgba(250,204,21,0.5)"/>
                    <text x="95" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde047">☀ PANELE PV (MPPT 1+2)</text>
                    <text x="95" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" class="m-mppt">—</text>
                  </g>
                  <g transform="translate(10, 192)" class="clickable" data-entity="${e.bat_soc}">
                    <rect width="148" height="62" rx="18" fill="rgba(12,18,34,0.88)" stroke="rgba(34,197,94,0.5)"/>
                    <text x="74" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">🔋 MAGAZYN TP30</text>
                    <text x="74" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#fff"><tspan class="m-soc">—</tspan> · <tspan class="m-bat">—</tspan></text>
                    <text x="74" y="54" text-anchor="middle" font-size="10" fill="#94a3b8" class="m-bat-rem">—</text>
                  </g>
                  <g transform="translate(382, 192)" class="clickable" data-entity="${e.ac_power}">
                    <rect width="148" height="62" rx="18" fill="rgba(12,18,34,0.88)" stroke="rgba(56,189,248,0.5)"/>
                    <text x="74" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7dd3fc">⌂ DOM + LWZ</text>
                    <text x="74" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" class="m-hm">—</text>
                    <text x="74" y="54" text-anchor="middle" font-size="10" fill="#fb923c" class="m-lwz">—</text>
                  </g>
                  <g transform="translate(175, 296)" class="clickable" data-entity="${e.grid_power}">
                    <rect width="190" height="50" rx="25" fill="rgba(12,18,34,0.88)" stroke="rgba(20,184,166,0.5)"/>
                    <text x="95" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5eead4" class="m-grid-lbl">⚡ SIEĆ</text>
                    <text x="95" y="39" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" class="m-grid">—</text>
                  </g>
                </svg>
              </div>
              <div class="bento-col">
                <div class="glass clickable" data-entity="${e.daily_yield}">
                  <div class="box-head"><span>Uzysk PV & Miesiąc</span><span class="tag-sm m-pv-pct">—</span></div>
                  <div style="display:flex;justify-content:space-between;align-items:baseline">
                    <div style="font-size:21px;font-weight:800;color:#fde047" class="m-daily-pv">—</div>
                    <div style="font-size:11.5px;color:#cbd5e1">Miesiąc: <b style="color:#fde047" class="m-month-pv">—</b></div>
                  </div>
                </div>
                <div class="glass">
                  <div class="box-head"><span>3 Fazy + Napięcie</span><span class="tag-sm m-ph-badge">OK</span></div>
                  <div class="m-phases-box"></div>
                </div>
                <div class="glass clickable" data-entity="${e.hp_consumed_co_today || e.hp_consumed_co}" data-lwz-entity="1">
                  <div class="box-head"><span>Stiebel LWZ & Bilans</span><span class="tag-sm m-year-pln" style="color:#86efac">—</span></div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;font-size:12px">
                    <div>Pompa dziś: <b style="color:#fb923c" class="m-hp-kwh">—</b></div>
                    <div>Status: <b style="color:#e2e8f0" class="m-hp-short">—</b></div>
                    <div>Bilans sieci: <b style="color:#5eead4" class="m-grid-day">—</b></div>
                    <div>Rok: <b style="color:#4ade80" class="m-year-pln">—</b></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ═══ WARIANT C: ARCHITEKTONICZNY DOM 2.5D + WSTĘGI ═══ -->
          <div class="v-pane ${v === "house" ? "active" : ""}" data-pane="house">
            <div class="stage-glass" style="background:rgba(5,9,20,0.28)">
              <svg class="svg-full" viewBox="0 0 1020 315" style="min-width:620px">
                <defs>
                  <filter id="gC" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  <linearGradient id="groundG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(15,23,42,0.72)"/><stop offset="100%" stop-color="rgba(4,7,15,0.96)"/></linearGradient>
                </defs>
                <path d="M 0 258 Q 240 244 510 254 T 1020 248 L 1020 315 L 0 315 Z" fill="url(#groundG)"/>
                <path d="M 48 258 L 62 210 L 76 258 Z M 78 258 L 89 224 L 100 258 Z M 930 252 L 946 202 L 962 252 Z" fill="rgba(15,23,42,0.85)"/>

                <g transform="translate(220, 70)">
                  <rect x="20" y="72" width="380" height="118" rx="6" fill="rgba(15,23,42,0.84)" stroke="rgba(148,163,184,0.36)" stroke-width="1.5"/>
                  <polygon points="0,78 210,4 420,78" fill="#1e293b" stroke="#64748b" stroke-width="1.8"/>
                  <polygon class="clickable" data-entity="${e.pv_total}" points="62,62 204,14 344,62" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.4" opacity="0.95"/>
                  <line x1="112" y1="45" x2="294" y2="45" stroke="rgba(147,197,253,0.5)"/>
                  <line x1="158" y1="29" x2="248" y2="29" stroke="rgba(147,197,253,0.5)"/>
                  <line x1="204" y1="14" x2="204" y2="62" stroke="rgba(147,197,253,0.5)"/>

                  <g class="clickable" data-entity="${e.bat_soc}">
                    <rect x="34" y="88" width="142" height="90" rx="8" fill="rgba(7,11,22,0.78)" stroke="rgba(34,197,94,0.3)"/>
                    <text x="44" y="104" font-size="10" font-weight="700" fill="#94a3b8">KOTŁOWNIA · SOLAX</text>
                    <rect x="46" y="116" width="26" height="50" rx="4" fill="#0f172a" stroke="#4ade80"/>
                    <rect id="c-bat-liq" x="49" y="124" width="20" height="39" rx="2" fill="#22c55e"/>
                    <rect x="86" y="116" width="32" height="44" rx="6" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>
                    <circle cx="102" cy="136" r="7" fill="none" stroke="#facc15" stroke-width="2.4"/>
                    <text x="126" y="136" font-size="12" font-weight="800" fill="#4ade80" class="m-soc">—</text>
                    <text x="126" y="153" font-size="10" fill="#cbd5e1" class="m-bat">—</text>
                  </g>

                  <g class="clickable" data-entity="${e.ac_power}">
                    <rect x="190" y="88" width="196" height="90" rx="8" fill="rgba(7,11,22,0.78)" stroke="rgba(56,189,248,0.3)"/>
                    <text x="202" y="104" font-size="10" font-weight="700" fill="#94a3b8">DOM + POMPA STIEBEL LWZ</text>
                    <text x="202" y="133" font-size="19" font-weight="800" fill="#38bdf8" class="m-hm">—</text>
                    <text x="202" y="152" font-size="11.5" font-weight="700" fill="#fb923c" class="m-lwz">—</text>
                    <text x="202" y="168" font-size="10" fill="#86efac" class="m-hm-sub">—</text>
                  </g>
                </g>

                <g transform="translate(805, 114)" class="clickable" data-entity="${e.grid_power}">
                  <g stroke="#14b8a6" stroke-width="2.2" fill="none">
                    <path d="M40,0 L16,136 M40,0 L64,136 M10,32 L70,32 M16,66 L64,66 M22,100 L58,100"/>
                    <path d="M22,32 L58,66 M58,32 L22,66" stroke-width="1.3" opacity="0.7"/>
                  </g>
                  <rect x="-14" y="142" width="114" height="44" rx="12" fill="rgba(9,15,30,0.88)" stroke="rgba(20,184,166,0.45)"/>
                  <text x="43" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8" class="m-grid-lbl">SIEĆ</text>
                  <text x="43" y="178" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5eead4" class="m-grid">—</text>
                </g>

                <path id="c-beam-pv" class="anim-flow flow-off" d="M 424 114 C 380 116, 322 142, 322 186" fill="none" stroke="#facc15" stroke-width="4.5" filter="url(#gC)"/>
                <path id="c-beam-hm" class="anim-flow flow-off" d="M 340 208 L 410 208" fill="none" stroke="#38bdf8" stroke-width="4" filter="url(#gC)"/>
                <path id="c-beam-gr" class="anim-flow flow-off" d="M 620 198 C 700 198, 745 148, 825 148" fill="none" stroke="#14b8a6" stroke-width="4" filter="url(#gC)"/>

                <g transform="translate(345, 14)" class="clickable" data-entity="${e.pv_total}">
                  <rect width="164" height="42" rx="21" fill="rgba(9,15,30,0.84)" stroke="rgba(250,204,21,0.55)"/>
                  <text x="82" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#fde047">PRODUKCJA DACHU PV</text>
                  <text x="82" y="34" text-anchor="middle" font-size="14.5" font-weight="800" fill="#fff" class="m-pv">—</text>
                </g>
              </svg>
            </div>

            <div class="kpi-strip">
              <div class="kpi-tile clickable" data-entity="${e.daily_yield}"><div class="k">PV Dziś</div><div class="v" style="color:#fde047"><span class="m-daily-pv">—</span></div><div class="s">Mies: <span class="m-month-pv">—</span></div></div>
              <div class="kpi-tile clickable" data-entity="${e.bat_soc}"><div class="k">Magazyn TP30</div><div class="v" style="color:#4ade80"><span class="m-soc">—</span></div><div class="s"><span class="m-bat-rem">—</span></div></div>
              <div class="kpi-tile clickable" data-entity="${e.hp_consumed_co_today || e.hp_consumed_co}" data-lwz-entity="1"><div class="k">Pompa Ciepła LWZ</div><div class="v" style="color:#fb923c"><span class="m-hp-kwh">—</span></div><div class="s"><span class="m-hp-short">—</span></div></div>
              <div class="kpi-tile clickable" data-entity="${e.grid_power}"><div class="k">Bilans & 3 Fazy</div><div class="v" style="color:#5eead4"><span class="m-year-pln">—</span></div><div class="s"><span class="m-volts-sm">—</span></div></div>
            </div>
          </div>

          <!-- Shared 24h Glowing Spline Footer -->
          <div class="glass" style="padding:11px 14px">
            <div class="box-head" style="margin-bottom:5px">
              <span>24h Oś Energii · Produkcja PV vs Zużycie Domu</span>
              <span style="font-size:11px;color:#cbd5e1;text-transform:none;letter-spacing:0">
                <b style="color:#fde047">● PV</b> &nbsp; <b style="color:#38bdf8">● Dom</b>
              </span>
            </div>
            <svg class="svg-full" id="solax-spline" viewBox="0 0 960 92" style="height:88px"></svg>
          </div>
        </div>
      </ha-card>
    `;

    // Bind variant switcher
    this.shadowRoot.querySelectorAll(".v-btn").forEach((btn) => {
      btn.addEventListener("click", () => this._setVariant(btn.dataset.v));
    });
    const diagBtn = this.shadowRoot.getElementById("btn-diag");
    if (diagBtn) diagBtn.addEventListener("click", () => navigateTo(this._config.popup_hash));
    this.shadowRoot.querySelectorAll(".clickable").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.entity) openMoreInfo(this, el.dataset.entity);
      });
    });

    // 3D Spatial Glass Tilt on desktop hover devices
    const card = this.shadowRoot.getElementById("card");
    if (card && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      card.addEventListener("mousemove", (ev) => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width;
        const y = (ev.clientY - r.top) / r.height;
        card.style.transform = `perspective(1200px) rotateX(${((0.5 - y) * 2.6).toFixed(2)}deg) rotateY(${((x - 0.5) * 3.4).toFixed(2)}deg)`;
        card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
      });
    }

    this._startCanvas();
  }

  _detectWeatherMode(h, e, pv) {
    const sunSt = h.states["sun.sun"] ? h.states["sun.sun"].state : "above_horizon";
    const wxObj = e.weather_entity ? h.states[e.weather_entity] : null;
    const wxSt = wxObj ? String(wxObj.state || "").toLowerCase() : "";
    const wxp = this._config.weather_prefix || "weather_station_sws_12500_";
    const tempEid = resolveEntityId(h, [
      e.wx_temp,
      `sensor.${wxp}outside_temperature`,
      `sensor.${wxp}temperatura_zewnetrzna`,
      "sensor.weather_station_sws_12500_outside_temperature",
      "sensor.sencor_sws12500_temperatura_zewnetrzna",
    ].filter(Boolean));
    const rainEid = resolveEntityId(h, [
      e.wx_rain,
      `sensor.${wxp}rain_rate`,
      `sensor.${wxp}rain_hourly`,
      `sensor.${wxp}opad_deszczu_h`,
      "sensor.weather_station_sws_12500_rain_rate",
      "sensor.sencor_sws12500_opad_deszczu_h",
    ].filter(Boolean));
    const temp = numState(h, tempEid, wxObj && wxObj.attributes ? wxObj.attributes.temperature : null);
    const rain = numState(h, rainEid, 0);

    if (wxSt.includes("snow") || (temp !== null && temp <= 0 && (rain > 0 || wxSt.includes("sleet")))) {
      return { mode: "snow", icon: "❄️", label: "Śnieg / Mróz", temp, wet: false, frost: true };
    }
    if (rain > 0.1 || wxSt.includes("rain") || wxSt.includes("pour") || wxSt.includes("lightning")) {
      return { mode: "rain", icon: "🌧️", label: "Deszcz / Burza", temp, wet: true, frost: false };
    }
    if (sunSt === "below_horizon") {
      return { mode: "night", icon: "🌌", label: "Noc + Orion", temp, wet: false, frost: temp !== null && temp <= 0 };
    }
    if (wxSt.includes("cloud") || wxSt.includes("fog") || (pv < 1800 && wxSt !== "sunny" && wxSt !== "clear-night")) {
      return { mode: "clouds", icon: "⛅", label: "Zachmurzenie", temp, wet: false, frost: temp !== null && temp <= 0 };
    }
    return { mode: "sun", icon: "☀️", label: "Słonecznie", temp, wet: false, frost: temp !== null && temp <= 0 };
  }

  _updateValues() {
    if (!this._hass) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);
    const setAll = (sel, txt) => this.shadowRoot.querySelectorAll(sel).forEach((el) => { el.textContent = txt; });

    const pv = numState(h, e.pv_total, 0);
    const s1 = numState(h, e.mppt1, 0);
    const s2 = numState(h, e.mppt2, 0);
    const invAc = numState(h, e.ac_power, 0);
    const grid = numState(h, e.grid_power, 0);
    // True house consumption by Kirchoff balance: inverter AC out minus grid export (or plus grid import)
    let hm = null;
    if (e.house_load) {
      const customHm = numState(h, e.house_load, null);
      if (customHm !== null) {
        const unit = String(h.states[e.house_load]?.attributes?.unit_of_measurement || "").trim();
        hm = unit === "kW" ? Math.max(0, customHm * 1000) : Math.max(0, customHm);
      }
    }
    if (hm === null) hm = Math.max(0, invAc - grid);
    const batW = numState(h, e.bat_power, 0);
    const soc = numState(h, e.bat_soc, 0);
    const peak = Number(this._config.pv_peak_w) || 10000;
    this._lastLivePv = pv;
    this._lastLiveHm = hm;

    const p1 = numState(h, e.ac_p1, 0), p2 = numState(h, e.ac_p2, 0), p3 = numState(h, e.ac_p3, 0);
    const v1 = numState(h, e.ac_v1, 0), v2 = numState(h, e.ac_v2, 0), v3 = numState(h, e.ac_v3, 0);
    const maxV = Math.max(v1, v2, v3);
    const overV = maxV >= 250;

    // Heat pump daily telemetry with today-sensor -> (day_and_total - total) -> Recorder -> cache fallback
    const lwzPrefix = this._config.lwz_prefix !== undefined
      ? this._config.lwz_prefix
      : "kotlownia_stiebel_eltron_lwz_x04_sol_";
    const lwzOv = {
      consumed_heating_today: e.hp_consumed_co_today,
      consumed_water_today: e.hp_consumed_cwu_today,
      consumed_heating: e.hp_consumed_co,
      consumed_heating_total: e.hp_consumed_co_total,
      consumed_water: e.hp_consumed_cwu,
      consumed_water_total: e.hp_consumed_cwu_total,
      compressor: e.hp_compressor,
      compressor_frequency: e.hp_freq,
    };
    const lwz = resolveLwzTelemetry(h, lwzPrefix, lwzOv, this._lwzCache);
    this._lastLwzIds = lwz.ids;
    const hpCo = lwz.coToday;
    const hpCwu = lwz.cwuToday;
    const hpTot = lwz.consumedToday;
    const hpLife = lwz.consumedLifetime;
    const hpHz = lwz.hz || 0;
    const hpOn = lwz.compOn;

    const lwzClickEntity = resolveEntityId(h, [
      lwz.ids.consumed_heating_today,
      lwz.ids.consumed_heating,
      e.hp_consumed_co_today,
      e.hp_consumed_co,
    ].filter(Boolean));
    this.shadowRoot.querySelectorAll('[data-lwz-entity="1"]').forEach((el) => {
      if (lwzClickEntity) el.dataset.entity = lwzClickEntity;
    });

    const dailyPv = numState(h, e.daily_yield, 0);
    const monthPv = numState(h, e.month_yield, 0);
    const yearPln = numState(h, e.year_earnings, 0);
    const dImp = numState(h, e.daily_import, 0);
    const dExp = numState(h, e.daily_export, 0);
    const batRem = numState(h, e.bat_rem, 0);
    const batCyc = numState(h, e.bat_cycles, 0);

    const fmtKw = (w, sign = false) => {
      const s = sign ? (w > 20 ? "+" : w < -20 ? "−" : "") : "";
      return `${s}${(Math.abs(w) / 1000).toFixed(2)} kW`;
    };

    // Weather sky sync
    const wx = this._detectWeatherMode(h, e, pv);
    this._wxMode = wx.mode;
    const card = $("card");
    if (card) {
      card.classList.toggle("is-wet", wx.wet);
      card.classList.toggle("is-frost", wx.frost);
    }
    if ($("wx-chip")) {
      const tStr = wx.temp !== null && Number.isFinite(wx.temp) ? `${wx.temp.toFixed(1)}°C · ` : "";
      $("wx-chip").textContent = `${wx.icon} ${tStr}${wx.label}`;
    }
    if ($("sub-meta")) {
      $("sub-meta").textContent = `${(peak / 1000).toFixed(1)} kWp · ${fmt(numState(h, e.inv_temp), 0, "°C")} · ${fmt(numState(h, e.ac_freq), 1, " Hz")}`;
    }

    // Real inverter status
    const rawInvSt = h.states[e.inv_status]?.state;
    let invStLbl = pv > 30 || Math.abs(invAc) > 30 || Math.abs(batW) > 30 ? "ON" : "IDLE";
    if (rawInvSt && !["unavailable", "unknown", ""].includes(rawInvSt)) {
      const low = rawInvSt.toLowerCase();
      if (low.includes("normal")) invStLbl = "NORMAL";
      else if (low.includes("idle") || low.includes("standby")) invStLbl = "IDLE";
      else if (low.includes("wait")) invStLbl = "WAIT";
      else if (low.includes("fault") || low.includes("err")) invStLbl = "FAULT";
      else if (low.includes("off")) invStLbl = "OFF";
      else invStLbl = rawInvSt.length <= 8 ? rawInvSt.toUpperCase() : rawInvSt.slice(0, 8).toUpperCase();
    }

    // True Autarky estimate based on Kirchoff house load and grid import
    const gridImportW = Math.max(0, -grid);
    const autarky = hm > 20
      ? Math.max(0, Math.min(100, Math.round((1 - gridImportW / hm) * 100)))
      : (gridImportW > 20 ? 0 : 100);

    // Format LWZ strings keeping daily kWh always visible
    const hpTotTxt = hpTot !== null ? `${hpTot.toFixed(1)} kWh` : "— kWh";
    const hpSplitTxt = hpCo !== null || hpCwu !== null
      ? `CO ${(hpCo ?? 0).toFixed(1)} / CWU ${(hpCwu ?? 0).toFixed(1)} kWh`
      : "Brak licznika dziennego";
    const hpLifeTxt = hpLife !== null ? ` · Łącznie ${Math.round(hpLife).toLocaleString("pl-PL")} kWh` : "";
    const lwzHzShort = hpHz > 0 ? `${Math.round(hpHz)} Hz` : lwz.modeShort;

    // Broadcast values across all 3 variants
    setAll(".m-pv", fmtKw(pv));
    setAll(".m-pv-pct", `${Math.round((pv / peak) * 100)}%`);
    setAll(".m-mppt", `PV1: ${(s1 / 1000).toFixed(2)} · PV2: ${(s2 / 1000).toFixed(2)} kW`);
    setAll(".m-soc", `${Math.round(soc)}%`);
    setAll(".m-bat", fmtKw(batW, true));
    setAll(".m-bat-rem", `Zapas: ${batRem.toFixed(1)} kWh · ${Math.round(batCyc)} cykli`);
    setAll(".m-bat-sub", batW > 50 ? `Ładowanie · ${batRem.toFixed(1)} kWh` : batW < -50 ? `Rozładowanie · ${batRem.toFixed(1)} kWh` : `Postój · ${batRem.toFixed(1)} kWh`);
    setAll(".m-eff", fmt(numState(h, e.inv_eff), 0, "%"));
    setAll(".m-inv-t", `${fmt(numState(h, e.inv_temp), 0, "°C")} · ${invStLbl}`);
    setAll(".m-hm", fmtKw(hm));
    setAll(".m-lwz", hpOn ? `LWZ ${lwzHzShort} · dziś ${hpTot !== null ? `${hpTot.toFixed(1)} kWh` : "—"}` : `LWZ dziś: ${hpTotTxt}`);
    setAll(".m-hm-sub", grid < -80 ? `Z sieci: ${fmtKw(Math.abs(grid))}` : "100% ze Słońca / TP30");
    setAll(".m-grid-lbl", grid > 50 ? "SIEĆ · EKSPORT" : grid < -50 ? "SIEĆ · POBÓR" : "SIEĆ · BALANS");
    setAll(".m-grid", fmtKw(grid, true));
    setAll(".m-volts-sm", `${Math.round(v1)}·${Math.round(v2)}·${Math.round(v3)}V`);
    setAll(".m-grid-day", `↑${dExp.toFixed(1)} · ↓${dImp.toFixed(1)} kWh`);
    setAll(".m-hp-kwh", hpTotTxt);
    setAll(
      ".m-hp-status",
      `${hpOn ? `Sprężarka (${hpHz > 0 ? `${Math.round(hpHz)} Hz` : lwz.modeShort})` : lwz.modeLabel} · ${hpSplitTxt}${hpLifeTxt}`
    );
    setAll(".m-hp-short", hpOn ? `Praca ${lwzHzShort} (${hpSplitTxt})` : `Postój · ${hpSplitTxt}`);
    setAll(".m-aut", `${autarky}%`);
    setAll(".m-daily-pv", `${dailyPv.toFixed(1)} kWh`);
    setAll(".m-month-pv", `${Math.round(monthPv)} kWh`);
    setAll(".m-year-pln", yearPln > 0 ? `${Math.round(yearPln).toLocaleString("pl-PL")} zł` : `↑${dExp.toFixed(1)} kWh`);
    setAll(".m-ph-badge", overV ? `Uwaga ${Math.round(maxV)}V` : `Max ${Math.round(maxV)}V`);

    // Liquid battery bars
    const liqA = Math.max(4, Math.round((soc / 100) * 50));
    if ($("a-bat-liq")) { $("a-bat-liq").setAttribute("y", 72 - liqA); $("a-bat-liq").setAttribute("height", liqA); }
    const liqC = Math.max(4, Math.round((soc / 100) * 44));
    if ($("c-bat-liq")) { $("c-bat-liq").setAttribute("y", 163 - liqC); $("c-bat-liq").setAttribute("height", liqC); }

    // 3-Phase bars in Cinema & Cockpit
    const phHtml = [
      { n: "L1", w: p1, v: v1, c: "#facc15" },
      { n: "L2", w: p2, v: v2, c: "#38bdf8" },
      { n: "L3", w: p3, v: v3, c: "#a78bfa" },
    ].map((p) => `
      <div class="phase-row">
        <b>${p.n}</b>
        <div class="bar-bg"><div class="bar-fill" style="width:${Math.min(100, Math.round((Math.abs(p.w) / 3500) * 100))}%;background:${p.c}"></div></div>
        <span style="text-align:right;font-variant-numeric:tabular-nums">${(p.w / 1000).toFixed(2)} kW</span>
        <span style="text-align:right;color:#94a3b8;font-variant-numeric:tabular-nums" class="${p.v >= 248 ? "v-high" : ""}">${Math.round(p.v)}V</span>
      </div>
    `).join("");
    this.shadowRoot.querySelectorAll(".m-phases-box").forEach((el) => { el.innerHTML = phHtml; });

    // Flows on/off across all 3 variants
    const tog = (id, on) => { const el = $(id); if (el) el.classList.toggle("flow-off", !on); };
    tog("a-beam-pv", pv > 50);
    tog("a-beam-bc", batW > 50);
    tog("a-beam-bd", batW < -50);
    tog("a-beam-hm", hm > 50);
    tog("a-beam-ge", grid > 50);
    tog("a-beam-gi", grid < -50);

    tog("b-beam-pv", pv > 50);
    tog("b-beam-bat", Math.abs(batW) > 50);
    tog("b-beam-hm", hm > 50);
    tog("b-beam-gr", Math.abs(grid) > 50);
    if ($("b-beam-bat")) $("b-beam-bat").setAttribute("stroke", batW >= 0 ? "#22c55e" : "#38bdf8");
    if ($("b-beam-gr")) $("b-beam-gr").setAttribute("stroke", grid >= 0 ? "#14b8a6" : "#f97316");

    tog("c-beam-pv", pv > 50);
    tog("c-beam-hm", hm > 50);
    tog("c-beam-gr", Math.abs(grid) > 50);
    if ($("c-beam-gr")) $("c-beam-gr").setAttribute("stroke", grid >= 0 ? "#14b8a6" : "#f97316");

    // Voltage Alert + Dynamic Island Advisor
    if ($("v-alert")) $("v-alert").classList.toggle("hidden", !overV);

    let iColor = "#38bdf8", iText = "Autokonsumpcja — bilans energii w normie", iTag = `AUTARKIA ${autarky}%`;
    if (overV) {
      iColor = "#f43f5e"; iText = `Wysokie napięcie w sieci (${Math.round(maxV)}V) — rozważ włączenie odbiornika`; iTag = "NAPIĘCIE!";
    } else if (grid > 1500) {
      iColor = "#facc15"; iText = `Nadwyżka PV ${fmtKw(grid, true)} — idealny moment na Miele lub CWU LWZ`; iTag = "EKSPORT PV";
    } else if (hpOn && pv > 800) {
      iColor = "#fb923c"; iText = `Pompa ciepła LWZ pracuje (${hpHz > 0 ? `${Math.round(hpHz)} Hz` : lwz.modeShort}) ze wsparciem PV`; iTag = "LWZ + PV";
    } else if (batW < -100 && pv < 100) {
      iColor = "#22c55e"; iText = `Dom zasilany z magazynu TP30 (${Math.round(soc)}% · ${batRem.toFixed(1)} kWh)`; iTag = "MAGAZYN TP30";
    } else if (grid < -1000) {
      iColor = "#f97316"; iText = `Pobór z sieci ${fmtKw(Math.abs(grid))} · ${hpOn ? "aktywna pompa ciepła LWZ" : "szczyt obciążenia"}`; iTag = "POBÓR SIECI";
    }
    if ($("i-dot")) { $("i-dot").style.background = iColor; $("i-dot").style.boxShadow = `0 0 10px ${iColor}`; }
    if ($("dyn-island")) $("dyn-island").style.borderColor = `${iColor}66`;
    if ($("i-text")) $("i-text").textContent = iText;
    if ($("i-tag")) { $("i-tag").textContent = iTag; $("i-tag").style.color = iColor; }
    if ($("a-inv-ring")) $("a-inv-ring").setAttribute("stroke", iColor);
    if ($("b-inv-ring")) $("b-inv-ring").setAttribute("stroke", iColor);
    if (card) {
      card.style.setProperty("--stage-border", `${iColor}55`);
      card.style.setProperty("--stage-shadow", `${iColor}22`);
    }

    this._renderSpline(pv, hm);
  }
}

class AuroraSolaxHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || ""}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">ID Falownika SolaX
          <input id="inverter_id" type="text" value="${this._config.inverter_id || "h34t10h7309001"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">ID Baterii TP30
          <input id="battery_id" type="text" value="${this._config.battery_id || "tp30ah806ad132"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">ID Elektrowni (Plant ID)
          <input id="plant_id" type="text" value="${this._config.plant_id || "1556702531429089282"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Prefiks encji Pompy Ciepła (LWZ)
          <input id="lwz_prefix" type="text" value="${this._config.lwz_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Hash pop-upa diagnostyki
          <input id="popup_hash" type="text" value="${this._config.popup_hash || "#solax-diag"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
      </div>
    `;
    ["title", "inverter_id", "battery_id", "plant_id", "lwz_prefix", "popup_hash"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 7. CARD 6: custom:aurora-blinds-hub-card
 * Spatial Obsidian + Aurora 2.5D Venetian Blinds & Covers Hub
 * Auto-detects tilt support (supported_features & 128) & Somfy My buttons,
 * live 2.5D slat-angle visualization, 1-tap tilt presets, zone/global actions
 * and Sencor SWS 12500 wind-gust protection banner.
 * ============================================================================ */
function auroraSunDirPL(azimuth) {
  if (azimuth === null || azimuth === undefined || !Number.isFinite(azimuth)) return "";
  const dirs = ["PN", "PN-WSCH", "WSCH", "PD-WSCH", "PD", "PD-ZACH", "ZACH", "PN-ZACH"];
  const idx = Math.round((((azimuth % 360) + 360) % 360) / 45) % 8;
  return dirs[idx];
}

class AuroraBlindsHubCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("aurora-blinds-hub-card-editor");
  }
  static getStubConfig() {
    return {
      title: "Żaluzje Fasadowe",
      wind_gust_entity: "sensor.weather_station_sws_12500_wind_gust",
      solar_entity: "sensor.weather_station_sws_12500_solar_irradiance",
      sun_entity: "sun.sun",
      wind_warn_kmh: 35,
      wind_alert_kmh: 45,
      tilt_presets: [0, 35, 65, 100],
      zones: [],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._activeZone = "all";
    this._activeFilter = "all";
    this._dragging = false;
    this._lastSig = "";
  }

  setConfig(config) {
    this._config = {
      title: "Żaluzje Fasadowe",
      wind_gust_entity: "sensor.weather_station_sws_12500_wind_gust",
      solar_entity: "sensor.weather_station_sws_12500_solar_irradiance",
      sun_entity: "sun.sun",
      wind_warn_kmh: 35,
      wind_alert_kmh: 45,
      tilt_presets: [0, 35, 65, 100],
      zones: [],
      ...config,
    };
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._dragging) return;
    const sig = this._computeSig();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  getCardSize() {
    return 10;
  }

  _getResolvedZones() {
    const cfgZones = Array.isArray(this._config?.zones) ? this._config.zones : [];
    if (cfgZones.length > 0) {
      return cfgZones.map((z, idx) => ({
        id: z.id || `zone_${idx}`,
        name: z.name || `Strefa ${idx + 1}`,
        icon: z.icon || "🪟",
        entities: (z.entities || []).map((item) =>
          typeof item === "string" ? { entity: item } : item
        ),
      }));
    }
    // Fallback: auto-discover all cover.* entities when no zones configured
    if (!this._hass) return [];
    const covers = Object.keys(this._hass.states)
      .filter((id) => id.startsWith("cover."))
      .sort()
      .map((entity) => ({ entity }));
    if (covers.length === 0) return [];
    return [{ id: "auto", name: "Wszystkie rolety i żaluzje", icon: "🪟", entities: covers }];
  }

  _resolveItem(item) {
    const hass = this._hass;
    const entity = item.entity;
    const st = hass?.states?.[entity];
    const rawState = st?.state || "unavailable";
    const offline = !st || rawState === "unavailable" || rawState === "unknown";
    const moving = rawState === "opening" || rawState === "closing";

    const attrs = st?.attributes || {};
    const features = Number(attrs.supported_features || 0);
    const hasTilt =
      item.supports_tilt !== undefined
        ? Boolean(item.supports_tilt)
        : !offline && ((features & 128) !== 0 || attrs.current_tilt_position !== undefined);

    const posRaw = attrs.current_position;
    const pos = Number.isFinite(Number(posRaw))
      ? Math.round(Number(posRaw))
      : rawState === "open"
      ? 100
      : 0;

    const tiltRaw = attrs.current_tilt_position;
    const tilt = hasTilt
      ? Number.isFinite(Number(tiltRaw))
        ? Math.round(Number(tiltRaw))
        : rawState === "open"
        ? 100
        : 0
      : 0;

    // Auto-detect Somfy My button if not explicitly provided
    let myButton = item.my_button || null;
    if (!myButton && hass && entity.startsWith("cover.")) {
      const candidate = `button.${entity.slice(6)}_my_position`;
      if (hass.states[candidate]) myButton = candidate;
    }

    const name = item.name || attrs.friendly_name || entity.replace(/^cover\./, "");

    let cat = "closed";
    if (offline) cat = "offline";
    else if (pos >= 85) cat = "open";
    else if (pos > 10 || (hasTilt && tilt >= 15)) cat = "tilted";

    return {
      entity,
      name,
      rawState,
      offline,
      moving,
      hasTilt,
      pos,
      tilt,
      myButton,
      cat,
    };
  }

  _computeSig() {
    if (!this._hass || !this._config) return "";
    const zones = this._getResolvedZones();
    const parts = [this._activeZone, this._activeFilter];
    for (const z of zones) {
      for (const it of z.entities) {
        const st = this._hass.states[it.entity];
        if (!st) parts.push(`${it.entity}:x`);
        else {
          parts.push(
            `${it.entity}:${st.state}:${st.attributes?.current_position ?? ""}:${st.attributes?.current_tilt_position ?? ""}`
          );
        }
      }
    }
    const wg = this._hass.states[this._config.wind_gust_entity]?.state ?? "";
    const sol = this._hass.states[this._config.solar_entity]?.state ?? "";
    const sunAz = this._hass.states[this._config.sun_entity]?.attributes?.azimuth ?? "";
    parts.push(`w:${wg}`, `s:${sol}`, `a:${Math.round(Number(sunAz) || 0)}`);
    return parts.join("|");
  }

  _escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _renderWindowSVG(b) {
    const coverFrac = b.offline ? 0.5 : (100 - b.pos) / 100;
    const innerY = 7;
    const innerH = 48;
    const blindH = Math.max(4, Math.round(innerH * coverFrac));
    const lightLevel = b.offline
      ? 0
      : Math.max(b.pos / 100, b.hasTilt ? (b.tilt / 100) * 0.72 : 0);

    const slatCount = Math.max(0, Math.floor(blindH / 5.5));
    const slatHeight = b.hasTilt
      ? Math.max(1.2, 4.4 - (b.tilt / 100) * 3.1)
      : 4.5;
    const slatColor = b.hasTilt && b.tilt >= 40 ? "#94a3b8" : "#475569";
    const slatHighlight = b.hasTilt && b.tilt >= 40 ? "#e2e8f0" : "#64748b";

    let slatsSvg = "";
    for (let i = 0; i < slatCount; i++) {
      const y = innerY + 3 + i * 5.4;
      if (y + slatHeight > innerY + blindH) break;
      slatsSvg += `<rect x="9" y="${y.toFixed(1)}" width="34" height="${slatHeight.toFixed(1)}" rx="0.8" fill="${slatColor}"/>`;
      slatsSvg += `<rect x="9" y="${y.toFixed(1)}" width="34" height="0.8" rx="0.4" fill="${slatHighlight}" opacity="0.7"/>`;
    }

    const gradId = `g_${b.entity.replace(/[^a-zA-Z0-9]/g, "_")}`;
    const skyTop = b.offline
      ? "#2a121b"
      : lightLevel > 0.5
      ? "#fde68a"
      : lightLevel > 0.15
      ? "#38bdf8"
      : "#0f172a";
    const skyBot = b.offline
      ? "#1f0b12"
      : lightLevel > 0.5
      ? "#f59e0b"
      : lightLevel > 0.15
      ? "#0369a1"
      : "#090d1a";
    const glassOp = b.offline ? 0.8 : 0.28 + lightLevel * 0.68;
    const frameStroke =
      b.cat === "open"
        ? "#fbbf24"
        : b.cat === "tilted"
        ? "#38bdf8"
        : b.cat === "offline"
        ? "#f43f5e"
        : "#334155";

    const deg = 85 - (b.tilt / 100) * 85;
    const sideMini =
      !b.offline && b.hasTilt
        ? `<g transform="translate(46,31)">
             <circle r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1" opacity="0.95"/>
             <line x1="-3" y1="0" x2="3" y2="0" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" transform="rotate(${deg.toFixed(0)})"/>
           </g>`
        : "";

    return `
      <svg class="win-svg" width="54" height="64" viewBox="0 0 52 62" data-more-info="${this._escapeHtml(b.entity)}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" stop-opacity="${glassOp.toFixed(2)}"/>
            <stop offset="100%" stop-color="${skyBot}" stop-opacity="${(glassOp * 0.7).toFixed(2)}"/>
          </linearGradient>
        </defs>
        <rect x="3" y="2" width="46" height="58" rx="6" fill="#0b1120" stroke="${frameStroke}" stroke-width="1.6"/>
        <rect x="7" y="6" width="38" height="50" rx="3" fill="url(#${gradId})"/>
        <path d="M10 52 L24 10 L30 10 L16 52 Z" fill="#ffffff" opacity="${(0.04 + lightLevel * 0.12).toFixed(2)}"/>
        <rect x="7" y="6" width="38" height="4" rx="1.5" fill="#1e293b"/>
        ${b.offline ? `<text x="26" y="36" text-anchor="middle" fill="#fb7185" font-size="14" font-weight="700">!</text>` : slatsSvg}
        ${!b.offline && blindH > 5 ? `<rect x="8.5" y="${(innerY + blindH - 1).toFixed(1)}" width="35" height="2.4" rx="1" fill="#cbd5e1" opacity="0.9"/>` : ""}
        ${sideMini}
      </svg>
    `;
  }

  _statusBadge(b) {
    if (b.offline) return { text: "OFFLINE", cls: "badge-offline" };
    if (b.rawState === "opening") return { text: `OTWIERANIE · ${b.pos}%`, cls: "badge-moving" };
    if (b.rawState === "closing") return { text: `ZAMYKANIE · ${b.pos}%`, cls: "badge-moving" };
    if (b.cat === "open") return { text: `OTWARTA · ${b.pos}%`, cls: "badge-open" };
    if (b.cat === "tilted") {
      const txt = b.hasTilt
        ? b.pos > 10
          ? `WYS ${b.pos}% · KĄT ${b.tilt}%`
          : `LAMELE ${b.tilt}%`
        : `UCHYLONA · ${b.pos}%`;
      return { text: txt, cls: "badge-tilted" };
    }
    return { text: "ZAMKNIĘTA", cls: "badge-closed" };
  }

  _callCover(service, entityIds, extra = {}) {
    if (!this._hass) return;
    const ids = Array.isArray(entityIds) ? entityIds.filter(Boolean) : [entityIds].filter(Boolean);
    if (ids.length === 0) return;
    this._hass.callService("cover", service, { entity_id: ids, ...extra });
  }

  _callMyButtons(buttonIds) {
    if (!this._hass) return;
    const ids = (Array.isArray(buttonIds) ? buttonIds : [buttonIds]).filter(Boolean);
    if (ids.length === 0) return;
    this._hass.callService("button", "press", { entity_id: ids });
  }

  _render() {
    if (!this._config) return;
    const zones = this._getResolvedZones();
    const resolvedZones = zones.map((z) => ({
      ...z,
      items: z.entities.map((it) => this._resolveItem(it)),
    }));
    const allItems = resolvedZones.flatMap((z) => z.items);
    const anyTilt = allItems.some((b) => b.hasTilt);

    const counts = { all: allItems.length, open: 0, tilted: 0, closed: 0, offline: 0 };
    for (const b of allItems) counts[b.cat]++;

    // Weather / Wind Guard
    const windGust = numState(this._hass, this._config.wind_gust_entity, null);
    const solar = numState(this._hass, this._config.solar_entity, null);
    const sunSt = this._hass?.states?.[this._config.sun_entity];
    const sunDir = sunSt ? auroraSunDirPL(Number(sunSt.attributes?.azimuth)) : "";
    const windWarn = Number(this._config.wind_warn_kmh ?? 35);
    const windAlert = Number(this._config.wind_alert_kmh ?? 45);

    let windHtml = "";
    if (windGust !== null || solar !== null) {
      const isAlert = windGust !== null && windGust >= windAlert;
      const isWarn = !isAlert && windGust !== null && windGust >= windWarn;
      const wCls = isAlert ? "wind-alert" : isWarn ? "wind-warn" : "wind-ok";
      const wTitle = isAlert
        ? "⚠️ ALARM WIATROWY · PODNIEŚ ŻALUZJE!"
        : isWarn
        ? "🌬️ SILNIEJSZY WIATR · OSTROŻNIE"
        : "● OCHRONA WIATROWA OK";
      const metaParts = [];
      if (windGust !== null) metaParts.push(`Porywy: ${windGust.toFixed(0)} km/h`);
      if (solar !== null) metaParts.push(`Słońce: ${solar.toFixed(0)} W/m²${sunDir ? ` (${sunDir})` : ""}`);
      windHtml = `
        <div class="wind-box ${wCls}">
          <div class="wind-text">
            <div class="wind-title">${wTitle}</div>
            <div class="wind-meta">${metaParts.join(" · ")}</div>
          </div>
          ${isAlert ? `<button class="btn-alert-up" data-global-action="open">▲ Podnieś wszystkie</button>` : ""}
        </div>
      `;
    }

    const filterDefs = [
      { id: "all", label: "Wszystkie", count: counts.all, dot: "#cbd5e1" },
      { id: "open", label: "Otwarte", count: counts.open, dot: "#fbbf24" },
      { id: "tilted", label: anyTilt ? "Lamele uchylone" : "Częściowo", count: counts.tilted, dot: "#38bdf8" },
      { id: "closed", label: "Zamknięte", count: counts.closed, dot: "#818cf8" },
      { id: "offline", label: "Offline", count: counts.offline, dot: counts.offline > 0 ? "#f43f5e" : "#475569" },
    ];

    const presets = Array.isArray(this._config.tilt_presets) && this._config.tilt_presets.length
      ? this._config.tilt_presets
      : [0, 35, 65, 100];

    const zonesToShow =
      this._activeZone === "all"
        ? resolvedZones
        : resolvedZones.filter((z) => z.id === this._activeZone);

    const hasAnyMy = allItems.some((b) => b.myButton);

    const zonesHtml = zonesToShow
      .map((zone) => {
        const visible = zone.items.filter(
          (b) => this._activeFilter === "all" || b.cat === this._activeFilter
        );
        if (visible.length === 0) return "";
        const zOpen = zone.items.filter((b) => b.cat === "open").length;
        const zTilt = zone.items.filter((b) => b.cat === "tilted").length;
        const zHasTilt = zone.items.some((b) => b.hasTilt);
        const zHasMy = zone.items.some((b) => b.myButton);

        return `
          <div class="zone-block">
            <div class="zone-header">
              <div class="zone-title-wrap">
                <span class="zone-icon">${this._escapeHtml(zone.icon)}</span>
                <span class="zone-name">${this._escapeHtml(zone.name)}</span>
                <span class="zone-pill">${zOpen} otw. · ${zTilt} uchyl. · ${zone.items.length} szt.</span>
              </div>
              <div class="zone-actions">
                <span class="act-lbl">Strefa:</span>
                <button class="p-btn" data-zone-action="open" data-zone-id="${this._escapeHtml(zone.id)}">▲ Góra</button>
                ${zHasTilt ? `
                  <button class="p-btn" data-zone-tilt="0" data-zone-id="${this._escapeHtml(zone.id)}">0°</button>
                  <button class="p-btn" data-zone-tilt="45" data-zone-id="${this._escapeHtml(zone.id)}">45°</button>
                  <button class="p-btn" data-zone-tilt="100" data-zone-id="${this._escapeHtml(zone.id)}">90°</button>
                ` : ""}
                ${zHasMy ? `<button class="p-btn p-my" data-zone-action="my" data-zone-id="${this._escapeHtml(zone.id)}">★ My</button>` : ""}
                <button class="p-btn" data-zone-action="close" data-zone-id="${this._escapeHtml(zone.id)}">▼ Dół</button>
              </div>
            </div>
            <div class="blinds-grid">
              ${visible.map((b) => this._renderBlindCard(b, presets)).join("")}
            </div>
          </div>
        `;
      })
      .join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f1f5f9; }
        * { box-sizing: border-box; }
        .wrap {
          background:
            radial-gradient(ellipse 85% 45% at 12% 0%, rgba(56, 189, 248, 0.14), transparent 60%),
            radial-gradient(ellipse 70% 45% at 90% 0%, rgba(251, 191, 36, 0.11), transparent 55%),
            linear-gradient(180deg, #070b17 0%, #050811 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 22px;
          padding: 18px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }
        .header {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
          padding-bottom: 14px; border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        }
        .brand { display: flex; align-items: center; gap: 11px; }
        .brand-ico {
          width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(251, 191, 36, 0.2));
          border: 1px solid rgba(56, 189, 248, 0.35); color: #7dd3fc;
        }
        .title { font-size: 18px; font-weight: 700; color: #f8fafc; line-height: 1.2; }
        .subtitle { font-size: 12px; color: #94a3b8; margin-top: 2px; }

        .wind-box {
          display: flex; align-items: center; gap: 10px; padding: 8px 13px; border-radius: 13px; border: 1px solid;
        }
        .wind-ok { background: rgba(16, 185, 129, 0.1); border-color: rgba(52, 211, 153, 0.32); }
        .wind-ok .wind-title { color: #6ee7b7; }
        .wind-warn { background: rgba(245, 158, 11, 0.13); border-color: rgba(251, 191, 36, 0.45); }
        .wind-warn .wind-title { color: #fcd34d; }
        .wind-alert {
          background: rgba(244, 63, 94, 0.16); border-color: rgba(244, 63, 94, 0.65);
          animation: windPulse 1.8s infinite;
        }
        .wind-alert .wind-title { color: #fda4af; }
        @keyframes windPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.45); }
          50% { box-shadow: 0 0 0 8px rgba(244, 63, 94, 0); }
        }
        .wind-title { font-size: 12px; font-weight: 700; }
        .wind-meta { font-size: 12px; color: #cbd5e1; margin-top: 1px; }
        .btn-alert-up {
          background: #e11d48; color: #fff; border: none; border-radius: 9px; padding: 6px 11px;
          font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
        }
        .btn-alert-up:hover { background: #f43f5e; }

        .toolbar {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
          padding: 12px 0; border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }
        .filters, .global-actions, .zone-tabs, .zone-actions {
          display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
        }
        .f-pill {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px;
          font-size: 12px; font-weight: 600; cursor: pointer; color: #cbd5e1;
          background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.18);
          transition: all 0.15s ease;
        }
        .f-pill:hover { border-color: rgba(148, 163, 184, 0.45); color: #fff; }
        .f-pill.active {
          background: rgba(56, 189, 248, 0.18); border-color: rgba(56, 189, 248, 0.65); color: #e0f2fe;
          box-shadow: 0 0 14px rgba(56, 189, 248, 0.18);
        }
        .f-dot { width: 8px; height: 8px; border-radius: 50%; }
        .f-cnt { padding: 1px 6px; border-radius: 6px; background: rgba(30, 41, 59, 0.95); font-weight: 700; color: #f1f5f9; }

        .z-tabs-row {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
          padding: 10px 0 4px;
        }
        .z-tab {
          padding: 7px 13px; border-radius: 11px; font-size: 13px; font-weight: 600; cursor: pointer;
          color: #94a3b8; background: transparent; border: 1px solid transparent; transition: all 0.15s ease;
        }
        .z-tab:hover { color: #e2e8f0; background: rgba(30, 41, 59, 0.55); }
        .z-tab.active {
          color: #f8fafc; background: rgba(30, 41, 59, 0.95); border-color: rgba(56, 189, 248, 0.45);
        }

        .act-lbl { font-size: 12px; color: #94a3b8; font-weight: 600; margin-right: 2px; }
        .p-btn {
          font-size: 12px; font-weight: 600; padding: 5px 9px; border-radius: 8px; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.2); background: rgba(30, 41, 59, 0.72); color: #cbd5e1;
          transition: all 0.15s ease;
        }
        .p-btn:hover:not(:disabled) { background: rgba(56, 189, 248, 0.2); border-color: rgba(56, 189, 248, 0.55); color: #fff; }
        .p-btn.active-tilt {
          background: rgba(56, 189, 248, 0.24); border-color: rgba(56, 189, 248, 0.78); color: #7dd3fc;
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.22);
        }
        .p-btn.p-my {
          border-color: rgba(192, 132, 252, 0.38); color: #e9d5ff; background: rgba(147, 51, 234, 0.18);
        }
        .p-btn.p-my:hover:not(:disabled) { background: rgba(168, 85, 247, 0.35); border-color: rgba(192, 132, 252, 0.78); }
        .p-btn:disabled, .ico-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .zones-list { display: flex; flex-direction: column; gap: 20px; margin-top: 14px; }
        .zone-block { display: flex; flex-direction: column; gap: 10px; }
        .zone-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 0 2px; }
        .zone-title-wrap { display: flex; align-items: center; gap: 8px; }
        .zone-icon { font-size: 16px; }
        .zone-name { font-size: 15px; font-weight: 700; color: #f1f5f9; }
        .zone-pill {
          font-size: 11px; padding: 2px 8px; border-radius: 999px;
          background: rgba(30, 41, 59, 0.85); border: 1px solid rgba(148, 163, 184, 0.2); color: #cbd5e1;
        }

        .blinds-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(285px, 1fr)); gap: 12px;
        }
        .b-card {
          position: relative; background: rgba(12, 18, 34, 0.84); border-radius: 16px;
          border: 1px solid rgba(148, 163, 184, 0.14); padding: 13px;
          display: flex; flex-direction: column; gap: 11px; overflow: hidden;
          transition: transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .b-card:hover { background: rgba(17, 25, 47, 0.94); }
        .b-card::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 2px; }
        .b-card.st-open { border-color: rgba(251, 191, 36, 0.42); box-shadow: 0 8px 24px rgba(0,0,0,0.32), 0 0 16px rgba(251,191,36,0.09); }
        .b-card.st-open::before { background: linear-gradient(90deg, transparent, #fbbf24, #fde68a, transparent); }
        .b-card.st-tilted { border-color: rgba(56, 189, 248, 0.4); box-shadow: 0 8px 24px rgba(0,0,0,0.32), 0 0 16px rgba(56,189,248,0.09); }
        .b-card.st-tilted::before { background: linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent); }
        .b-card.st-closed { border-color: rgba(99, 102, 241, 0.22); }
        .b-card.st-closed::before { background: linear-gradient(90deg, transparent, #475569, transparent); }
        .b-card.st-offline { border-color: rgba(244, 63, 94, 0.55); opacity: 0.84; }
        .b-card.st-offline::before { background: linear-gradient(90deg, transparent, #f43f5e, transparent); }

        .b-top { display: flex; align-items: flex-start; gap: 11px; }
        .win-svg { flex-shrink: 0; cursor: pointer; }
        .b-info { flex: 1; min-width: 0; }
        .b-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 6px; }
        .b-name {
          font-size: 14px; font-weight: 600; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          cursor: pointer;
        }
        .b-name:hover { color: #7dd3fc; }
        .badge {
          display: inline-block; margin-top: 4px; padding: 2px 7px; border-radius: 6px;
          font-size: 11px; font-weight: 700; letter-spacing: 0.02em; border: 1px solid;
        }
        .badge-open { background: rgba(251, 191, 36, 0.18); color: #fcd34d; border-color: rgba(251, 191, 36, 0.45); }
        .badge-tilted { background: rgba(56, 189, 248, 0.18); color: #7dd3fc; border-color: rgba(56, 189, 248, 0.45); }
        .badge-moving { background: rgba(168, 85, 247, 0.2); color: #d8b4fe; border-color: rgba(192, 132, 252, 0.5); }
        .badge-closed { background: rgba(51, 65, 85, 0.6); color: #cbd5e1; border-color: rgba(71, 85, 105, 0.65); }
        .badge-offline { background: rgba(244, 63, 94, 0.2); color: #fda4af; border-color: rgba(244, 63, 94, 0.48); }

        .b-btns { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
        .ico-btn {
          width: 28px; height: 28px; border-radius: 8px; border: 1px solid rgba(148, 163, 184, 0.2);
          background: rgba(30, 41, 59, 0.78); color: #e2e8f0; cursor: pointer; font-size: 12px;
          display: inline-flex; align-items: center; justify-content: center; transition: all 0.15s ease;
        }
        .ico-btn:hover:not(:disabled) { background: rgba(56, 189, 248, 0.24); border-color: rgba(56, 189, 248, 0.55); }
        .ico-btn.ico-my { border-color: rgba(192, 132, 252, 0.4); color: #d8b4fe; background: rgba(147, 51, 234, 0.18); }
        .ico-btn.ico-my:hover:not(:disabled) { background: rgba(168, 85, 247, 0.36); }
        .ico-btn.ico-stop { border-color: rgba(251, 191, 36, 0.5); color: #fde047; background: rgba(245, 158, 11, 0.2); }

        .tilt-presets { display: flex; align-items: center; gap: 4px; margin-top: 9px; }
        .tilt-presets .p-btn { flex: 1; padding: 3px 4px; font-size: 11px; text-align: center; }

        .sliders {
          display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
          padding-top: 9px; border-top: 1px solid rgba(148, 163, 184, 0.12);
        }
        .sliders.single { grid-template-columns: 1fr; }
        .sl-col { display: flex; flex-direction: column; gap: 5px; }
        .sl-row { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; }
        .sl-tilt-lbl { color: #7dd3fc; }
        .sl-pos-lbl { color: #fcd34d; }
        .sl-val { color: #cbd5e1; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }

        input[type="range"].a-slider {
          -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 999px;
          background: rgba(148, 163, 184, 0.22); outline: none; cursor: pointer;
        }
        input[type="range"].a-slider.sl-tilt::-webkit-slider-thumb {
          -webkit-appearance: none; width: 15px; height: 15px; border-radius: 50%;
          background: #38bdf8; border: 2px solid #e0f2fe; box-shadow: 0 0 9px rgba(56, 189, 248, 0.7);
        }
        input[type="range"].a-slider.sl-pos::-webkit-slider-thumb {
          -webkit-appearance: none; width: 15px; height: 15px; border-radius: 50%;
          background: #fbbf24; border: 2px solid #fef3c7; box-shadow: 0 0 9px rgba(251, 191, 36, 0.7);
        }

        .empty {
          padding: 28px; text-align: center; color: #94a3b8; font-size: 13px;
          background: rgba(15, 23, 42, 0.55); border-radius: 14px; border: 1px dashed rgba(148, 163, 184, 0.2);
        }
      </style>

      <div class="wrap">
        <div class="header">
          <div class="brand">
            <div class="brand-ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke-opacity="0.6"/>
                <line x1="6" y1="7" x2="18" y2="7"/>
                <line x1="6" y1="11" x2="18" y2="11"/>
                <line x1="6" y1="15" x2="18" y2="15" stroke-opacity="0.55"/>
              </svg>
            </div>
            <div>
              <div class="title">${this._escapeHtml(this._config.title)}</div>
              <div class="subtitle">${allItems.length} osłon · Podgląd 2.5D wysokości i kąta lamel</div>
            </div>
          </div>
          ${windHtml}
        </div>

        <div class="toolbar">
          <div class="filters">
            ${filterDefs
              .map(
                (f) => `
              <button class="f-pill ${this._activeFilter === f.id ? "active" : ""}" data-filter="${f.id}">
                <span class="f-dot" style="background:${f.dot}"></span>
                <span>${f.label}</span>
                <span class="f-cnt">${f.count}</span>
              </button>
            `
              )
              .join("")}
          </div>

          <div class="global-actions">
            <span class="act-lbl">Cały dom:</span>
            <button class="p-btn" data-global-action="open">▲ Otwórz</button>
            ${anyTilt ? `<button class="p-btn" data-global-tilt="45">🌤️ Cień 45°</button>` : ""}
            ${hasAnyMy ? `<button class="p-btn p-my" data-global-action="my">★ My</button>` : ""}
            <button class="p-btn" data-global-action="close">🌙 Noc 0%</button>
          </div>
        </div>

        ${resolvedZones.length > 1 ? `
          <div class="z-tabs-row">
            <div class="zone-tabs">
              <button class="z-tab ${this._activeZone === "all" ? "active" : ""}" data-zone-tab="all">
                🏠 Wszystkie (${allItems.length})
              </button>
              ${resolvedZones
                .map(
                  (z) => `
                <button class="z-tab ${this._activeZone === z.id ? "active" : ""}" data-zone-tab="${this._escapeHtml(z.id)}">
                  ${this._escapeHtml(z.icon)} ${this._escapeHtml(z.name)} (${z.items.length})
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        ` : ""}

        <div class="zones-list">
          ${zonesHtml || `<div class="empty">Brak osłon spełniających wybrany filtr.</div>`}
        </div>
      </div>
    `;

    this._bindEvents(resolvedZones, allItems);
  }

  _renderBlindCard(b, presets) {
    const badge = this._statusBadge(b);
    const dis = b.offline ? "disabled" : "";

    const tiltPresetsHtml = b.hasTilt
      ? `
        <div class="tilt-presets">
          <span class="act-lbl" style="font-size:11px;">Kąt:</span>
          ${presets
            .map((val) => {
              const active = !b.offline && Math.abs(b.tilt - val) <= 8 && b.pos < 95;
              return `<button ${dis} class="p-btn ${active ? "active-tilt" : ""}" data-entity-tilt="${val}" data-entity="${this._escapeHtml(b.entity)}">${val}%</button>`;
            })
            .join("")}
        </div>
      `
      : "";

    return `
      <div class="b-card st-${b.cat}">
        <div class="b-top">
          ${this._renderWindowSVG(b)}
          <div class="b-info">
            <div class="b-head">
              <div style="min-width:0;">
                <div class="b-name" data-more-info="${this._escapeHtml(b.entity)}" title="${this._escapeHtml(b.name)}">${this._escapeHtml(b.name)}</div>
                <span class="badge ${badge.cls}">${badge.text}</span>
              </div>
              <div class="b-btns">
                <button ${dis} class="ico-btn" title="Podnieś" data-entity-act="open" data-entity="${this._escapeHtml(b.entity)}">▲</button>
                ${b.moving ? `<button class="ico-btn ico-stop" title="Stop" data-entity-act="stop" data-entity="${this._escapeHtml(b.entity)}">■</button>` : ""}
                ${b.myButton ? `<button ${dis} class="ico-btn ico-my" title="Pozycja My" data-entity-my="${this._escapeHtml(b.myButton)}">★</button>` : ""}
                <button ${dis} class="ico-btn" title="Zamknij" data-entity-act="close" data-entity="${this._escapeHtml(b.entity)}">▼</button>
              </div>
            </div>
            ${tiltPresetsHtml}
          </div>
        </div>

        <div class="sliders ${b.hasTilt ? "" : "single"}">
          ${b.hasTilt ? `
            <div class="sl-col">
              <div class="sl-row">
                <span class="sl-tilt-lbl">Kąt lamel</span>
                <span class="sl-val" data-tilt-readout="${this._escapeHtml(b.entity)}">${b.offline ? "—" : `${b.tilt}%`}</span>
              </div>
              <input ${dis} type="range" min="0" max="100" step="5" value="${b.tilt}"
                class="a-slider sl-tilt" data-slider-tilt="${this._escapeHtml(b.entity)}" />
            </div>
          ` : ""}
          <div class="sl-col">
            <div class="sl-row">
              <span class="sl-pos-lbl">Wysokość</span>
              <span class="sl-val" data-pos-readout="${this._escapeHtml(b.entity)}">${b.offline ? "—" : `${b.pos}%`}</span>
            </div>
            <input ${dis} type="range" min="0" max="100" step="5" value="${b.pos}"
              class="a-slider sl-pos" data-slider-pos="${this._escapeHtml(b.entity)}" />
          </div>
        </div>
      </div>
    `;
  }

  _bindEvents(resolvedZones, allItems) {
    const root = this.shadowRoot;

    // Filter pills
    root.querySelectorAll("[data-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        this._activeFilter = el.getAttribute("data-filter");
        this._lastSig = "";
        this._render();
      });
    });

    // Zone tabs
    root.querySelectorAll("[data-zone-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this._activeZone = el.getAttribute("data-zone-tab");
        this._lastSig = "";
        this._render();
      });
    });

    // More info clicks
    root.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", () => openMoreInfo(this, el.getAttribute("data-more-info")));
    });

    // Global actions
    root.querySelectorAll("[data-global-action]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.getAttribute("data-global-action");
        const online = allItems.filter((b) => !b.offline);
        if (act === "open") this._callCover("open_cover", online.map((b) => b.entity));
        else if (act === "close") this._callCover("close_cover", online.map((b) => b.entity));
        else if (act === "my") this._callMyButtons(online.map((b) => b.myButton));
      });
    });
    root.querySelectorAll("[data-global-tilt]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = Number(el.getAttribute("data-global-tilt"));
        const tiltable = allItems.filter((b) => !b.offline && b.hasTilt);
        this._callCover("set_cover_tilt_position", tiltable.map((b) => b.entity), { tilt_position: val });
      });
    });

    // Zone actions
    root.querySelectorAll("[data-zone-action]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.getAttribute("data-zone-action");
        const zid = el.getAttribute("data-zone-id");
        const z = resolvedZones.find((x) => x.id === zid);
        if (!z) return;
        const online = z.items.filter((b) => !b.offline);
        if (act === "open") this._callCover("open_cover", online.map((b) => b.entity));
        else if (act === "close") this._callCover("close_cover", online.map((b) => b.entity));
        else if (act === "my") this._callMyButtons(online.map((b) => b.myButton));
      });
    });
    root.querySelectorAll("[data-zone-tilt]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = Number(el.getAttribute("data-zone-tilt"));
        const zid = el.getAttribute("data-zone-id");
        const z = resolvedZones.find((x) => x.id === zid);
        if (!z) return;
        const tiltable = z.items.filter((b) => !b.offline && b.hasTilt);
        this._callCover("set_cover_tilt_position", tiltable.map((b) => b.entity), { tilt_position: val });
      });
    });

    // Individual cover actions
    root.querySelectorAll("[data-entity-act]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.getAttribute("data-entity-act");
        const ent = el.getAttribute("data-entity");
        if (act === "open") this._callCover("open_cover", ent);
        else if (act === "close") this._callCover("close_cover", ent);
        else if (act === "stop") this._callCover("stop_cover", ent);
      });
    });
    root.querySelectorAll("[data-entity-my]").forEach((el) => {
      el.addEventListener("click", () => this._callMyButtons(el.getAttribute("data-entity-my")));
    });
    root.querySelectorAll("[data-entity-tilt]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = Number(el.getAttribute("data-entity-tilt"));
        const ent = el.getAttribute("data-entity");
        this._callCover("set_cover_tilt_position", ent, { tilt_position: val });
      });
    });

    // Smooth Tilt sliders
    root.querySelectorAll("[data-slider-tilt]").forEach((el) => {
      const ent = el.getAttribute("data-slider-tilt");
      const readout = root.querySelector(`[data-tilt-readout="${CSS.escape(ent)}"]`);
      el.addEventListener("pointerdown", () => { this._dragging = true; });
      el.addEventListener("input", () => {
        if (readout) readout.textContent = `${el.value}%`;
      });
      el.addEventListener("change", () => {
        this._dragging = false;
        this._callCover("set_cover_tilt_position", ent, { tilt_position: Number(el.value) });
      });
      el.addEventListener("pointerup", () => { this._dragging = false; });
    });

    // Smooth Position sliders
    root.querySelectorAll("[data-slider-pos]").forEach((el) => {
      const ent = el.getAttribute("data-slider-pos");
      const readout = root.querySelector(`[data-pos-readout="${CSS.escape(ent)}"]`);
      el.addEventListener("pointerdown", () => { this._dragging = true; });
      el.addEventListener("input", () => {
        if (readout) readout.textContent = `${el.value}%`;
      });
      el.addEventListener("change", () => {
        this._dragging = false;
        this._callCover("set_cover_position", ent, { position: Number(el.value) });
      });
      el.addEventListener("pointerup", () => { this._dragging = false; });
    });
  }
}

class AuroraBlindsHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || "Żaluzje Fasadowe"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja porywów wiatru (np. Sencor)
          <input id="wind_gust_entity" type="text" value="${this._config.wind_gust_entity || "sensor.weather_station_sws_12500_wind_gust"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja nasłonecznienia (W/m²)
          <input id="solar_entity" type="text" value="${this._config.solar_entity || "sensor.weather_station_sws_12500_solar_irradiance"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Próg alarmu wiatrowego (km/h)
          <input id="wind_alert_kmh" type="number" value="${this._config.wind_alert_kmh ?? 45}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <div style="font-size:12px;color:var(--secondary-text-color);">
          Strefy i listy encji (<code>zones</code>) konfiguruj w trybie YAML. Karta automatycznie wykrywa regulację kąta lamel (<code>supported_features</code>) oraz przyciski <code>button.*_my_position</code>.
        </div>
      </div>
    `;
    ["title", "wind_gust_entity", "solar_entity", "wind_alert_kmh"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        const val = key === "wind_alert_kmh" ? Number(ev.target.value) : ev.target.value;
        this._config = { ...this._config, [key]: val };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 8. CARD 7: custom:aurora-lights-hub-card (v3 — v2.2.0)
 * Spatial Obsidian + Aurora Unified Lighting Hub (Philips Hue, Govee, Twinkly)
 * - Auto-discovery of new HA light.* entities (with brand matching & zone move/hide)
 * - 2.5D SVG architectural fixture icons with dynamic RGB/CCT light cones
 * - Built-in 360° Color Wheel + CCT, sub-lights/segments & per-group 24/7 schedules
 * - 4 built-in views: Sterowanie | Harmonogramy | Sceny i Auto | Opisy
 * ============================================================================ */
const AURORA_WEEKDAYS = [
  { id: "mon", lbl: "Pn" },
  { id: "tue", lbl: "Wt" },
  { id: "wed", lbl: "Śr" },
  { id: "thu", lbl: "Cz" },
  { id: "fri", lbl: "Pt" },
  { id: "sat", lbl: "So" },
  { id: "sun", lbl: "Nd" },
];
const AURORA_ALL_DAYS = AURORA_WEEKDAYS.map((d) => d.id);

function auroraLightHex(st) {
  if (!st || st.state !== "on") return "#fbbf24";
  const rgb = st.attributes?.rgb_color;
  if (Array.isArray(rgb) && rgb.length === 3) {
    return (
      "#" +
      rgb
        .map((c) => Math.max(0, Math.min(255, Math.round(Number(c) || 0))).toString(16).padStart(2, "0"))
        .join("")
    );
  }
  const k = Number(st.attributes?.color_temp_kelvin);
  if (Number.isFinite(k) && k > 0) {
    if (k <= 2700) return "#fbbf24";
    if (k <= 3500) return "#fde68a";
    if (k <= 4500) return "#f8fafc";
    return "#bae6fd";
  }
  return "#fbbf24";
}

function auroraHexRgba(hex, alpha) {
  const clean = String(hex || "#fbbf24").replace("#", "");
  if (clean.length !== 6) return `rgba(251,191,36,${alpha})`;
  const n = parseInt(clean, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function auroraHsvToRgb(h, s, v = 1) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

function auroraFmtClock(isoStr) {
  if (!isoStr || isoStr === "unknown" || isoStr === "unavailable") return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function auroraFormatOffsetHMS(mins) {
  const total = Math.round(Number(mins) || 0);
  const sign = total < 0 ? "-" : "";
  const abs = Math.abs(total);
  const h = String(Math.floor(abs / 60)).padStart(2, "0");
  const m = String(abs % 60).padStart(2, "0");
  return `${sign}${h}:${m}:00`;
}

function auroraGuessFixture(entity, explicit, friendlyName = "", hasTwinklyMode = false) {
  if (explicit) return explicit;
  const id = String(entity || "").toLowerCase();
  const hay = `${id} ${String(friendlyName || "").toLowerCase()}`;
  if (hay.includes("ogrod") || hay.includes("taras") || hay.includes("podjazd")) return "post";
  if ((id.includes("ganek_ganek") || hay.includes("balkon")) && !hay.includes("choink")) return "wall";
  if (hay.includes("permanent") || hay.includes("strip") || hay.includes("tasma") || hay.includes("taśma")) return "strip";
  if (hay.includes("spotlight") || hay.includes("reflektor")) return "spotlight";
  if (hay.includes("flood") || hay.includes("triad")) return "flood";
  if (
    hasTwinklyMode ||
    /twinkly|lancuch|łańcuch|festavia|girland|kurtyn|icicle|strings/.test(hay) ||
    id.includes("garaz") ||
    id.includes("wejscie")
  ) {
    return "twinkly";
  }
  if (hay.includes("brzoza") || hay.includes("choink") || hay.includes("chionka")) return "tree";
  if (hay.includes("szopka") || hay.includes("gwiazd")) return "star";
  if (hay.includes("dynia") || hay.includes("szkielet")) return "pumpkin";
  if (hay.includes("hood") || hay.includes("okap") || hay.includes("oven")) return "hood";
  if (hay.includes("lampa") || hay.includes("pokoj") || hay.includes("pokój")) return "lamp";
  return "bulb";
}

function auroraFixtureSVG(type, on, color, bri) {
  const glowOp = on ? Math.max(0.22, (bri / 100) * 0.72).toFixed(2) : "0";
  const stroke = on ? color : "#64748b";
  const fill = on ? color : "#1e293b";

  if (type === "post") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<ellipse cx="20" cy="14" rx="15" ry="10" fill="${color}" opacity="${(glowOp * 0.65).toFixed(2)}"/>` : ""}
      <rect x="16" y="7" width="8" height="14" rx="1.5" fill="${fill}" fill-opacity="${on ? 0.85 : 0.35}" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="14.5" y="5.5" width="11" height="2.2" rx="1" fill="#334155"/>
      <rect x="17.5" y="21" width="5" height="13" rx="1" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
      <rect x="13" y="33.5" width="14" height="2.5" rx="1.2" fill="#334155"/>
    </svg>`;
  }
  if (type === "wall") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<polygon points="14,14 26,14 33,3 7,3" fill="${color}" opacity="${(glowOp * 0.72).toFixed(2)}"/>
              <polygon points="14,26 26,26 33,37 7,37" fill="${color}" opacity="${(glowOp * 0.72).toFixed(2)}"/>` : ""}
      <rect x="13" y="13" width="14" height="14" rx="3" fill="#0f172a" stroke="${stroke}" stroke-width="1.6"/>
      <rect x="16" y="16" width="8" height="8" rx="1.5" fill="${fill}" opacity="${on ? 0.9 : 0.32}"/>
    </svg>`;
  }
  if (type === "strip") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<path d="M5 24 Q13 10 20 20 T35 16" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" opacity="${(glowOp * 0.48).toFixed(2)}"/>` : ""}
      <path d="M5 24 Q13 10 20 20 T35 16" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="9" cy="19" r="2.2" fill="${on ? "#fde047" : "#475569"}"/>
      <circle cx="16" cy="16" r="2.2" fill="${on ? color : "#475569"}"/>
      <circle cx="24" cy="22" r="2.2" fill="${on ? "#38bdf8" : "#475569"}"/>
      <circle cx="32" cy="18" r="2.2" fill="${on ? "#c084fc" : "#475569"}"/>
    </svg>`;
  }
  if (type === "flood") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<polygon points="10,16 30,16 37,3 3,3" fill="${color}" opacity="${(glowOp * 0.72).toFixed(2)}"/>` : ""}
      <rect x="9" y="15" width="22" height="12" rx="3" fill="#1e293b" stroke="${stroke}" stroke-width="1.6"/>
      <rect x="12" y="18" width="16" height="6" rx="1.5" fill="${fill}" opacity="${on ? 0.95 : 0.3}"/>
      <path d="M14 27 L12 34 L28 34 L26 27" fill="none" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`;
  }
  if (type === "spotlight") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<polygon points="18,12 27,21 37,7 26,3" fill="${color}" opacity="${(glowOp * 0.72).toFixed(2)}"/>` : ""}
      <g transform="rotate(-35 18 20)">
        <rect x="11" y="14" width="14" height="9" rx="2.5" fill="#1e293b" stroke="${stroke}" stroke-width="1.6"/>
        <rect x="23" y="15" width="3" height="7" rx="1" fill="${fill}"/>
      </g>
      <path d="M18 24 L18 35 M14 35 L22 35" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "twinkly") {
    const pts = [
      [9, 11, "#ef4444"],
      [15, 13, "#fbbf24"],
      [21, 13, "#22c55e"],
      [27, 12, "#38bdf8"],
      [32, 10, "#c084fc"],
    ];
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      <path d="M4 9 Q20 15 36 9" fill="none" stroke="#64748b" stroke-width="1.5"/>
      ${pts
        .map(
          ([x, y, c], i) => `
        <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 16 + (i % 2) * 5}" stroke="#475569" stroke-width="1"/>
        <circle cx="${x}" cy="${y + 9}" r="${on ? 2.4 : 1.6}" fill="${on ? c : "#475569"}"/>
        <circle cx="${x}" cy="${y + 16 + (i % 2) * 5}" r="${on ? 2.6 : 1.6}" fill="${on ? color : "#475569"}"/>
      `
        )
        .join("")}
    </svg>`;
  }
  if (type === "tree") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<circle cx="20" cy="18" r="14" fill="${color}" opacity="${(glowOp * 0.42).toFixed(2)}"/>` : ""}
      <polygon points="20,5 10,20 15,20 8,30 32,30 25,20 30,20" fill="#0f172a" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="18" y="30" width="4" height="6" rx="1" fill="#475569"/>
      ${on ? `<circle cx="20" cy="12" r="1.8" fill="#fde047"/><circle cx="16" cy="22" r="1.7" fill="${color}"/><circle cx="24" cy="24" r="1.7" fill="#38bdf8"/>` : ""}
    </svg>`;
  }
  if (type === "star") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<circle cx="20" cy="20" r="14" fill="${color}" opacity="${(glowOp * 0.45).toFixed(2)}"/>` : ""}
      <polygon points="20,5 24,15 35,16 26.5,23 29,34 20,28 11,34 13.5,23 5,16 16,15" fill="${fill}" fill-opacity="${on ? 0.78 : 0.25}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`;
  }
  if (type === "pumpkin") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<ellipse cx="20" cy="22" rx="14" ry="11" fill="${color}" opacity="${(glowOp * 0.48).toFixed(2)}"/>` : ""}
      <path d="M20 8 C20 6 22 5 23 6" stroke="#34d399" stroke-width="2" stroke-linecap="round" fill="none"/>
      <ellipse cx="20" cy="22" rx="11" ry="9" fill="${fill}" fill-opacity="${on ? 0.65 : 0.28}" stroke="${stroke}" stroke-width="1.6"/>
      <polygon points="15,19 18,21 15,22" fill="${on ? "#fef08a" : "#334155"}"/>
      <polygon points="25,19 22,21 25,22" fill="${on ? "#fef08a" : "#334155"}"/>
      <path d="M15 26 Q20 29 25 26" stroke="${on ? "#fef08a" : "#334155"}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "hood") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<polygon points="9,22 31,22 36,36 4,36" fill="${color}" opacity="${(glowOp * 0.58).toFixed(2)}"/>` : ""}
      <path d="M15 7 H25 V14 L33 21 H7 L15 14 Z" fill="#1e293b" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="11" y1="21" x2="29" y2="21" stroke="${on ? color : "#475569"}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "lamp") {
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      ${on ? `<polygon points="11,22 29,22 35,35 5,35" fill="${color}" opacity="${(glowOp * 0.55).toFixed(2)}"/>` : ""}
      <polygon points="13,9 27,9 30,22 10,22" fill="${fill}" fill-opacity="${on ? 0.78 : 0.25}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="20" y1="22" x2="20" y2="33" stroke="#64748b" stroke-width="2"/>
      <rect x="13" y="33" width="14" height="2.5" rx="1.2" fill="#475569"/>
    </svg>`;
  }
  return `<svg width="40" height="40" viewBox="0 0 40 40">
    ${on ? `<circle cx="20" cy="17" r="13" fill="${color}" opacity="${(glowOp * 0.5).toFixed(2)}"/>` : ""}
    <circle cx="20" cy="17" r="8.5" fill="${fill}" fill-opacity="${on ? 0.75 : 0.25}" stroke="${stroke}" stroke-width="1.6"/>
    <rect x="16.5" y="26" width="7" height="5" rx="1.5" fill="#475569"/>
  </svg>`;
}

class AuroraLightsHubCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("aurora-lights-hub-card-editor");
  }
  static getStubConfig() {
    return {
      title: "Centrum Oświetlenia",
      sun_setting_entity: "sensor.sun_next_setting",
      sun_dusk_entity: "sensor.sun_next_dusk",
      solar_entity: "sensor.weather_station_sws_12500_solar_irradiance",
      mqtt_status_entity: "sensor.govee_integration_mqtt_status",
      hide_offline_default: true,
      auto_discover: true,
      exclude_entities: [],
      presets: [],
      aurora_automations: [],
      parameters: [],
      automations: [],
      zones: [],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._page = "control"; // control | schedules | config | help
    this._activeZone = "all";
    this._onlyOn = false;
    this._onlyNew = false;
    this._hideOffline = true;
    this._dragging = false;
    this._lastSig = "";
    this._editingPresetId = null;
    this._copiedFlash = false;
    this._copiedZonesFlash = false;
    this._copiedSchedYaml = "";
    this._expandedLights = new Set();
    this._colorPickerEntity = null;
    this._zoneAssignEntity = null;

    // Entity registry cache (for integration/platform auto-detection)
    this._entRegMap = new Map();
    this._entRegLoading = false;
    this._entRegLoaded = false;

    // Per-group schedules state (HA server automations + local fallback)
    this._haSchedulesMap = new Map();
    this._schedFetchState = new Map();
    this._schedSavedAt = new Map();
    this._haSchedulesRev = 0;
    this._editingSchedId = null;
    this._schedDraft = null;
    this._schedMsg = null;
    this._schedSaving = false;

    // Defer catch-up render when user leaves an active form control
    this.shadowRoot.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!this._hass || this._dragging) return;
        const tag = this.shadowRoot?.activeElement?.tagName;
        if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
        const sig = this._computeSig();
        if (sig !== this._lastSig) {
          this._lastSig = sig;
          this._render();
        }
      }, 60);
    });
  }

  setConfig(config) {
    this._config = {
      title: "Centrum Oświetlenia",
      sun_setting_entity: "sensor.sun_next_setting",
      sun_dusk_entity: "sensor.sun_next_dusk",
      solar_entity: "sensor.weather_station_sws_12500_solar_irradiance",
      mqtt_status_entity: "sensor.govee_integration_mqtt_status",
      hide_offline_default: true,
      auto_discover: true,
      exclude_entities: [],
      presets: [],
      aurora_automations: [],
      parameters: [],
      automations: [],
      zones: [],
      ...config,
    };
    this._hideOffline = this._config.hide_offline_default !== false;
    this._presetsState = null;
    this._zoneOverrides = this._loadZoneOverrides();
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._ensureEntityRegistry();
    this._syncHaGroupSchedules();
    const activeTag = this.shadowRoot?.activeElement?.tagName;
    if (this._dragging || activeTag === "INPUT" || activeTag === "SELECT" || activeTag === "TEXTAREA") return;
    const sig = this._computeSig();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  getCardSize() {
    return 10;
  }

  _renderIfNotEditing() {
    if (this._dragging) return;
    const tag = this.shadowRoot?.activeElement?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    this._lastSig = this._computeSig();
    this._render();
  }

  _storageKey() {
    return `aurora_lights_presets_v2_${(this._config?.title || "default").replace(/\W+/g, "_")}`;
  }

  _zoneStorageKey() {
    return `aurora_lights_zone_overrides_v1_${(this._config?.title || "default").replace(/\W+/g, "_")}`;
  }

  _schedStorageKey() {
    return `aurora_lights_schedules_v1_${(this._config?.title || "default").replace(/\W+/g, "_")}`;
  }

  _loadZoneOverrides() {
    try {
      const saved = window.localStorage.getItem(this._zoneStorageKey());
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          assign: parsed && typeof parsed.assign === "object" && parsed.assign ? parsed.assign : {},
          hidden: Array.isArray(parsed?.hidden) ? parsed.hidden : [],
        };
      }
    } catch (_) {}
    return { assign: {}, hidden: [] };
  }

  _getZoneOverrides() {
    if (!this._zoneOverrides) this._zoneOverrides = this._loadZoneOverrides();
    return this._zoneOverrides;
  }

  _saveZoneOverrides(ov) {
    this._zoneOverrides = {
      assign: { ...(ov?.assign || {}) },
      hidden: [...new Set(Array.isArray(ov?.hidden) ? ov.hidden : [])],
    };
    try {
      window.localStorage.setItem(this._zoneStorageKey(), JSON.stringify(this._zoneOverrides));
    } catch (_) {}
  }

  _ensureEntityRegistry() {
    if (this._entRegLoading || this._entRegLoaded || !this._hass?.callWS) return;
    this._entRegLoading = true;
    this._hass
      .callWS({ type: "config/entity_registry/list" })
      .then((list) => {
        if (Array.isArray(list)) {
          for (const e of list) {
            if (e?.entity_id?.startsWith("light.")) {
              this._entRegMap.set(e.entity_id, {
                platform: e.platform || "",
                area_id: e.area_id || "",
                disabled_by: e.disabled_by || null,
                hidden_by: e.hidden_by || null,
              });
            }
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        this._entRegLoaded = true;
        this._entRegLoading = false;
        if (this._hass) this._renderIfNotEditing();
      });
  }

  _getEntityMeta(eid) {
    const reg = this._entRegMap.get(eid);
    const hassEnt = this._hass?.entities?.[eid];
    if (!reg && !hassEnt) return null;
    return {
      platform: reg?.platform || hassEnt?.platform || "",
      area_id: reg?.area_id || hassEnt?.area_id || "",
      disabled_by: reg?.disabled_by ?? hassEnt?.disabled_by ?? null,
      hidden_by: reg?.hidden_by ?? hassEnt?.hidden_by ?? null,
    };
  }

  _detectLightBrand(eid, st) {
    const meta = this._getEntityMeta(eid);
    const plat = String(meta?.platform || "").toLowerCase();
    const slug = eid.replace(/^light\./, "");
    const name = String(st?.attributes?.friendly_name || "").toLowerCase();
    const hay = `${eid.toLowerCase()} ${name}`;

    if (
      plat === "twinkly" ||
      Boolean(this._hass?.states?.[`select.${slug}_mode`]) ||
      /twinkly|lancuch|łańcuch|girland|kurtyn|icicle/.test(hay)
    ) {
      return "twinkly";
    }
    if (
      plat.includes("govee") ||
      Boolean(this._hass?.states?.[`switch.${slug}_dreamview`]) ||
      Boolean(this._hass?.states?.[`switch.${slug}_music_mode`]) ||
      /govee/.test(hay)
    ) {
      return "govee";
    }
    if (plat === "hue" || /\bhue\b|festavia/.test(hay)) {
      return "hue";
    }
    if (plat === "miele" || /hood|okap/.test(hay)) {
      return "miele";
    }
    return "other";
  }

  _isIgnoredUtilityLight(eid) {
    if (/_segment_\d+$/i.test(eid)) return true;
    const meta = this._getEntityMeta(eid);
    if (meta?.disabled_by || meta?.hidden_by) return true;
    if (/_display_backlight$|_backlight$|_screen_brightness$|^light\.browser_mod/i.test(eid)) return true;
    if (meta?.platform === "esphome" && /backlight|display|lcd|screen/i.test(eid)) return true;
    return false;
  }

  _getPresets(zones) {
    if (this._presetsState) return this._presetsState;

    // 1) Try localStorage overrides saved by user in UI
    try {
      const saved = window.localStorage.getItem(this._storageKey());
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          this._presetsState = parsed;
          return this._presetsState;
        }
      }
    } catch (_) {}

    // 2) Else use YAML presets if provided
    if (Array.isArray(this._config?.presets) && this._config.presets.length) {
      this._presetsState = this._config.presets.map((p, i) => ({
        id: p.id || `preset_${i}`,
        name: p.name || `Scena ${i + 1}`,
        brightness: Number(p.brightness ?? 75),
        dreamview: Boolean(p.dreamview),
        turn_off_others: Boolean(p.turn_off_others),
        entities: Array.isArray(p.entities) ? [...p.entities] : [],
      }));
      return this._presetsState;
    }

    // 3) Smart defaults derived from zones
    const hueIds = (zones.find((z) => z.id === "hue")?.entities || []).map((e) => e.entity);
    const goveeIds = (zones.find((z) => z.id === "govee")?.entities || []).map((e) => e.entity);
    const twinklyIds = (zones.find((z) => z.id === "twinkly")?.entities || []).map((e) => e.entity);
    const xmasIds = (zones.find((z) => z.id === "seasonal")?.entities || [])
      .map((e) => e.entity)
      .filter((id) => !id.includes("dynia") && !id.includes("szkielet"));

    this._presetsState = [
      {
        id: "evening",
        name: "🌅 Wieczór",
        brightness: 65,
        dreamview: false,
        turn_off_others: false,
        entities: hueIds.length ? hueIds : zones.flatMap((z) => z.entities.map((e) => e.entity)).slice(0, 5),
      },
      {
        id: "party",
        name: "✨ Party + DV",
        brightness: 95,
        dreamview: true,
        turn_off_others: false,
        entities: goveeIds,
      },
      {
        id: "xmas",
        name: "🎄 Świąteczne",
        brightness: 90,
        dreamview: false,
        turn_off_others: false,
        entities: [...twinklyIds, ...xmasIds],
      },
    ];
    return this._presetsState;
  }

  _savePresetsLocal() {
    try {
      window.localStorage.setItem(this._storageKey(), JSON.stringify(this._presetsState || []));
    } catch (_) {}
  }

  _getResolvedZones() {
    const cfg = this._config || {};
    const overrides = this._getZoneOverrides();
    const hiddenSet = new Set([
      ...(Array.isArray(cfg.exclude_entities) ? cfg.exclude_entities : []),
      ...(overrides.hidden || []),
    ]);
    const rawCfgZones = Array.isArray(cfg.zones) ? cfg.zones : [];
    const hass = this._hass;

    if (rawCfgZones.length > 0) {
      const zones = rawCfgZones.map((z, idx) => ({
        id: z.id || `zone_${idx}`,
        name: z.name || `Strefa ${idx + 1}`,
        icon: z.icon || "",
        entities: [],
      }));
      const zoneMap = new Map(zones.map((z) => [z.id, z]));
      const discoveredExtra = [];
      const excludedIds = new Set(hiddenSet);
      const yamlParentIds = [];

      for (let idx = 0; idx < rawCfgZones.length; idx++) {
        const z = rawCfgZones[idx];
        const origZoneId = z.id || `zone_${idx}`;
        for (const rawItem of z.entities || []) {
          const item = typeof rawItem === "string" ? { entity: rawItem } : { ...rawItem };
          if (!item.entity) continue;
          excludedIds.add(item.entity);
          yamlParentIds.push(item.entity);
          if (Array.isArray(item.sub_lights)) {
            for (const s of item.sub_lights) {
              const subId = typeof s === "string" ? s : s?.entity;
              if (subId) excludedIds.add(subId);
            }
          }
          if (hiddenSet.has(item.entity)) continue;

          const reassignedId = overrides.assign?.[item.entity];
          if (reassignedId && (zoneMap.has(reassignedId) || reassignedId === "discovered")) {
            item.isAssigned = reassignedId !== origZoneId;
            if (reassignedId === "discovered") {
              discoveredExtra.push(item);
            } else {
              zoneMap.get(reassignedId).entities.push(item);
            }
          } else {
            zoneMap.get(origZoneId)?.entities.push(item);
          }
        }
      }

      if (hass?.states) {
        for (const pid of yamlParentIds) {
          const members = hass.states[pid]?.attributes?.entity_id;
          if (Array.isArray(members)) {
            for (const m of members) {
              if (typeof m === "string" && m.startsWith("light.")) excludedIds.add(m);
            }
          }
        }
      }

      if (cfg.auto_discover !== false && hass?.states) {
        const twinklyZone = zones.find((z) => z.id === "twinkly" || /twinkly/i.test(z.name));
        const goveeZone = zones.find((z) => z.id === "govee" || /govee/i.test(z.name));
        const hueZone = zones.find((z) => z.id === "hue" || /\bhue\b/i.test(z.name));

        const candidates = Object.keys(hass.states)
          .filter((eid) => eid.startsWith("light."))
          .sort();

        for (const eid of candidates) {
          if (excludedIds.has(eid)) continue;
          if (this._isIgnoredUtilityLight(eid)) continue;

          const st = hass.states[eid];
          const reassignedId = overrides.assign?.[eid];
          if (reassignedId && zoneMap.has(reassignedId)) {
            zoneMap.get(reassignedId).entities.push({
              entity: eid,
              isDiscovered: true,
              isNew: true,
              isAssigned: true,
            });
            continue;
          }
          if (reassignedId === "discovered") {
            discoveredExtra.push({
              entity: eid,
              isDiscovered: true,
              isNew: true,
              isAssigned: true,
            });
            continue;
          }

          const brand = this._detectLightBrand(eid, st);
          let targetZone = null;
          if (brand === "twinkly" && twinklyZone) targetZone = twinklyZone;
          else if (brand === "govee" && goveeZone) targetZone = goveeZone;
          else if (brand === "hue" && hueZone) targetZone = hueZone;

          if (targetZone) {
            targetZone.entities.push({
              entity: eid,
              isDiscovered: true,
              isNew: true,
              isAssigned: false,
            });
          } else {
            discoveredExtra.push({
              entity: eid,
              isDiscovered: true,
              isNew: true,
              isAssigned: false,
            });
          }
        }
      }

      if (discoveredExtra.length > 0) {
        zones.push({ id: "discovered", name: "✨ Nowo wykryte", icon: "", entities: discoveredExtra });
      }
      return zones;
    }

    if (!hass?.states || cfg.auto_discover === false) return [];
    const allIds = Object.keys(hass.states).filter((eid) => eid.startsWith("light.")).sort();
    const childMemberSet = new Set();
    for (const eid of allIds) {
      const members = hass.states[eid]?.attributes?.entity_id;
      if (Array.isArray(members) && members.length > 1) {
        for (const m of members) {
          if (typeof m === "string" && m.startsWith("light.")) childMemberSet.add(m);
        }
      }
    }

    const buckets = [
      { id: "hue", name: "Philips Hue", icon: "", entities: [] },
      { id: "govee", name: "Govee", icon: "", entities: [] },
      { id: "twinkly", name: "Twinkly / Dekoracje", icon: "", entities: [] },
      { id: "other", name: "Pozostałe oświetlenie", icon: "", entities: [] },
    ];
    const bMap = new Map(buckets.map((b) => [b.id, b]));

    for (const eid of allIds) {
      if (hiddenSet.has(eid) || childMemberSet.has(eid)) continue;
      if (this._isIgnoredUtilityLight(eid)) continue;
      const st = hass.states[eid];
      const reassigned = overrides.assign?.[eid];
      const brand = this._detectLightBrand(eid, st);
      const destId = reassigned && bMap.has(reassigned) ? reassigned : bMap.has(brand) ? brand : "other";
      bMap.get(destId).entities.push({
        entity: eid,
        isDiscovered: true,
        isNew: false,
        isAssigned: Boolean(reassigned && bMap.has(reassigned)),
      });
    }
    return buckets.filter((b) => b.entities.length > 0);
  }

  _resolveLight(item) {
    const hass = this._hass;
    const entity = item.entity;
    const st = hass?.states?.[entity];
    const raw = st?.state || "unavailable";
    const offline = !st || raw === "unavailable" || raw === "unknown";
    const on = !offline && raw === "on";
    const attrs = st?.attributes || {};
    const modes = Array.isArray(attrs.supported_color_modes) ? attrs.supported_color_modes : [];
    const supportsBri = modes.some((m) => m !== "onoff") || attrs.brightness !== undefined;
    const supportsColor = modes.some((m) => ["rgb", "rgbw", "rgbww", "hs", "xy"].includes(m));
    const bri = on
      ? Number.isFinite(Number(attrs.brightness))
        ? Math.max(1, Math.round((Number(attrs.brightness) / 255) * 100))
        : 100
      : 0;
    const color = auroraLightHex(st);
    const slug = entity.replace(/^light\./, "");

    let sceneSelect = item.scene_select || null;
    if (!sceneSelect && hass) {
      if (hass.states[`select.${slug}_scene`]) sceneSelect = `select.${slug}_scene`;
      else if (hass.states[`select.${slug}_mode`]) sceneSelect = `select.${slug}_mode`;
    }
    const selSt = sceneSelect ? hass?.states?.[sceneSelect] : null;
    const sceneOptions = Array.isArray(selSt?.attributes?.options) ? selSt.attributes.options : [];
    const sceneCurrent = selSt?.state || "";

    let dvSwitch = item.dreamview_switch || null;
    if (!dvSwitch && hass && hass.states[`switch.${slug}_dreamview`]) {
      dvSwitch = `switch.${slug}_dreamview`;
    }
    const dvOn = dvSwitch ? hass?.states?.[dvSwitch]?.state === "on" : false;

    let musicSwitch = item.music_switch || null;
    if (!musicSwitch && hass && hass.states[`switch.${slug}_music_mode`]) {
      musicSwitch = `switch.${slug}_music_mode`;
    }
    const musicOn = musicSwitch ? hass?.states?.[musicSwitch]?.state === "on" : false;

    const name = item.name || attrs.friendly_name || slug;
    const hasTwinklyMode = Boolean(hass?.states?.[`select.${slug}_mode`]);
    const fixture = auroraGuessFixture(entity, item.fixture, attrs.friendly_name || "", hasTwinklyMode);

    const subLights = this._discoverSubLights(item, st, slug);

    return {
      entity,
      name,
      fixture,
      offline,
      on,
      bri,
      color,
      supportsBri,
      supportsColor,
      sceneSelect,
      sceneOptions,
      sceneCurrent,
      dvSwitch,
      dvOn,
      musicSwitch,
      musicOn,
      subLights,
      isDiscovered: Boolean(item.isDiscovered),
      isNew: Boolean(item.isNew),
      isAssigned: Boolean(item.isAssigned),
    };
  }

  _discoverSubLights(item, st, slug) {
    const hass = this._hass;
    if (!hass) return [];
    let rawList = [];

    if (Array.isArray(item.sub_lights) && item.sub_lights.length > 0) {
      rawList = item.sub_lights.map((s, idx) =>
        typeof s === "string" ? { entity: s, name: `Punkt ${idx + 1}` } : s
      );
    } else if (Array.isArray(st?.attributes?.entity_id) && st.attributes.entity_id.length > 1) {
      // Philips Hue zone/group members
      rawList = st.attributes.entity_id.map((eid, idx) => {
        const subSt = hass.states[eid];
        const fn = subSt?.attributes?.friendly_name || eid.replace(/^light\./, "");
        const m = fn.match(/(\d+)\s*$/);
        const shortName = fn.toLowerCase().includes("post") || fn.toLowerCase().includes("pedestal")
          ? `Słupek ${m ? m[1] : idx + 1}`
          : fn;
        return { entity: eid, name: shortName };
      });
    } else {
      // Govee multi-head / segment sub-lights: light.<slug>_segment_<N>
      const prefix = `light.${slug}_segment_`;
      const segIds = Object.keys(hass.states)
        .filter((k) => k.startsWith(prefix))
        .sort((a, b) => {
          const na = parseInt(a.slice(prefix.length), 10) || 0;
          const nb = parseInt(b.slice(prefix.length), 10) || 0;
          return na - nb;
        });
      if (segIds.length > 0) {
        rawList = segIds.map((eid) => {
          const num = eid.slice(prefix.length);
          return { entity: eid, name: segIds.length <= 6 ? `Reflektor ${num}` : `Seg ${num}`, num };
        });
      }
    }

    return rawList.map((entry, idx) => {
      const subSt = hass.states[entry.entity];
      const raw = subSt?.state || "unavailable";
      const offline = !subSt || raw === "unavailable" || raw === "unknown";
      const on = !offline && raw === "on";
      const attrs = subSt?.attributes || {};
      const modes = Array.isArray(attrs.supported_color_modes) ? attrs.supported_color_modes : [];
      const supportsBri = modes.some((m) => m !== "onoff") || attrs.brightness !== undefined;
      const supportsColor = modes.some((m) => ["rgb", "rgbw", "rgbww", "hs", "xy"].includes(m));
      const bri = on
        ? Number.isFinite(Number(attrs.brightness))
          ? Math.max(1, Math.round((Number(attrs.brightness) / 255) * 100))
          : 100
        : 0;
      return {
        entity: entry.entity,
        name: entry.name || attrs.friendly_name || `Punkt ${idx + 1}`,
        num: entry.num || String(idx + 1),
        offline,
        on,
        bri,
        color: auroraLightHex(subSt),
        supportsBri,
        supportsColor,
      };
    });
  }

  /* ---- GROUP SCHEDULES: STORAGE, HA API SYNC & PAYLOAD BUILDER ---- */
  _loadLocalSchedules() {
    try {
      const raw = window.localStorage.getItem(this._schedStorageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  _saveLocalSchedules(list) {
    try {
      window.localStorage.setItem(this._schedStorageKey(), JSON.stringify(Array.isArray(list) ? list : []));
    } catch (_) {}
  }

  _upsertLocalSchedule(sched) {
    if (!sched?.id) return;
    const list = this._loadLocalSchedules().filter((x) => x?.id !== sched.id);
    list.push({ ...sched });
    this._saveLocalSchedules(list);
  }

  _removeLocalSchedule(schedId) {
    const list = this._loadLocalSchedules().filter((x) => x?.id !== schedId);
    this._saveLocalSchedules(list);
  }

  _getOutdoorEntityIds(zones) {
    const out = [];
    const seen = new Set();
    for (const z of zones || []) {
      if (z.id === "rooms" || /pokoje|wnętrz|kitchen|kuchni/i.test(z.name || "")) continue;
      for (const it of z.entities || []) {
        const eid = typeof it === "string" ? it : it.entity;
        if (eid && !seen.has(eid)) {
          seen.add(eid);
          out.push(eid);
        }
      }
    }
    return out;
  }

  _getZoneEntities(zones, zoneId) {
    if (!zoneId) return [];
    if (zoneId === "__all_outdoor__") return this._getOutdoorEntityIds(zones);
    const z = (zones || []).find((x) => x.id === zoneId);
    if (!z) return [];
    const items = z.items || z.entities || [];
    return [...new Set(items.map((it) => (typeof it === "string" ? it : it.entity)).filter(Boolean))];
  }

  _getZoneName(zones, zoneId) {
    if (zoneId === "__all_outdoor__") return "Wszystkie zewnętrzne";
    return (zones || []).find((z) => z.id === zoneId)?.name || "Własna grupa";
  }

  _normalizeSched(raw) {
    const weekdays = Array.isArray(raw?.weekdays)
      ? AURORA_ALL_DAYS.filter((d) => raw.weekdays.includes(d))
      : [...AURORA_ALL_DAYS];
    return {
      id: String(raw?.id || ""),
      name: String(raw?.name || "Harmonogram grupy"),
      enabled: raw?.enabled !== false,
      targetMode: raw?.targetMode === "custom" ? "custom" : "zone",
      zoneId: String(raw?.zoneId || ""),
      zoneName: String(raw?.zoneName || ""),
      entities: [...new Set(Array.isArray(raw?.entities) ? raw.entities.filter(Boolean) : [])],
      onMode: ["sunset", "time", "none"].includes(raw?.onMode) ? raw.onMode : "sunset",
      onOffsetMin: Math.max(-60, Math.min(120, Number(raw?.onOffsetMin ?? 0))),
      onTime: String(raw?.onTime || "17:00").slice(0, 5),
      smartDusk: Boolean(raw?.smartDusk),
      smartDuskThreshold: Math.max(5, Math.min(120, Number(raw?.smartDuskThreshold ?? 25))),
      onlyWhenDark: raw?.onlyWhenDark !== false,
      offMode: ["time", "sunrise", "none"].includes(raw?.offMode) ? raw.offMode : "time",
      offTime: String(raw?.offTime || "23:00").slice(0, 5),
      offOffsetMin: Math.max(-60, Math.min(120, Number(raw?.offOffsetMin ?? 0))),
      weekdays: weekdays.length ? weekdays : [...AURORA_ALL_DAYS],
      actionMode: raw?.actionMode === "brightness" ? "brightness" : "preserve",
      brightness: Math.max(1, Math.min(100, Number(raw?.brightness ?? 80))),
      dreamview: Boolean(raw?.dreamview),
    };
  }

  _parseHaAutomationConfig(raw, fallbackId) {
    const desc = String(raw?.description || "");
    const m = desc.match(/\[AURORA_SCHED:(\{[\s\S]*\})\]\s*$/);
    if (m) {
      try {
        const parsed = JSON.parse(m[1]);
        return this._normalizeSched({
          ...parsed,
          id: raw?.id || parsed.id || fallbackId,
          name: parsed.name || String(raw?.alias || "").replace(/^Aurora:\s*/i, "") || fallbackId,
        });
      } catch (_) {}
    }

    // Fallback: best-effort reconstruction from raw HA triggers & actions
    const triggers = Array.isArray(raw?.triggers) ? raw.triggers : Array.isArray(raw?.trigger) ? raw.trigger : [];
    const actions = Array.isArray(raw?.actions) ? raw.actions : Array.isArray(raw?.action) ? raw.action : [];
    const entities = new Set();
    const collectEnts = (node) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        node.forEach(collectEnts);
        return;
      }
      if (node.target?.entity_id) {
        const list = Array.isArray(node.target.entity_id) ? node.target.entity_id : [node.target.entity_id];
        list.forEach((e) => typeof e === "string" && e.startsWith("light.") && entities.add(e));
      }
      Object.values(node).forEach(collectEnts);
    };
    collectEnts(actions);

    let onMode = "none";
    let onTime = "17:00";
    let offMode = "none";
    let offTime = "23:00";
    for (const tr of triggers) {
      const trigType = tr?.platform || tr?.trigger;
      if (tr?.id === "turn_off") {
        if (trigType === "sun" && tr?.event === "sunrise") offMode = "sunrise";
        else if (trigType === "time") {
          offMode = "time";
          offTime = String(tr.at || "23:00").slice(0, 5);
        }
      } else if (tr?.id === "turn_on") {
        if (trigType === "sun" && tr?.event === "sunset") onMode = "sunset";
        else if (trigType === "time") {
          onMode = "time";
          onTime = String(tr.at || "17:00").slice(0, 5);
        }
      }
    }
    return this._normalizeSched({
      id: raw?.id || fallbackId,
      name: String(raw?.alias || fallbackId).replace(/^Aurora:\s*/i, ""),
      targetMode: "custom",
      entities: [...entities],
      onMode,
      onTime,
      offMode,
      offTime,
    });
  }

  _syncHaGroupSchedules() {
    if (!this._hass?.states) return;
    const liveIds = new Set();
    for (const [eid, st] of Object.entries(this._hass.states)) {
      if (!eid.startsWith("automation.")) continue;
      const cfgId = st?.attributes?.id;
      if (typeof cfgId !== "string" || !cfgId.startsWith("aurora_lights_sched_")) continue;
      liveIds.add(cfgId);
      if (this._schedFetchState.has(cfgId) || !this._hass.callApi) continue;

      this._schedFetchState.set(cfgId, "pending");
      this._hass
        .callApi("GET", `config/automation/config/${encodeURIComponent(cfgId)}`)
        .then((raw) => {
          const parsed = this._parseHaAutomationConfig(raw, cfgId);
          this._haSchedulesMap.set(cfgId, parsed);
          this._schedFetchState.set(cfgId, "loaded");
          this._upsertLocalSchedule(parsed);
          this._haSchedulesRev++;
          this._renderIfNotEditing();
        })
        .catch(() => {
          this._schedFetchState.set(cfgId, "error");
          this._haSchedulesRev++;
          this._renderIfNotEditing();
        });
    }

    // Remove stale cached server automations that were deleted externally (after 15s grace window)
    const now = Date.now();
    for (const cfgId of [...this._haSchedulesMap.keys()]) {
      if (liveIds.has(cfgId)) continue;
      const savedAt = this._schedSavedAt.get(cfgId) || 0;
      if (this._schedFetchState.get(cfgId) === "loaded" && now - savedAt > 15000) {
        this._haSchedulesMap.delete(cfgId);
        this._schedFetchState.delete(cfgId);
        this._haSchedulesRev++;
      }
    }
  }

  _formatOffsetLabel(mins) {
    const n = Math.round(Number(mins) || 0);
    if (n === 0) return "0 min";
    return `${n > 0 ? "+" : ""}${n} min`;
  }

  _formatScheduleSummary(sched) {
    let onStr = "Ręczne WŁ";
    if (sched.onMode === "sunset") {
      onStr = `Zachód${sched.onOffsetMin ? ` ${this._formatOffsetLabel(sched.onOffsetMin)}` : ""}${sched.smartDusk ? " (+Sencor)" : ""}`;
    } else if (sched.onMode === "time") {
      onStr = `${sched.onTime}${sched.onlyWhenDark ? " (gdy ciemno)" : ""}`;
    }

    let offStr = "Brak WYŁ";
    if (sched.offMode === "time") offStr = sched.offTime;
    else if (sched.offMode === "sunrise") {
      offStr = `Wschód${sched.offOffsetMin ? ` ${this._formatOffsetLabel(sched.offOffsetMin)}` : ""}`;
    }

    const days = sched.weekdays || AURORA_ALL_DAYS;
    let dayStr = "Codziennie";
    if (days.length === 5 && ["mon", "tue", "wed", "thu", "fri"].every((d) => days.includes(d))) {
      dayStr = "Pn–Pt";
    } else if (days.length === 2 && days.includes("sat") && days.includes("sun")) {
      dayStr = "Weekend";
    } else if (days.length < 7) {
      dayStr = days.map((d) => AURORA_WEEKDAYS.find((x) => x.id === d)?.lbl || d).join(", ");
    }

    const actStr = sched.actionMode === "brightness" ? `${sched.brightness}%${sched.dreamview ? " + DV" : ""}` : "Zachowaj kolory";
    return `${onStr} → ${offStr} · ${dayStr} · ${actStr}`;
  }

  _getMergedSchedules(zones) {
    const hass = this._hass;
    const liveByCfgId = new Map();
    if (hass?.states) {
      for (const [eid, st] of Object.entries(hass.states)) {
        if (!eid.startsWith("automation.")) continue;
        const cfgId = st?.attributes?.id;
        if (typeof cfgId === "string" && cfgId.startsWith("aurora_lights_sched_")) {
          liveByCfgId.set(cfgId, {
            haEntityId: eid,
            enabled: st.state === "on",
            lastTriggered: st.attributes?.last_triggered || null,
            friendlyName: st.attributes?.friendly_name || cfgId,
          });
        }
      }
    }

    const localList = this._loadLocalSchedules();
    const localMap = new Map(localList.filter((x) => x?.id).map((x) => [x.id, x]));
    const allIds = new Set([...this._haSchedulesMap.keys(), ...localMap.keys(), ...liveByCfgId.keys()]);

    const result = [];
    for (const cfgId of allIds) {
      const serverObj = this._haSchedulesMap.get(cfgId);
      const localObj = localMap.get(cfgId);
      const live = liveByCfgId.get(cfgId);
      const base = serverObj || localObj;
      let normalized;
      let readonlyStub = false;
      if (base) {
        normalized = this._normalizeSched(base);
      } else {
        readonlyStub = true;
        normalized = this._normalizeSched({
          id: cfgId,
          name: String(live?.friendlyName || cfgId).replace(/^Aurora:\s*/i, ""),
          targetMode: "custom",
          entities: [],
          onMode: "none",
          offMode: "none",
        });
      }

      const zoneCurrentIds = normalized.targetMode === "zone" && normalized.zoneId
        ? this._getZoneEntities(zones, normalized.zoneId)
        : [];
      const curSet = new Set(normalized.entities);
      const missingInSched = zoneCurrentIds.filter((e) => !curSet.has(e));

      result.push({
        ...normalized,
        enabled: live ? live.enabled : normalized.enabled,
        haEntityId: live?.haEntityId || null,
        lastTriggered: live?.lastTriggered || null,
        syncedWithHa: Boolean(live || serverObj),
        readonlyStub,
        zoneSyncNeeded: missingInSched.length,
        zoneCurrentIds,
      });
    }

    return result.sort((a, b) => a.name.localeCompare(b.name, "pl"));
  }

  _createDefaultScheduleDraft(zones, zoneId = "") {
    const rand = Math.random().toString(36).slice(2, 6);
    const ts = Date.now().toString(36).slice(-4);
    const isCustom = !zoneId || zoneId === "custom";
    const safeSlug = String(zoneId || "custom").replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "").toLowerCase() || "grupa";
    const id = `aurora_lights_sched_${safeSlug}_${ts}${rand}`;

    const zoneName = isCustom ? "Własna grupa" : this._getZoneName(zones, zoneId);
    const entities = isCustom ? [] : this._getZoneEntities(zones, zoneId);
    return this._normalizeSched({
      id,
      name: isCustom ? "Własna grupa — Wieczór" : `${zoneName} — Wieczór`,
      enabled: true,
      targetMode: isCustom ? "custom" : "zone",
      zoneId: isCustom ? "" : zoneId,
      zoneName,
      entities,
      onMode: "sunset",
      onOffsetMin: 0,
      onTime: "17:00",
      smartDusk: false,
      smartDuskThreshold: 25,
      onlyWhenDark: true,
      offMode: "time",
      offTime: "23:00",
      offOffsetMin: 0,
      weekdays: [...AURORA_ALL_DAYS],
      actionMode: "preserve",
      brightness: 80,
      dreamview: false,
    });
  }

  _buildHaAutomationPayload(rawSched, allItems = []) {
    const sched = this._normalizeSched(rawSched);
    if (!sched.entities.length) return { error: "Wybierz co najmniej jedną lampę w grupie." };
    if (!sched.weekdays.length) return { error: "Zaznacz co najmniej jeden dzień tygodnia." };
    if (sched.onMode === "none" && sched.offMode === "none") {
      return { error: "Wybierz co najmniej jedną akcję WŁ lub WYŁ." };
    }

    const triggers = [];
    const branches = [];
    const onDays = AURORA_ALL_DAYS.filter((d) => sched.weekdays.includes(d));
    const needDayFilter = onDays.length > 0 && onDays.length < 7;
    const onTimeFull = `${sched.onTime}:00`;
    const offTimeFull = `${sched.offTime}:00`;

    // Build Turn-ON action sequence
    const seqOn = [];
    if (sched.actionMode === "brightness") {
      seqOn.push({
        service: "light.turn_on",
        target: { entity_id: [...sched.entities] },
        data: { brightness_pct: sched.brightness },
      });
      if (sched.dreamview) {
        const dvSet = new Set();
        for (const eid of sched.entities) {
          const item = allItems.find((x) => x.entity === eid);
          const slug = eid.replace(/^light\./, "");
          const dv = item?.dvSwitch || (this._hass?.states?.[`switch.${slug}_dreamview`] ? `switch.${slug}_dreamview` : null);
          if (dv) dvSet.add(dv);
        }
        if (dvSet.size > 0) {
          seqOn.push({
            service: "switch.turn_on",
            target: { entity_id: [...dvSet] },
          });
        }
      }
    } else {
      // Pure light.turn_on without brightness/color overrides preserves Hue/Govee/Twinkly state
      seqOn.push({
        service: "light.turn_on",
        target: { entity_id: [...sched.entities] },
      });
    }

    if (sched.onMode === "sunset") {
      triggers.push({
        platform: "sun",
        event: "sunset",
        offset: auroraFormatOffsetHMS(sched.onOffsetMin),
        id: "turn_on",
      });
    } else if (sched.onMode === "time") {
      triggers.push({
        platform: "time",
        at: onTimeFull,
        id: "turn_on",
      });
    }

    if (sched.onMode !== "none") {
      const onConds = [{ condition: "trigger", id: "turn_on" }];
      if (needDayFilter) onConds.push({ condition: "time", weekday: onDays });
      if (sched.onMode === "time" && sched.onlyWhenDark) {
        onConds.push({ condition: "state", entity_id: "sun.sun", state: "below_horizon" });
      }
      branches.push({ conditions: onConds, sequence: seqOn });

      if (sched.onMode === "sunset" && sched.smartDusk && this._config?.solar_entity) {
        triggers.push({
          platform: "numeric_state",
          entity_id: this._config.solar_entity,
          below: sched.smartDuskThreshold,
          for: { minutes: 3 },
          id: "turn_on_solar",
        });
        const solarTimeCond = { condition: "time", after: "13:30:00" };
        if (sched.offMode === "time" && sched.offTime > "13:30") {
          solarTimeCond.before = offTimeFull;
        }
        if (needDayFilter) solarTimeCond.weekday = onDays;
        branches.push({
          conditions: [
            { condition: "trigger", id: "turn_on_solar" },
            solarTimeCond,
            { condition: "numeric_state", entity_id: "sun.sun", attribute: "elevation", below: 12 },
          ],
          sequence: seqOn.map((s) => ({ ...s, target: { ...s.target } })),
        });
      }
    }

    if (sched.offMode !== "none") {
      const crossesMidnight =
        (sched.offMode === "sunrise" && sched.onMode !== "none") ||
        (sched.offMode === "time" && sched.onMode === "time" && sched.offTime <= sched.onTime) ||
        (sched.offMode === "time" && sched.onMode === "sunset" && sched.offTime < "12:00");

      const offDays =
        crossesMidnight && needDayFilter
          ? AURORA_ALL_DAYS.filter((d) =>
              onDays.some((od) => AURORA_ALL_DAYS[(AURORA_ALL_DAYS.indexOf(od) + 1) % 7] === d)
            )
          : onDays;

      if (sched.offMode === "time") {
        triggers.push({ platform: "time", at: offTimeFull, id: "turn_off" });
      } else if (sched.offMode === "sunrise") {
        triggers.push({
          platform: "sun",
          event: "sunrise",
          offset: auroraFormatOffsetHMS(sched.offOffsetMin),
          id: "turn_off",
        });
      }

      const offConds = [{ condition: "trigger", id: "turn_off" }];
      if (needDayFilter) offConds.push({ condition: "time", weekday: offDays });
      branches.push({
        conditions: offConds,
        sequence: [{ service: "light.turn_off", target: { entity_id: [...sched.entities] } }],
      });
    }

    const meta = {
      id: sched.id,
      name: sched.name,
      targetMode: sched.targetMode,
      zoneId: sched.zoneId,
      zoneName: sched.zoneName,
      entities: [...sched.entities],
      onMode: sched.onMode,
      onOffsetMin: sched.onOffsetMin,
      onTime: sched.onTime,
      smartDusk: sched.smartDusk,
      smartDuskThreshold: sched.smartDuskThreshold,
      onlyWhenDark: sched.onlyWhenDark,
      offMode: sched.offMode,
      offTime: sched.offTime,
      offOffsetMin: sched.offOffsetMin,
      weekdays: onDays,
      actionMode: sched.actionMode,
      brightness: sched.brightness,
      dreamview: sched.dreamview,
    };

    const summary = this._formatScheduleSummary(meta);
    return {
      payload: {
        id: sched.id,
        alias: `Aurora: ${sched.name || sched.zoneName || "Harmonogram grupy"}`,
        description: `${summary}\n[AURORA_SCHED:${JSON.stringify(meta)}]`,
        mode: "single",
        trigger: triggers,
        condition: [],
        action: [{ choose: branches }],
      },
      meta,
    };
  }

  _yamlScalar(val) {
    if (typeof val === "number" || typeof val === "boolean") return String(val);
    const s = String(val ?? "");
    if (!s.length || /[\n\r:#{}\[\],&*?|<>=!%@`"'\\]|^\s|\s$/.test(s)) {
      return JSON.stringify(s);
    }
    return s;
  }

  _toYamlLines(val, indent = 0) {
    const pad = " ".repeat(indent);
    if (Array.isArray(val)) {
      if (!val.length) return [`${pad}[]`];
      const out = [];
      for (const item of val) {
        if (item && typeof item === "object") {
          const sub = this._toYamlLines(item, indent + 2);
          if (sub.length) {
            out.push(`${pad}- ${sub[0].trimStart()}`);
            for (let i = 1; i < sub.length; i++) out.push(sub[i]);
          }
        } else {
          out.push(`${pad}- ${this._yamlScalar(item)}`);
        }
      }
      return out;
    }
    if (val && typeof val === "object") {
      const entries = Object.entries(val);
      if (!entries.length) return [`${pad}{}`];
      const out = [];
      for (const [k, v] of entries) {
        if (Array.isArray(v)) {
          if (!v.length) out.push(`${pad}${k}: []`);
          else {
            out.push(`${pad}${k}:`);
            out.push(...this._toYamlLines(v, indent + 2));
          }
        } else if (v && typeof v === "object") {
          out.push(`${pad}${k}:`);
          out.push(...this._toYamlLines(v, indent + 2));
        } else {
          out.push(`${pad}${k}: ${this._yamlScalar(v)}`);
        }
      }
      return out;
    }
    return [`${pad}${this._yamlScalar(val)}`];
  }

  _automationPayloadToYaml(payload) {
    const lines = this._toYamlLines(payload, 2);
    if (!lines.length) return "";
    lines[0] = `- ${lines[0].trimStart()}`;
    return lines.join("\n");
  }

  async _saveScheduleToHa(draft, zones, allItems) {
    const next = { ...draft };
    if (next.targetMode === "zone" && next.zoneId) {
      const zEnts = this._getZoneEntities(zones, next.zoneId);
      if (zEnts.length) next.entities = zEnts;
      next.zoneName = this._getZoneName(zones, next.zoneId);
    }
    const built = this._buildHaAutomationPayload(next, allItems);
    if (built.error) {
      this._schedMsg = { type: "err", text: built.error };
      this._render();
      return;
    }

    this._schedSaving = true;
    this._schedMsg = null;
    this._render();

    const savedMeta = { ...built.meta, enabled: next.enabled !== false };
    this._upsertLocalSchedule(savedMeta);
    this._schedSavedAt.set(next.id, Date.now());

    try {
      if (!this._hass?.callApi) throw new Error("Brak połączenia callApi z Home Assistant");
      await this._hass.callApi("POST", `config/automation/config/${encodeURIComponent(next.id)}`, built.payload);
      this._haSchedulesMap.set(next.id, savedMeta);
      this._schedFetchState.set(next.id, "loaded");
      this._haSchedulesRev++;
      this._editingSchedId = next.id;
      this._schedDraft = this._normalizeSched(savedMeta);

      // Sync desired enabled/disabled state if automation already exists
      const liveEntry = Object.entries(this._hass.states || {}).find(
        ([eid, st]) => eid.startsWith("automation.") && st?.attributes?.id === next.id
      );
      if (liveEntry) {
        const [eid, st] = liveEntry;
        const want = savedMeta.enabled ? "on" : "off";
        if (st.state !== want) {
          this._hass.callService("automation", want === "on" ? "turn_on" : "turn_off", { entity_id: eid }).catch(() => {});
        }
      }
      this._schedMsg = {
        type: "ok",
        text: "✓ Zapisano harmonogram w Home Assistant — działa 24/7 na serwerze dla wszystkich urządzeń.",
      };
    } catch (err) {
      const msg = err?.message || err?.body?.message || "API automatyzacji niedostępne lub brak uprawnień administratora";
      this._haSchedulesRev++;
      this._editingSchedId = next.id;
      this._schedDraft = this._normalizeSched(savedMeta);
      this._schedMsg = {
        type: "warn",
        text: `Zapisano lokalnie (nie zapisano w API HA: ${msg}). Użyj przycisku "📋 Kopiuj YAML", aby wkleić regułę do automations.yaml.`,
      };
    } finally {
      this._schedSaving = false;
      this._lastSig = "";
      this._render();
    }
  }

  async _deleteScheduleFromHa(schedId) {
    if (!schedId) return;
    if (schedId !== "__new__") {
      try {
        await this._hass?.callApi?.("DELETE", `config/automation/config/${encodeURIComponent(schedId)}`);
      } catch (_) {}
      this._haSchedulesMap.delete(schedId);
      this._schedFetchState.delete(schedId);
      this._removeLocalSchedule(schedId);
      this._haSchedulesRev++;
    }
    if (this._editingSchedId === schedId) {
      this._editingSchedId = null;
      this._schedDraft = null;
    }
    this._schedMsg = { type: "ok", text: "Usunięto harmonogram grupy." };
    this._lastSig = "";
    this._render();
  }

  async _resyncZoneSchedule(sched, zones, allItems) {
    const freshEnts = this._getZoneEntities(zones, sched.zoneId);
    if (!freshEnts.length) return;
    await this._saveScheduleToHa({ ...sched, entities: freshEnts }, zones, allItems);
  }

  _toggleScheduleEnabled(sched) {
    if (!sched) return;
    if (sched.haEntityId && this._hass) {
      this._hass.callService("automation", "toggle", { entity_id: sched.haEntityId });
      return;
    }
    const next = { ...sched, enabled: !sched.enabled };
    this._upsertLocalSchedule(next);
    this._haSchedulesRev++;
    this._lastSig = "";
    this._render();
  }

  _testScheduleAction(sched, turnOn, allItems) {
    if (!this._hass || !sched?.entities?.length) return;
    const onlineIds = sched.entities.filter((eid) => {
      const s = this._hass.states[eid]?.state;
      return s && s !== "unavailable" && s !== "unknown";
    });
    const ids = onlineIds.length ? onlineIds : sched.entities;
    if (!turnOn) {
      this._hass.callService("light", "turn_off", { entity_id: ids });
      return;
    }
    if (sched.actionMode === "brightness") {
      this._hass.callService("light", "turn_on", { entity_id: ids, brightness_pct: Number(sched.brightness || 80) });
      if (sched.dreamview) {
        const dvs = ids
          .map((eid) => allItems.find((x) => x.entity === eid)?.dvSwitch)
          .filter(Boolean);
        if (dvs.length) this._hass.callService("switch", "turn_on", { entity_id: dvs });
      }
    } else {
      this._hass.callService("light", "turn_on", { entity_id: ids });
    }
  }

  _zonesToYaml(zones, allItems) {
    const byId = new Map(allItems.map((l) => [l.entity, l]));
    const lines = ["zones:"];
    for (const z of zones) {
      if (!z.entities?.length) continue;
      lines.push(`  - id: ${z.id}`);
      lines.push(`    name: ${this._yamlScalar(z.name)}`);
      lines.push("    entities:");
      for (const raw of z.entities) {
        const eid = typeof raw === "string" ? raw : raw.entity;
        const resolved = byId.get(eid);
        const item = typeof raw === "string" ? { entity: raw } : raw;
        const name = item.name || resolved?.name;
        const fixture = item.fixture || resolved?.fixture;
        const sceneSel = item.scene_select || resolved?.sceneSelect;
        const dvSw = item.dreamview_switch || resolved?.dvSwitch;
        const muSw = item.music_switch || resolved?.musicSwitch;
        lines.push(`      - entity: ${eid}`);
        if (name) lines.push(`        name: ${this._yamlScalar(name)}`);
        if (fixture) lines.push(`        fixture: ${fixture}`);
        if (sceneSel) lines.push(`        scene_select: ${sceneSel}`);
        if (dvSw) lines.push(`        dreamview_switch: ${dvSw}`);
        if (muSw) lines.push(`        music_switch: ${muSw}`);
      }
    }
    return lines.join("\n");
  }

  _computeSig() {
    if (!this._hass || !this._config) return "";
    const zones = this._getResolvedZones();
    const overrides = this._getZoneOverrides();
    const parts = [
      this._page,
      this._activeZone,
      this._onlyOn ? "1" : "0",
      this._onlyNew ? "1" : "0",
      this._hideOffline ? "1" : "0",
      this._editingPresetId || "",
      this._copiedFlash ? "1" : "0",
      this._copiedZonesFlash ? "1" : "0",
      this._copiedSchedYaml || "",
      [...this._expandedLights].sort().join(","),
      this._colorPickerEntity || "",
      this._zoneAssignEntity || "",
      this._entRegLoaded ? "1" : "0",
      this._haSchedulesRev,
      this._editingSchedId || "",
      this._schedSaving ? "1" : "0",
      this._schedMsg?.text || "",
      (overrides.hidden || []).join(","),
      Object.entries(overrides.assign || {}).map(([k, v]) => `${k}=${v}`).join(","),
    ];
    for (const z of zones) {
      parts.push(`z:${z.id}:${z.entities.length}`);
      for (const it of z.entities) {
        const st = this._hass.states[it.entity];
        parts.push(
          st
            ? `${it.entity}:${st.state}:${st.attributes?.brightness ?? ""}:${(st.attributes?.rgb_color || []).join(",")}:${it.isNew ? 1 : 0}`
            : `${it.entity}:x`
        );
        const slug = it.entity.replace(/^light\./, "");
        const selId = it.scene_select || `select.${slug}_scene`;
        const modId = `select.${slug}_mode`;
        if (this._hass.states[selId]) parts.push(`s:${this._hass.states[selId].state}`);
        else if (this._hass.states[modId]) parts.push(`m:${this._hass.states[modId].state}`);
        const dvId = it.dreamview_switch || `switch.${slug}_dreamview`;
        if (this._hass.states[dvId]) parts.push(`d:${this._hass.states[dvId].state}`);
        const muId = it.music_switch || `switch.${slug}_music_mode`;
        if (this._hass.states[muId]) parts.push(`u:${this._hass.states[muId].state}`);
        if (this._expandedLights.has(it.entity)) {
          const subs = this._discoverSubLights(it, st, slug);
          for (const sl of subs) {
            parts.push(`sub:${sl.entity}:${sl.on ? 1 : 0}:${sl.bri}:${sl.color}`);
          }
        }
      }
    }
    for (const [eid, st] of Object.entries(this._hass.states)) {
      if (eid.startsWith("automation.") && String(st?.attributes?.id || "").startsWith("aurora_lights_sched_")) {
        parts.push(`as:${eid}:${st.state}:${st.attributes?.friendly_name || ""}`);
      }
    }
    for (const a of [...(this._config.aurora_automations || []), ...(this._config.automations || [])]) {
      const eid = typeof a === "string" ? a : a.entity;
      parts.push(`a:${eid}:${this._hass.states[eid]?.state ?? ""}`);
    }
    for (const p of this._config.parameters || []) {
      const eid = typeof p === "string" ? p : p.entity;
      parts.push(`p:${eid}:${this._hass.states[eid]?.state ?? ""}`);
    }
    parts.push(
      `mq:${this._hass.states[this._config.mqtt_status_entity]?.state ?? ""}`,
      `sol:${this._hass.states[this._config.solar_entity]?.state ?? ""}`
    );
    return parts.join("|");
  }

  _esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _render() {
    if (!this._config) return;
    const rawZones = this._getResolvedZones();
    const zones = rawZones.map((z) => ({
      ...z,
      items: z.entities.map((it) => this._resolveLight(it)),
    }));
    const allItems = zones.flatMap((z) => z.items);
    const presets = this._getPresets(rawZones);
    if (!this._editingPresetId || !presets.some((p) => p.id === this._editingPresetId)) {
      this._editingPresetId = presets[0]?.id || null;
    }

    const schedules = this._getMergedSchedules(zones);
    const activeSchedCount = schedules.filter((s) => s.enabled).length;
    if (this._page === "schedules" && !this._editingSchedId) {
      if (schedules.length > 0) {
        this._editingSchedId = schedules[0].id;
        this._schedDraft = this._normalizeSched(schedules[0]);
      } else {
        const firstZoneId = zones.find((z) => z.id === "twinkly")?.id || zones[0]?.id || "custom";
        this._editingSchedId = "__new__";
        this._schedDraft = this._createDefaultScheduleDraft(zones, firstZoneId);
      }
    }

    const overrides = this._getZoneOverrides();
    const hiddenLocalCount = (overrides.hidden || []).length;
    const onCount = allItems.filter((l) => l.on).length;
    const offlineCount = allItems.filter((l) => l.offline).length;
    const discoveredItems = allItems.filter((l) => l.isDiscovered);
    const hiddenNewOffline = discoveredItems.filter((l) => l.offline && this._hideOffline);

    const settingStr = auroraFmtClock(strState(this._hass, this._config.sun_setting_entity, ""));
    const duskStr = auroraFmtClock(strState(this._hass, this._config.sun_dusk_entity, ""));
    const solar = numState(this._hass, this._config.solar_entity, null);
    const mqttState = strState(this._hass, this._config.mqtt_status_entity, "");
    const mqttOk = mqttState.toLowerCase() === "connected";

    const mainBody =
      this._page === "control"
        ? this._renderControlPage(zones, schedules)
        : this._page === "schedules"
        ? this._renderSchedulesPage(zones, allItems, schedules)
        : this._page === "config"
        ? this._renderConfigPage(presets, allItems)
        : this._renderHelpPage(presets);

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f1f5f9; }
        * { box-sizing: border-box; }
        .wrap {
          background:
            radial-gradient(ellipse 80% 45% at 14% 0%, rgba(251, 191, 36, 0.13), transparent 58%),
            radial-gradient(ellipse 75% 45% at 88% 0%, rgba(168, 85, 247, 0.13), transparent 55%),
            linear-gradient(180deg, #060a15 0%, #040710 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 22px; padding: 18px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.06);
        }
        .header {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
          padding-bottom: 14px; border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        }
        .brand { display: flex; align-items: center; gap: 11px; }
        .brand-ico {
          width: 40px; height: 40px; border-radius: 13px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(56, 189, 248, 0.2));
          border: 1px solid rgba(251, 191, 36, 0.38);
        }
        .title { font-size: 18px; font-weight: 700; color: #f8fafc; line-height: 1.2; }
        .subtitle { font-size: 12px; color: #94a3b8; margin-top: 2px; }

        .nav-group {
          display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 4px;
          border-radius: 14px; background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.18);
        }
        .nav-btn {
          padding: 7px 13px; border-radius: 10px; font-size: 12.5px; font-weight: 700; cursor: pointer;
          border: 1px solid transparent; background: transparent; color: #94a3b8; transition: all 0.16s ease;
          display: inline-flex; align-items: center; gap: 6px;
        }
        .nav-btn:hover { color: #e2e8f0; background: rgba(30, 41, 59, 0.6); }
        .nav-btn.active {
          color: #fff; background: linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(56, 189, 248, 0.16));
          border-color: rgba(251, 191, 36, 0.48); box-shadow: 0 4px 14px rgba(0,0,0,0.3);
        }
        .nav-badge {
          padding: 1px 6px; border-radius: 999px; font-size: 10.5px; font-weight: 800;
          background: rgba(56, 189, 248, 0.24); color: #7dd3fc; border: 1px solid rgba(56, 189, 248, 0.42);
        }

        .bar {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
          padding: 12px 0; border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }
        .row-flex { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
        .tel-pill {
          padding: 6px 11px; border-radius: 10px; font-size: 12px; color: #cbd5e1;
          background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(148, 163, 184, 0.16);
        }
        .mqtt-ok { color: #34d399; font-weight: 700; }
        .mqtt-err { color: #fb7185; font-weight: 700; }

        .p-btn {
          font-size: 12px; font-weight: 600; padding: 6px 11px; border-radius: 9px; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.2); background: rgba(24, 34, 58, 0.78); color: #cbd5e1;
          transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 5px;
        }
        .p-btn:hover:not(:disabled) { border-color: rgba(251, 191, 36, 0.52); color: #fff; background: rgba(38, 52, 84, 0.9); }
        .p-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .p-btn.act-amber { background: rgba(251, 191, 36, 0.2); border-color: rgba(251, 191, 36, 0.65); color: #fde68a; }
        .p-btn.act-cyan { background: rgba(56, 189, 248, 0.2); border-color: rgba(56, 189, 248, 0.65); color: #bae6fd; }
        .p-btn.act-purple { background: rgba(168, 85, 247, 0.24); border-color: rgba(192, 132, 252, 0.72); color: #e9d5ff; }
        .p-btn.act-green { background: rgba(16, 185, 129, 0.2); border-color: rgba(52, 211, 153, 0.65); color: #a7f3d0; }
        .p-btn.danger { background: rgba(244, 63, 94, 0.14); border-color: rgba(244, 63, 94, 0.45); color: #fda4af; }
        .p-btn.danger:hover:not(:disabled) { background: rgba(244, 63, 94, 0.28); color: #fff; }
        .p-btn.sm { padding: 4px 8px; font-size: 11px; }

        .z-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; }
        .zones-wrap { display: flex; flex-direction: column; gap: 20px; margin-top: 14px; }
        .zone-block { display: flex; flex-direction: column; gap: 10px; }
        .zone-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
        .zone-title { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .z-name { font-size: 15px; font-weight: 700; color: #f1f5f9; }
        .z-pill {
          font-size: 11px; padding: 2px 8px; border-radius: 999px;
          background: rgba(30, 41, 59, 0.88); border: 1px solid rgba(148, 163, 184, 0.2); color: #cbd5e1;
        }
        .sched-pill {
          font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 999px; cursor: pointer;
          background: rgba(56, 189, 248, 0.13); border: 1px solid rgba(56, 189, 248, 0.42); color: #bae6fd;
          display: inline-flex; align-items: center; gap: 4px; transition: all 0.15s ease;
        }
        .sched-pill:hover { background: rgba(56, 189, 248, 0.24); color: #fff; }
        .sched-pill.off { background: rgba(30, 41, 59, 0.65); border-color: rgba(148, 163, 184, 0.24); color: #94a3b8; }

        .l-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 12px; }
        .l-card {
          position: relative; background: rgba(11, 17, 33, 0.88); border-radius: 17px;
          border: 1px solid rgba(148, 163, 184, 0.13); padding: 13px;
          display: flex; flex-direction: column; gap: 11px; overflow: hidden; transition: all 0.2s ease;
        }
        .l-card:hover { background: rgba(16, 24, 46, 0.96); }
        .l-card.is-on {
          background: rgba(18, 28, 52, 0.94);
          border-color: var(--glow-border, rgba(251, 191, 36, 0.62));
          box-shadow: 0 12px 32px rgba(0,0,0,0.44), 0 0 26px var(--glow-soft, rgba(251,191,36,0.22));
        }
        .l-card.is-on::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(circle 145px at 36px 38px, var(--glow-spill, rgba(251,191,36,0.2)), transparent 75%);
        }
        .l-card.is-on::after {
          content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, transparent, var(--glow-color, #fbbf24), transparent);
        }
        .l-card.is-offline { opacity: 0.62; border-style: dashed; border-color: rgba(244, 63, 94, 0.35); }
        .new-badge {
          display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px; flex-shrink: 0;
          font-size: 9.5px; font-weight: 800; letter-spacing: 0.03em;
          background: rgba(56, 189, 248, 0.2); border: 1px solid rgba(56, 189, 248, 0.52); color: #7dd3fc;
        }

        .l-top { display: flex; align-items: center; gap: 12px; position: relative; z-index: 1; }
        .fix-btn {
          width: 52px; height: 52px; border-radius: 14px; flex-shrink: 0; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(15, 23, 42, 0.9);
          transition: all 0.18s ease; padding: 0;
        }
        .l-card.is-on .fix-btn {
          border-color: var(--glow-border, rgba(251, 191, 36, 0.65));
          box-shadow: 0 0 20px var(--glow-soft, rgba(251, 191, 36, 0.36)), inset 0 0 12px var(--glow-soft, rgba(251, 191, 36, 0.2));
        }
        .l-main { flex: 1; min-width: 0; }
        .l-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .l-name-wrap { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; }
        .l-name {
          font-size: 14px; font-weight: 600; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer;
        }
        .l-name:hover { color: #fcd34d; }
        .l-pct { font-size: 12px; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
        .pct-on { color: #fcd34d; }
        .pct-off { color: #64748b; }
        .pct-dead { color: #fb7185; }
        .pwr-pill {
          display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px;
          font-size: 11.5px; font-weight: 700; cursor: pointer; flex-shrink: 0; transition: all 0.16s ease;
          border: 1px solid rgba(148, 163, 184, 0.28); background: rgba(30, 41, 59, 0.85); color: #cbd5e1;
        }
        .pwr-pill:hover:not(:disabled) { border-color: rgba(251, 191, 36, 0.6); color: #fff; background: rgba(51, 65, 85, 0.95); }
        .pwr-pill.on {
          background: var(--glow-soft, rgba(251, 191, 36, 0.24));
          border-color: var(--glow-color, #fbbf24);
          color: #ffffff;
          box-shadow: 0 0 14px var(--glow-soft, rgba(251, 191, 36, 0.38));
        }
        .pwr-pill.dead { border-color: rgba(244, 63, 94, 0.45); color: #fda4af; background: rgba(244, 63, 94, 0.14); cursor: not-allowed; }

        .bri-track {
          position: relative; height: 10px; border-radius: 999px; margin-top: 8px;
          background: rgba(30, 41, 59, 0.92); border: 1px solid rgba(148, 163, 184, 0.14); overflow: hidden;
        }
        .bri-fill {
          position: absolute; top: 0; left: 0; bottom: 0; border-radius: 999px;
          background: linear-gradient(90deg, var(--glow-dim, #b45309), var(--glow-color, #fbbf24));
          box-shadow: 0 0 10px var(--glow-soft, rgba(251, 191, 36, 0.45));
        }
        input[type="range"].bri-sl {
          position: absolute; inset: -4px 0; width: 100%; height: 18px; opacity: 0; cursor: pointer; margin: 0;
        }

        .l-foot {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px;
          padding-top: 8px; border-top: 1px solid rgba(148, 163, 184, 0.12); position: relative; z-index: 1;
        }
        .sc-sel {
          background: rgba(15, 23, 42, 0.92); border: 1px solid rgba(148, 163, 184, 0.24);
          color: #e2e8f0; border-radius: 8px; padding: 4px 7px; font-size: 11px; max-width: 145px; cursor: pointer;
        }
        .swatches { display: flex; align-items: center; gap: 5px; }
        .sw {
          width: 16px; height: 16px; border-radius: 50%; cursor: pointer;
          border: 2px solid rgba(255,255,255,0.28); transition: transform 0.12s;
        }
        .sw:hover { transform: scale(1.22); border-color: #fff; }

        /* CONFIG, SCHEDULES & HELP TABS */
        .cfg-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; margin-top: 14px; }
        .cfg-box {
          background: rgba(12, 18, 34, 0.82); border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 17px; padding: 16px; display: flex; flex-direction: column; gap: 12px;
        }
        .cfg-h { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
        .cfg-title { font-size: 15px; font-weight: 700; color: #f8fafc; }
        .cfg-sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .auto-row {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
          padding: 10px 12px; border-radius: 12px; background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.12);
        }
        .auto-name { font-size: 13px; font-weight: 600; color: #f1f5f9; }
        .auto-desc { font-size: 11.5px; color: #94a3b8; margin-top: 2px; }
        .tog {
          width: 42px; height: 24px; border-radius: 999px; position: relative; cursor: pointer; flex-shrink: 0;
          background: rgba(51, 65, 85, 0.9); border: 1px solid rgba(148, 163, 184, 0.25); transition: all 0.2s;
        }
        .tog.on { background: rgba(251, 191, 36, 0.34); border-color: #fbbf24; }
        .tog::after {
          content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px;
          border-radius: 50%; background: #cbd5e1; transition: transform 0.2s, background 0.2s;
        }
        .tog.on::after { transform: translateX(18px); background: #fde047; box-shadow: 0 0 8px #fbbf24; }

        .chk-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 6px;
          max-height: 260px; overflow-y: auto; padding-right: 4px;
        }
        .chk-item {
          display: flex; align-items: center; gap: 7px; padding: 7px 9px; border-radius: 10px; font-size: 12px;
          cursor: pointer; border: 1px solid rgba(148, 163, 184, 0.14); background: rgba(15, 23, 42, 0.65); color: #94a3b8;
        }
        .chk-item.sel { border-color: rgba(251, 191, 36, 0.48); background: rgba(251, 191, 36, 0.12); color: #f8fafc; font-weight: 600; }

        .param-row { display: flex; flex-direction: column; gap: 6px; padding: 8px 0; border-bottom: 1px solid rgba(148, 163, 184, 0.08); }
        .param-row:last-child { border-bottom: none; }
        .param-head { display: flex; justify-content: space-between; font-size: 12.5px; }
        .param-val { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; color: #7dd3fc; }
        input[type="range"].std-sl { width: 100%; accent-color: #38bdf8; cursor: pointer; }

        .sched-bar {
          margin-top: 14px; padding: 12px 14px; border-radius: 15px;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.15);
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
        }
        .sched-card {
          padding: 12px; border-radius: 14px; cursor: pointer; transition: all 0.16s ease;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.15);
          display: flex; flex-direction: column; gap: 8px;
        }
        .sched-card:hover { border-color: rgba(251, 191, 36, 0.45); background: rgba(22, 33, 62, 0.9); }
        .sched-card.active {
          border-color: rgba(56, 189, 248, 0.7);
          background: linear-gradient(135deg, rgba(16, 28, 56, 0.95), rgba(14, 22, 44, 0.95));
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35), 0 0 18px rgba(56, 189, 248, 0.14);
        }
        .sched-summary { font-size: 12px; color: #7dd3fc; font-weight: 600; }
        .sched-meta { font-size: 11px; color: #94a3b8; }
        .sched-input {
          width: 100%; background: rgba(15, 23, 42, 0.92); border: 1px solid rgba(148, 163, 184, 0.28);
          color: #f8fafc; border-radius: 10px; padding: 8px 10px; font-size: 13px; font-weight: 600;
        }
        .sched-input:focus { outline: none; border-color: #38bdf8; }
        .sched-sec {
          padding: 11px 12px; border-radius: 13px; background: rgba(15, 23, 42, 0.62);
          border: 1px solid rgba(148, 163, 184, 0.12); display: flex; flex-direction: column; gap: 9px;
        }
        .sched-sec-title { font-size: 12.5px; font-weight: 700; color: #fde68a; }
        .seg-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .seg-btn {
          flex: 1; min-width: 90px; padding: 6px 9px; border-radius: 9px; font-size: 11.5px; font-weight: 700; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(15, 23, 42, 0.85); color: #94a3b8;
          text-align: center; transition: all 0.14s ease;
        }
        .seg-btn.active { background: rgba(56, 189, 248, 0.22); border-color: rgba(56, 189, 248, 0.72); color: #fff; }
        .day-row { display: flex; flex-wrap: wrap; gap: 5px; }
        .day-btn {
          min-width: 38px; padding: 6px 8px; border-radius: 9px; font-size: 11.5px; font-weight: 700; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(15, 23, 42, 0.82); color: #94a3b8;
        }
        .day-btn.active { background: rgba(251, 191, 36, 0.24); border-color: rgba(251, 191, 36, 0.72); color: #fde68a; }
        .chip-list { display: flex; flex-wrap: wrap; gap: 5px; max-height: 110px; overflow-y: auto; }
        .chip-tag {
          padding: 3px 8px; border-radius: 999px; font-size: 11px; color: #cbd5e1;
          background: rgba(30, 41, 59, 0.85); border: 1px solid rgba(148, 163, 184, 0.2);
          display: inline-flex; align-items: center; gap: 4px;
        }
        .banner {
          padding: 9px 12px; border-radius: 11px; font-size: 12px; font-weight: 600; line-height: 1.4;
        }
        .banner.ok { background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(52, 211, 153, 0.45); color: #a7f3d0; }
        .banner.warn { background: rgba(245, 158, 11, 0.16); border: 1px solid rgba(251, 191, 36, 0.45); color: #fde68a; }
        .banner.err { background: rgba(244, 63, 94, 0.16); border: 1px solid rgba(244, 63, 94, 0.48); color: #fda4af; }

        .help-card {
          background: rgba(12, 18, 34, 0.84); border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 16px; padding: 15px; display: flex; flex-direction: column; gap: 8px;
        }
        .help-card h3 { margin: 0; font-size: 14.5px; font-weight: 700; color: #fde68a; }
        .help-card ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; font-size: 12.5px; color: #cbd5e1; line-height: 1.5; }
        .help-card strong { color: #f8fafc; }
        .sub-drawer {
          margin-top: 2px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.2);
          display: flex; flex-direction: column; gap: 8px; position: relative; z-index: 1;
        }
        .sub-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; color: #94a3b8; }
        .sub-row {
          display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.14);
        }
        .sub-row.on { border-color: var(--sg-border, rgba(251, 191, 36, 0.45)); }
        .sub-dot {
          width: 24px; height: 24px; border-radius: 8px; flex-shrink: 0; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.25); background: rgba(30, 41, 59, 0.9);
          display: inline-flex; align-items: center; justify-content: center; font-size: 11px; color: #94a3b8;
        }
        .sub-row.on .sub-dot {
          background: var(--sg-bg, rgba(251, 191, 36, 0.25)); border-color: var(--sg-color, #fbbf24);
          color: #fff; box-shadow: 0 0 10px var(--sg-bg, rgba(251, 191, 36, 0.4));
        }
        .sub-info { flex: 1; min-width: 0; }
        .sub-name-row { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 11.5px; }
        .sub-name { color: #e2e8f0; font-weight: 600; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sub-name:hover { color: #fcd34d; }
        .sub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(56px, 1fr)); gap: 6px; }
        .sub-tile {
          position: relative; padding: 7px 4px; border-radius: 10px; text-align: center; cursor: pointer;
          background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(148, 163, 184, 0.16);
          font-size: 11px; font-weight: 700; color: #94a3b8; transition: all 0.15s ease;
        }
        .sub-tile.on {
          color: #fff; background: var(--sg-bg, rgba(251, 191, 36, 0.22));
          border-color: var(--sg-color, #fbbf24); box-shadow: 0 0 10px var(--sg-bg, rgba(251, 191, 36, 0.35));
        }
        .sub-tile-pick {
          position: absolute; top: 2px; right: 3px; font-size: 9px; opacity: 0.72; cursor: pointer;
        }
        .sub-tile-pick:hover { opacity: 1; transform: scale(1.2); }
        .wheel-btn {
          width: 20px; height: 20px; border-radius: 50%; cursor: pointer; flex-shrink: 0;
          border: 2px solid rgba(255,255,255,0.45);
          background: conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #a855f7, #ec4899, #ef4444);
          box-shadow: 0 0 8px rgba(168, 85, 247, 0.35); transition: transform 0.14s ease, border-color 0.14s ease;
        }
        .wheel-btn:hover { transform: scale(1.18); border-color: #ffffff; }
        .cw-overlay {
          position: fixed; inset: 0; z-index: 9999; background: rgba(2, 6, 18, 0.72);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center; padding: 16px;
        }
        .cw-modal {
          width: 100%; max-width: 360px; border-radius: 22px; padding: 18px;
          background: linear-gradient(180deg, #0d1528 0%, #070c18 100%);
          border: 1px solid rgba(148, 163, 184, 0.24);
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.08);
          display: flex; flex-direction: column; gap: 14px;
        }
        .cw-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .cw-title { font-size: 15px; font-weight: 700; color: #f8fafc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .cw-close {
          width: 30px; height: 30px; border-radius: 9px; border: 1px solid rgba(148, 163, 184, 0.22);
          background: rgba(30, 41, 59, 0.8); color: #cbd5e1; cursor: pointer; font-size: 14px;
          display: inline-flex; align-items: center; justify-content: center;
        }
        .cw-close:hover { background: rgba(244, 63, 94, 0.25); color: #fff; border-color: rgba(244, 63, 94, 0.5); }
        .cw-wheel-wrap { display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .cw-wheel {
          position: relative; width: 210px; height: 210px; border-radius: 50%; cursor: crosshair; touch-action: none;
          background:
            radial-gradient(circle closest-side, #ffffff 0%, rgba(255,255,255,0) 100%),
            conic-gradient(from 90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000);
          box-shadow: 0 0 0 3px rgba(148, 163, 184, 0.24), 0 12px 30px rgba(0, 0, 0, 0.55);
        }
        .cw-cursor {
          position: absolute; width: 20px; height: 20px; border-radius: 50%;
          border: 3px solid #ffffff; box-shadow: 0 0 0 2px rgba(0,0,0,0.6), 0 0 12px rgba(255,255,255,0.6);
          transform: translate(-50%, -50%); pointer-events: none;
        }
        .cw-preview-row {
          display: flex; align-items: center; justify-content: space-between; width: 100%;
          padding: 8px 11px; border-radius: 12px; background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(148, 163, 184, 0.16);
          font-size: 12px;
        }
        .cw-dot { width: 20px; height: 20px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.5); }
        .cw-cct { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
        .cw-cct-btn {
          padding: 6px 4px; border-radius: 9px; font-size: 11px; font-weight: 700; cursor: pointer;
          border: 1px solid rgba(148, 163, 184, 0.22); color: #0f172a; text-align: center;
          transition: transform 0.12s ease;
        }
        .cw-cct-btn:hover { transform: scale(1.04); }
        .empty {
          padding: 26px; text-align: center; color: #94a3b8; font-size: 13px;
          background: rgba(15, 23, 42, 0.55); border-radius: 14px; border: 1px dashed rgba(148, 163, 184, 0.2);
        }
      </style>

      <div class="wrap">
        <div class="header">
          <div class="brand">
            <div class="brand-ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="10" r="5" fill="#fbbf24" fill-opacity="0.28" stroke="#fbbf24" stroke-width="1.8"/>
                <path d="M9.5 16h5M10 19h4" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M12 2v1.5M4.5 10H3M21 10h-1.5M6.3 4.3l1.1 1.1M17.7 4.3l-1.1 1.1" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </div>
            <div>
              <div class="title">${this._esc(this._config.title)}</div>
              <div class="subtitle">${allItems.length} opraw · Philips Hue · Govee · Twinkly${discoveredItems.length ? ` · +${discoveredItems.length} wykrytych` : ""}</div>
            </div>
          </div>

          <div class="nav-group">
            <button class="nav-btn ${this._page === "control" ? "active" : ""}" data-nav="control">💡 Sterowanie</button>
            <button class="nav-btn ${this._page === "schedules" ? "active" : ""}" data-nav="schedules">⏰ Harmonogramy${activeSchedCount > 0 ? `<span class="nav-badge">${activeSchedCount}</span>` : ""}</button>
            <button class="nav-btn ${this._page === "config" ? "active" : ""}" data-nav="config">⚙️ Sceny i Auto</button>
            <button class="nav-btn ${this._page === "help" ? "active" : ""}" data-nav="help">📖 Opisy</button>
          </div>
        </div>

        ${this._page === "control" ? `
          <div class="bar">
            <div class="row-flex">
              <button class="p-btn ${this._onlyOn ? "act-amber" : ""}" data-toggle-only-on="1">
                <span style="width:8px;height:8px;border-radius:50%;background:#fbbf24;"></span> Włączone: <strong>${onCount}</strong>
              </button>
              <span class="tel-pill">
                🌇 ${settingStr} / ${duskStr}${solar !== null ? ` · ${solar.toFixed(0)} W/m²` : ""}${mqttState ? ` · <span class="${mqttOk ? "mqtt-ok" : "mqtt-err"}">● MQTT ${mqttOk ? "OK" : this._esc(mqttState)}</span>` : ""}
              </span>
            </div>

            <div class="row-flex">
              ${presets
                .map(
                  (pr) =>
                    `<button class="p-btn ${pr.id === "party" ? "act-purple" : ""}" data-run-preset="${this._esc(pr.id)}">${this._esc(pr.name)}</button>`
                )
                .join("")}
              <button class="p-btn danger" data-all-off="1">⏻ Zgaś</button>
            </div>
          </div>

          <div class="z-row">
            <div class="row-flex">
              <button class="p-btn ${this._activeZone === "all" ? "act-amber" : ""}" data-zone-tab="all">
                Wszystkie (${allItems.filter((l) => !this._hideOffline || !l.offline).length})
              </button>
              ${zones
                .map((z) => {
                  const cnt = z.items.filter((l) => !this._hideOffline || !l.offline).length;
                  return `<button class="p-btn ${this._activeZone === z.id ? "act-amber" : ""}" data-zone-tab="${this._esc(z.id)}">${this._esc(z.name)} (${cnt})</button>`;
                })
                .join("")}
            </div>
            <div class="row-flex">
              ${discoveredItems.length > 0 ? `
                <button class="p-btn sm ${this._onlyNew ? "act-cyan" : ""}" data-toggle-only-new="1">
                  ${hiddenNewOffline.length > 0 && !this._onlyNew
                    ? `✨ Nowe: ${discoveredItems.length} (${hiddenNewOffline.length} offline — pokaż)`
                    : `✨ Nowe (${discoveredItems.length})`}
                </button>
              ` : ""}
              ${offlineCount > 0 ? `
                <button class="p-btn sm ${this._hideOffline ? "act-cyan" : ""}" data-toggle-hide-off="1">
                  ${this._hideOffline ? `👁️ Ukryto odłączone (${offlineCount})` : `👁️ Odłączone widoczne (${offlineCount})`}
                </button>
              ` : ""}
              ${hiddenLocalCount > 0 ? `
                <button class="p-btn sm" data-unhide-all="1" title="Przywróć ręcznie ukryte encje">
                  ↺ Pokaż ukryte (${hiddenLocalCount})
                </button>
              ` : ""}
            </div>
          </div>
        ` : ""}

        ${mainBody}
        ${this._renderZoneAssignModal(zones, allItems)}
        ${this._renderColorWheelModal(allItems)}
      </div>
    `;

    this._bindEvents(zones, allItems, presets, schedules);
  }

  _renderControlPage(zones, schedules = []) {
    const swatches = [
      { hex: "#fde68a", rgb: [255, 224, 150], title: "Ciepła biel" },
      { hex: "#fbbf24", rgb: [255, 175, 40], title: "Złoty relaks" },
      { hex: "#38bdf8", rgb: [56, 189, 248], title: "Aurora cyjan" },
      { hex: "#a855f7", rgb: [168, 85, 247], title: "Fiolet" },
    ];
    const zonesToShow =
      this._activeZone === "all" ? zones : zones.filter((z) => z.id === this._activeZone);

    const html = zonesToShow
      .map((z) => {
        const visible = z.items.filter(
          (l) => (!this._hideOffline || !l.offline) && (!this._onlyOn || l.on) && (!this._onlyNew || l.isDiscovered)
        );
        if (!visible.length) return "";
        const zOn = visible.filter((l) => l.on).length;
        const zoneScheds = schedules.filter((s) => s.targetMode === "zone" && s.zoneId === z.id);
        return `
          <div class="zone-block">
            <div class="zone-head">
              <div class="zone-title">
                <span class="z-name">${this._esc(z.name)}</span>
                <span class="z-pill">${zOn} / ${visible.length} wł.</span>
                ${zoneScheds
                  .map((s) => {
                    const onTxt = s.onMode === "sunset" ? "Zachód" : s.onMode === "time" ? s.onTime : "—";
                    const offTxt = s.offMode === "sunrise" ? "Wschód" : s.offMode === "time" ? s.offTime : "—";
                    return `<button class="sched-pill ${s.enabled ? "" : "off"}" data-open-sched="${this._esc(s.id)}" title="${this._esc(s.name)} — kliknij aby edytować">⏰ ${this._esc(onTxt)} → ${this._esc(offTxt)}${s.enabled ? "" : " (wył.)"}</button>`;
                  })
                  .join("")}
              </div>
              <div class="row-flex">
                <button class="p-btn sm" data-zone-sched="${this._esc(z.id)}" title="Ustaw harmonogram dla strefy ${this._esc(z.name)}">+ ⏰</button>
                <button class="p-btn sm" data-zone-act="on" data-zone-id="${this._esc(z.id)}">Włącz</button>
                <button class="p-btn sm" data-zone-act="dim40" data-zone-id="${this._esc(z.id)}">40%</button>
                <button class="p-btn sm" data-zone-act="off" data-zone-id="${this._esc(z.id)}">Wyłącz</button>
              </div>
            </div>
            <div class="l-grid">
              ${visible.map((l) => this._renderLightCard(l, swatches)).join("")}
            </div>
          </div>
        `;
      })
      .join("");

    return `<div class="zones-wrap">${html || `<div class="empty">${this._onlyNew ? "Brak nowo wykrytych lamp w wybranym filtrze." : "Brak lamp w wybranym filtrze."}</div>`}</div>`;
  }

  _renderLightCard(l, swatches) {
    const spillOp = l.on ? Math.max(0.1, (l.bri / 100) * 0.24).toFixed(2) : "0";
    const vars =
      l.on && !l.offline
        ? `--glow-color:${l.color};--glow-dim:${auroraHexRgba(l.color, 0.44)};--glow-border:${auroraHexRgba(l.color, 0.54)};--glow-soft:${auroraHexRgba(l.color, 0.2)};--glow-spill:${auroraHexRgba(l.color, spillOp)};`
        : "";
    const dis = l.offline ? "disabled" : "";
    const hasSubs = Array.isArray(l.subLights) && l.subLights.length > 0;
    const expanded = hasSubs && this._expandedLights.has(l.entity);
    const hasNormalFooter = !l.offline && (l.sceneSelect || l.dvSwitch || l.musicSwitch || l.supportsColor || hasSubs);
    const showFooter = hasNormalFooter || !l.offline || l.isDiscovered;

    let subDrawerHtml = "";
    if (expanded) {
      const compactGrid = l.subLights.length > 6;
      const onSubs = l.subLights.filter((s) => s.on).length;
      const body = compactGrid
        ? `<div class="sub-grid">
            ${l.subLights
              .map((s) => {
                const sv = s.on
                  ? `--sg-color:${s.color};--sg-bg:${auroraHexRgba(s.color, 0.26)};`
                  : "";
                return `
                  <div class="sub-tile ${s.on ? "on" : ""}" style="${sv}" data-toggle-light="${this._esc(s.entity)}" title="${this._esc(s.name)} — kliknij aby przełączyć">
                    <span>#${this._esc(s.num)}</span>
                    <span class="sub-tile-pick" data-open-wheel="${this._esc(s.entity)}" title="Koło barw (${this._esc(s.name)})">🎨</span>
                  </div>
                `;
              })
              .join("")}
          </div>`
        : l.subLights
            .map((s) => {
              const sv = s.on
                ? `--sg-color:${s.color};--sg-bg:${auroraHexRgba(s.color, 0.26)};--sg-border:${auroraHexRgba(s.color, 0.48)};--glow-color:${s.color};--glow-dim:${auroraHexRgba(s.color, 0.4)};--glow-soft:${auroraHexRgba(s.color, 0.2)};`
                : "";
              return `
                <div class="sub-row ${s.on ? "on" : ""}" style="${sv}">
                  <button class="sub-dot" data-toggle-light="${this._esc(s.entity)}" title="Włącz / Wyłącz ${this._esc(s.name)}">
                    ${s.on ? "●" : "○"}
                  </button>
                  <div class="sub-info">
                    <div class="sub-name-row">
                      <span class="sub-name" data-more-info="${this._esc(s.entity)}" title="Szczegóły encji HA">${this._esc(s.name)}</span>
                      <span class="l-pct ${s.offline ? "pct-dead" : s.on ? "pct-on" : "pct-off"}" style="font-size:11px;" data-bri-readout="${this._esc(s.entity)}">
                        ${s.offline ? "OFF" : s.on ? (s.supportsBri ? `${s.bri}%` : "WŁ") : "WYŁ"}
                      </span>
                    </div>
                    ${s.supportsBri && !s.offline ? `
                      <div class="bri-track" style="height:7px;margin-top:4px;">
                        <div class="bri-fill" data-bri-fill="${this._esc(s.entity)}" style="width:${s.on ? s.bri : 0}%"></div>
                        <input type="range" min="1" max="100" value="${s.on ? s.bri : 1}" class="bri-sl" data-bri-slider="${this._esc(s.entity)}" />
                      </div>
                    ` : ""}
                  </div>
                  ${s.supportsColor && !s.offline ? `
                    <div class="swatches" style="gap:3px;">
                      ${swatches
                        .slice(0, 2)
                        .map((sw) => `<span class="sw" style="width:13px;height:13px;background:${sw.hex}" title="${sw.title}" data-color-entity="${this._esc(s.entity)}" data-rgb="${sw.rgb.join(",")}"></span>`)
                        .join("")}
                      <span class="wheel-btn" style="width:16px;height:16px;" title="Koło barw (${this._esc(s.name)})" data-open-wheel="${this._esc(s.entity)}"></span>
                    </div>
                  ` : ""}
                </div>
              `;
            })
            .join("");

      subDrawerHtml = `
        <div class="sub-drawer">
          <div class="sub-head">
            <span>Punkty (${onSubs}/${l.subLights.length} wł.) · kliknij tęczę dla koła barw</span>
            <div class="row-flex" style="gap:4px;">
              <button class="p-btn sm" style="padding:2px 6px;font-size:10px;" data-sub-all="on" data-parent="${this._esc(l.entity)}">Wł.</button>
              <button class="p-btn sm" style="padding:2px 6px;font-size:10px;" data-sub-all="off" data-parent="${this._esc(l.entity)}">Wył.</button>
            </div>
          </div>
          ${body}
        </div>
      `;
    }

    return `
      <div class="l-card ${l.on ? "is-on" : ""} ${l.offline ? "is-offline" : ""}" style="${vars}">
        <div class="l-top">
          <button ${dis} class="fix-btn" data-toggle-light="${this._esc(l.entity)}" title="Włącz / Wyłącz">
            ${auroraFixtureSVG(l.fixture, l.on && !l.offline, l.color, l.bri)}
          </button>
          <div class="l-main">
            <div class="l-head">
              <div class="l-name-wrap">
                <div class="l-name" data-more-info="${this._esc(l.entity)}" title="${this._esc(l.name)} (${this._esc(l.entity)})">${this._esc(l.name)}</div>
                ${l.isNew ? `<span class="new-badge" title="Automatycznie wykryta z HA">✨ NOWA</span>` : ""}
              </div>
              <button ${dis} class="pwr-pill ${l.offline ? "dead" : l.on ? "on" : ""}" data-toggle-light="${this._esc(l.entity)}" title="Włącz / Wyłącz">
                <span>${l.offline ? "!" : l.on ? "●" : "⏻"}</span>
                <span data-bri-readout="${this._esc(l.entity)}">${l.offline ? "OFFLINE" : l.on ? (l.supportsBri ? `${l.bri}%` : "WŁ") : "Włącz"}</span>
              </button>
            </div>
            ${l.supportsBri ? `
              <div class="bri-track">
                <div class="bri-fill" data-bri-fill="${this._esc(l.entity)}" style="width:${l.on ? l.bri : 0}%"></div>
                <input ${dis} type="range" min="1" max="100" value="${l.on ? l.bri : 1}" class="bri-sl" data-bri-slider="${this._esc(l.entity)}" />
              </div>
            ` : ""}
          </div>
        </div>

        ${showFooter ? `
          <div class="l-foot">
            <div class="row-flex">
              ${!l.offline && l.sceneSelect && l.sceneOptions.length ? `
                <select class="sc-sel" data-scene-select="${this._esc(l.sceneSelect)}">
                  ${l.sceneOptions
                    .map((opt) => `<option value="${this._esc(opt)}" ${opt === l.sceneCurrent ? "selected" : ""}>${this._esc(opt)}</option>`)
                    .join("")}
                </select>
              ` : ""}
              ${!l.offline && l.dvSwitch ? `<button class="p-btn sm ${l.dvOn ? "act-purple" : ""}" data-sw-toggle="${this._esc(l.dvSwitch)}">✨ DV</button>` : ""}
              ${!l.offline && l.musicSwitch ? `<button class="p-btn sm ${l.musicOn ? "act-cyan" : ""}" data-sw-toggle="${this._esc(l.musicSwitch)}">🎵</button>` : ""}
              ${!l.offline && hasSubs ? `<button class="p-btn sm ${expanded ? "act-amber" : ""}" data-expand-sub="${this._esc(l.entity)}" title="Steruj pojedynczymi reflektorami / punktami">${expanded ? "▴" : "▾"} ${l.subLights.length} pkt</button>` : ""}
              <button class="p-btn sm" data-open-assign="${this._esc(l.entity)}" title="Przenieś do innej strefy lub ukryj encję">⇄</button>
            </div>
            ${!l.offline && l.supportsColor ? `
              <div class="swatches">
                ${swatches
                  .map((sw) => `<span class="sw" style="background:${sw.hex}" title="${sw.title}" data-color-entity="${this._esc(l.entity)}" data-rgb="${sw.rgb.join(",")}"></span>`)
                  .join("")}
                <span class="wheel-btn" title="Otwórz koło barw" data-open-wheel="${this._esc(l.entity)}"></span>
              </div>
            ` : ""}
          </div>
        ` : ""}
        ${subDrawerHtml}
      </div>
    `;
  }

  _renderZoneAssignModal(zones, allItems) {
    if (!this._zoneAssignEntity) return "";
    const eid = this._zoneAssignEntity;
    const target = allItems.find((x) => x.entity === eid);
    const currentZone = zones.find((z) => z.items.some((it) => it.entity === eid));
    const overrides = this._getZoneOverrides();
    const hasCustomAssign = Boolean(overrides.assign?.[eid]);
    const zoneButtons = zones.filter((z) => z.id !== "discovered" || currentZone?.id === "discovered");

    return `
      <div class="cw-overlay" data-za-close="1">
        <div class="cw-modal" data-za-box="1">
          <div class="cw-head">
            <div class="cw-title">⇄ ${this._esc(target?.name || eid)}</div>
            <button class="cw-close" data-za-close="1" title="Zamknij">✕</button>
          </div>
          <div style="font-size:11.5px;color:#94a3b8;font-family:monospace;word-break:break-all;">${this._esc(eid)}</div>
          <div class="cfg-sub">Przenieś oprawę do wybranej strefy na tym urządzeniu:</div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${zoneButtons
              .map(
                (z) => `
              <button class="p-btn ${currentZone?.id === z.id ? "act-amber" : ""}" data-assign-zone="${this._esc(z.id)}" data-assign-ent="${this._esc(eid)}">
                ${currentZone?.id === z.id ? "● " : ""}${this._esc(z.name)}
              </button>
            `
              )
              .join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;padding-top:8px;border-top:1px solid rgba(148,163,184,0.16);">
            ${hasCustomAssign ? `
              <button class="p-btn sm" data-reset-assign="${this._esc(eid)}">↺ Przywróć domyślną strefę</button>
            ` : ""}
            <button class="p-btn sm act-cyan" data-copy-zones-yaml="1">${this._copiedZonesFlash ? "✓ Skopiowano YAML stref!" : "📋 Kopiuj YAML stref"}</button>
            <button class="p-btn sm danger" data-hide-entity="${this._esc(eid)}">👁️ Ukryj tę encję (nie pokazuj w karcie)</button>
          </div>
        </div>
      </div>
    `;
  }

  _renderColorWheelModal(allItems) {
    if (!this._colorPickerEntity) return "";
    const eid = this._colorPickerEntity;
    let target = allItems.find((x) => x.entity === eid);
    if (!target) {
      for (const it of allItems) {
        const sub = (it.subLights || []).find((s) => s.entity === eid);
        if (sub) {
          target = { ...sub, name: `${it.name} · ${sub.name}` };
          break;
        }
      }
    }
    const st = this._hass?.states?.[eid];
    const name = target?.name || st?.attributes?.friendly_name || eid;
    const hex = auroraLightHex(st);
    const bri = target?.bri ?? (st?.state === "on" ? 100 : 0);
    const modes = Array.isArray(st?.attributes?.supported_color_modes) ? st.attributes.supported_color_modes : [];
    const hasCct = modes.includes("color_temp");

    return `
      <div class="cw-overlay" data-cw-close="1">
        <div class="cw-modal" data-cw-box="1">
          <div class="cw-head">
            <div class="cw-title">🎨 ${this._esc(name)}</div>
            <button class="cw-close" data-cw-close="1" title="Zamknij">✕</button>
          </div>

          <div class="cw-wheel-wrap">
            <div class="cw-wheel" data-cw-wheel="${this._esc(eid)}">
              <div class="cw-cursor" data-cw-cursor="1" style="left:50%;top:50%;background:${hex};"></div>
            </div>

            <div class="cw-preview-row">
              <div class="row-flex" style="gap:8px;">
                <span class="cw-dot" data-cw-dot="1" style="background:${hex};"></span>
                <span data-cw-hex="1" style="font-family:monospace;font-weight:700;color:#f8fafc;">${hex.toUpperCase()}</span>
              </div>
              <button class="p-btn sm" data-more-info="${this._esc(eid)}">Więcej w HA</button>
            </div>
          </div>

          <div class="cw-cct">
            <button class="cw-cct-btn" style="background:#ffb347;" data-cw-cct="${this._esc(eid)}" data-kelvin="2200" data-rgb="255,179,71" data-has-cct="${hasCct ? 1 : 0}">2200K</button>
            <button class="cw-cct-btn" style="background:#ffdca2;" data-cw-cct="${this._esc(eid)}" data-kelvin="2700" data-rgb="255,220,162" data-has-cct="${hasCct ? 1 : 0}">2700K</button>
            <button class="cw-cct-btn" style="background:#fff7e8;" data-cw-cct="${this._esc(eid)}" data-kelvin="4000" data-rgb="255,247,232" data-has-cct="${hasCct ? 1 : 0}">4000K</button>
            <button class="cw-cct-btn" style="background:#d6efff;" data-cw-cct="${this._esc(eid)}" data-kelvin="6500" data-rgb="214,239,255" data-has-cct="${hasCct ? 1 : 0}">6500K</button>
          </div>

          <div class="param-row" style="padding:4px 0;border:none;">
            <div class="param-head">
              <span>Jasność</span>
              <span class="param-val" data-bri-readout="${this._esc(eid)}">${bri}%</span>
            </div>
            <input type="range" min="1" max="100" value="${Math.max(1, bri)}" class="std-sl" data-bri-slider="${this._esc(eid)}" />
          </div>
        </div>
      </div>
    `;
  }

  _renderSchedulesPage(zones, allItems, schedules) {
    const itemById = new Map(allItems.map((l) => [l.entity, l]));
    const draft = this._schedDraft
      ? this._normalizeSched(this._schedDraft)
      : this._createDefaultScheduleDraft(zones, zones.find((z) => z.id === "twinkly")?.id || zones[0]?.id || "custom");
    if (!this._schedDraft) this._schedDraft = draft;

    const targetOptions = [
      ...zones.filter((z) => z.items.length > 0).map((z) => ({ id: z.id, name: z.name, count: z.items.length })),
      { id: "__all_outdoor__", name: "Wszystkie zewnętrzne", count: this._getOutdoorEntityIds(zones).length },
    ];
    const zonePreviewIds =
      draft.targetMode === "zone" && draft.zoneId ? this._getZoneEntities(zones, draft.zoneId) : draft.entities;
    const hasSolarEnt = Boolean(this._config?.solar_entity);

    return `
      <div class="sched-bar">
        <div class="row-flex">
          <span style="font-size:12px;font-weight:700;color:#cbd5e1;">+ Nowy harmonogram dla:</span>
          ${zones
            .filter((z) => z.items.length > 0)
            .map(
              (z) => `<button class="p-btn sm" data-new-sched-zone="${this._esc(z.id)}">+ ${this._esc(z.name)}</button>`
            )
            .join("")}
          <button class="p-btn sm act-amber" data-new-sched-zone="__all_outdoor__">+ Wszystkie zewnętrzne</button>
          <button class="p-btn sm act-purple" data-new-sched-zone="custom">➕ Własna grupa lamp</button>
        </div>
        <div class="row-flex">
          <button class="p-btn sm" data-refresh-scheds="1" title="Ponownie pobierz automatyzacje z Home Assistant">🔄 Odśwież z HA</button>
          ${schedules.length > 0 ? `
            <button class="p-btn sm act-cyan" data-copy-all-sched-yaml="1">
              ${this._copiedSchedYaml === "__all__" ? "✓ Skopiowano YAML!" : "📋 Eksportuj YAML wszystkich"}
            </button>
          ` : ""}
        </div>
      </div>

      ${this._schedMsg ? `<div class="banner ${this._schedMsg.type}" style="margin-top:12px;">${this._esc(this._schedMsg.text)}</div>` : ""}

      <div class="cfg-grid">
        <!-- LEFT: SAVED GROUP SCHEDULES -->
        <div class="cfg-box">
          <div class="cfg-h">
            <div>
              <div class="cfg-title">⏰ Aktywne harmonogramy grup (${schedules.length})</div>
              <div class="cfg-sub">Zapisywane jako natywne automatyzacje HA (<code>automations.yaml</code>) — działają 24/7 na serwerze</div>
            </div>
          </div>

          ${schedules.length === 0 ? `
            <div class="empty">
              Brak harmonogramów grup. Wybierz strefę na górnym pasku lub skonfiguruj regułę po prawej stronie i kliknij <strong>💾 Zapisz harmonogram w HA</strong>.
            </div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${schedules
                .map((s) => {
                  const isEditing = this._editingSchedId === s.id;
                  const lastTrig = s.lastTriggered ? auroraFmtClock(s.lastTriggered) : null;
                  return `
                    <div class="sched-card ${isEditing ? "active" : ""}" data-select-sched="${this._esc(s.id)}">
                      <div class="cfg-h">
                        <div style="min-width:0;flex:1;">
                          <div class="auto-name">${this._esc(s.name)}</div>
                          <div class="sched-meta">
                            ${s.targetMode === "zone" ? `🏷️ ${this._esc(s.zoneName || s.zoneId)}` : "🧩 Własna grupa"} · ${s.entities.length} opraw
                            ${s.syncedWithHa ? ` · <span style="color:#34d399;">● HA Sync</span>` : ` · <span style="color:#fbbf24;">● Lokalny</span>`}
                            ${lastTrig ? ` · ost. ${lastTrig}` : ""}
                          </div>
                        </div>
                        <div class="tog ${s.enabled ? "on" : ""}" data-sched-toggle="${this._esc(s.id)}" title="Włącz / Wyłącz harmonogram"></div>
                      </div>

                      <div class="sched-summary">${this._esc(this._formatScheduleSummary(s))}</div>

                      ${s.zoneSyncNeeded > 0 ? `
                        <button class="p-btn sm act-cyan" data-resync-sched="${this._esc(s.id)}">
                          🔄 Wykryto nowe lampy w strefie (+${s.zoneSyncNeeded}) — Zaktualizuj harmonogram
                        </button>
                      ` : ""}

                      <div class="row-flex" style="justify-content:space-between;">
                        <div class="row-flex">
                          <button class="p-btn sm" data-test-sched-on="${this._esc(s.id)}">▶ Test WŁ</button>
                          <button class="p-btn sm" data-test-sched-off="${this._esc(s.id)}">⏻ Test WYŁ</button>
                        </div>
                        <button class="p-btn sm ${isEditing ? "act-amber" : ""}" data-select-sched="${this._esc(s.id)}">✏️ Edytuj</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `}
        </div>

        <!-- RIGHT: GROUP SCHEDULE EDITOR -->
        <div class="cfg-box">
          <div class="cfg-h">
            <div>
              <div class="cfg-title">${this._editingSchedId === "__new__" ? "✨ Nowy harmonogram grupy" : "✏️ Edytor harmonogramu grupy"}</div>
              <div class="cfg-sub">Niezależne godziny WŁ/WYŁ, dni tygodnia i ochrona kolorów dla wybranej grupy</div>
            </div>
            <button class="p-btn sm act-cyan" data-copy-sched-yaml="1">${this._copiedSchedYaml === draft.id ? "✓ Skopiowano!" : "📋 Kopiuj YAML"}</button>
          </div>

          <div>
            <div class="cfg-sub" style="margin-bottom:5px;">Nazwa harmonogramu</div>
            <input type="text" class="sched-input" value="${this._esc(draft.name)}" data-sched-field="name" placeholder="np. Twinkly Elewacja — Wieczór" />
          </div>

          <div class="sched-sec">
            <div class="sched-sec-title">1. Grupa świateł</div>
            <div class="seg-row">
              <button class="seg-btn ${draft.targetMode === "zone" ? "active" : ""}" data-sched-target="zone">🏷️ Strefa z karty</button>
              <button class="seg-btn ${draft.targetMode === "custom" ? "active" : ""}" data-sched-target="custom">🧩 Własna grupa lamp</button>
            </div>

            ${draft.targetMode === "zone" ? `
              <select class="sched-input" data-sched-zone-select="1">
                ${targetOptions
                  .map(
                    (o) => `<option value="${this._esc(o.id)}" ${o.id === draft.zoneId ? "selected" : ""}>${this._esc(o.name)} (${o.count} opraw)</option>`
                  )
                  .join("")}
              </select>
              <div class="chip-list">
                ${zonePreviewIds.map((eid) => {
                  const it = itemById.get(eid);
                  return `<span class="chip-tag">${it?.isNew ? `<span class="new-badge">NOWA</span>` : ""}${this._esc(it?.name || eid)}</span>`;
                }).join("")}
              </div>
            ` : `
              <div class="row-flex">
                ${zones
                  .filter((z) => z.items.length > 0)
                  .map((z) => `<button class="p-btn sm" data-sched-add-zone="${this._esc(z.id)}">+ ${this._esc(z.name)}</button>`)
                  .join("")}
                <button class="p-btn sm danger" data-sched-clear-ents="1">Wyczyść (${draft.entities.length})</button>
              </div>
              <div class="chk-grid">
                ${allItems
                  .map((l) => {
                    const sel = draft.entities.includes(l.entity);
                    return `
                      <label class="chk-item ${sel ? "sel" : ""}">
                        <input type="checkbox" ${sel ? "checked" : ""} data-sched-ent="${this._esc(l.entity)}" />
                        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${l.isNew ? "✨ " : ""}${this._esc(l.name)}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            `}
          </div>

          <div class="sched-sec">
            <div class="sched-sec-title">2. Włączenie (WŁ)</div>
            <div class="seg-row">
              <button class="seg-btn ${draft.onMode === "sunset" ? "active" : ""}" data-sched-onmode="sunset">🌇 Zachód słońca</button>
              <button class="seg-btn ${draft.onMode === "time" ? "active" : ""}" data-sched-onmode="time">🕒 Godzina</button>
              <button class="seg-btn ${draft.onMode === "none" ? "active" : ""}" data-sched-onmode="none">— Brak WŁ</button>
            </div>

            ${draft.onMode === "sunset" ? `
              <div class="param-row" style="padding:2px 0;border:none;">
                <div class="param-head">
                  <span>Przesunięcie od zachodu słońca</span>
                  <span class="param-val" data-sched-onoff-lbl="1">${this._formatOffsetLabel(draft.onOffsetMin)}</span>
                </div>
                <input type="range" min="-60" max="120" step="5" value="${draft.onOffsetMin}" class="std-sl" data-sched-onoff="1" />
              </div>
              ${hasSolarEnt ? `
                <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;">
                  <input type="checkbox" ${draft.smartDusk ? "checked" : ""} data-sched-check="smartDusk" />
                  🌥️ Inteligentny zmierzch Sencor (wcześniej przy zachmurzeniu &lt; ${draft.smartDuskThreshold} W/m²)
                </label>
                ${draft.smartDusk ? `
                  <div class="param-row" style="padding:2px 0;border:none;">
                    <div class="param-head">
                      <span>Próg zachmurzenia Sencor</span>
                      <span class="param-val" data-sched-solar-lbl="1">${draft.smartDuskThreshold} W/m²</span>
                    </div>
                    <input type="range" min="5" max="120" step="5" value="${draft.smartDuskThreshold}" class="std-sl" data-sched-solar="1" />
                  </div>
                ` : ""}
              ` : ""}
            ` : draft.onMode === "time" ? `
              <div class="row-flex" style="justify-content:space-between;">
                <span style="font-size:12.5px;">Godzina włączenia</span>
                <input type="time" value="${this._esc(draft.onTime)}" data-sched-field="onTime"
                  style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;border-radius:8px;padding:4px 8px;font-size:13px;font-weight:700;font-family:monospace;" />
              </div>
              <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;">
                <input type="checkbox" ${draft.onlyWhenDark ? "checked" : ""} data-sched-check="onlyWhenDark" />
                🌙 Włączaj tylko gdy ciemno (słońce pod horyzontem)
              </label>
            ` : ""}
          </div>

          <div class="sched-sec">
            <div class="sched-sec-title">3. Wyłączenie (WYŁ)</div>
            <div class="seg-row">
              <button class="seg-btn ${draft.offMode === "time" ? "active" : ""}" data-sched-offmode="time">🕒 Godzina</button>
              <button class="seg-btn ${draft.offMode === "sunrise" ? "active" : ""}" data-sched-offmode="sunrise">🌅 Wschód słońca</button>
              <button class="seg-btn ${draft.offMode === "none" ? "active" : ""}" data-sched-offmode="none">— Brak WYŁ</button>
            </div>

            ${draft.offMode === "time" ? `
              <div class="row-flex" style="justify-content:space-between;">
                <span style="font-size:12.5px;">Godzina wyłączenia</span>
                <input type="time" value="${this._esc(draft.offTime)}" data-sched-field="offTime"
                  style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;border-radius:8px;padding:4px 8px;font-size:13px;font-weight:700;font-family:monospace;" />
              </div>
            ` : draft.offMode === "sunrise" ? `
              <div class="param-row" style="padding:2px 0;border:none;">
                <div class="param-head">
                  <span>Przesunięcie od wschodu słońca</span>
                  <span class="param-val" data-sched-offoff-lbl="1">${this._formatOffsetLabel(draft.offOffsetMin)}</span>
                </div>
                <input type="range" min="-60" max="120" step="5" value="${draft.offOffsetMin}" class="std-sl" data-sched-offoff="1" />
              </div>
            ` : ""}
          </div>

          <div class="sched-sec">
            <div class="cfg-h">
              <div class="sched-sec-title">4. Dni tygodnia</div>
              <div class="row-flex">
                <button class="p-btn sm" data-sched-days="all">Codziennie</button>
                <button class="p-btn sm" data-sched-days="work">Pn–Pt</button>
                <button class="p-btn sm" data-sched-days="weekend">Weekend</button>
              </div>
            </div>
            <div class="day-row">
              ${AURORA_WEEKDAYS.map(
                (d) => `<button class="day-btn ${draft.weekdays.includes(d.id) ? "active" : ""}" data-sched-day="${d.id}">${d.lbl}</button>`
              ).join("")}
            </div>
          </div>

          <div class="sched-sec">
            <div class="sched-sec-title">5. Tryb włączenia</div>
            <div class="seg-row">
              <button class="seg-btn ${draft.actionMode === "preserve" ? "active" : ""}" data-sched-actmode="preserve">🎨 Zachowaj kolor, scenę i efekt (zalecane)</button>
              <button class="seg-btn ${draft.actionMode === "brightness" ? "active" : ""}" data-sched-actmode="brightness">🔆 Wymuś jasność %</button>
            </div>
            ${draft.actionMode === "brightness" ? `
              <div class="param-row" style="padding:2px 0;border:none;">
                <div class="param-head">
                  <span>Jasność docelowa przy WŁ</span>
                  <span class="param-val" data-sched-bri-lbl="1">${draft.brightness}%</span>
                </div>
                <input type="range" min="1" max="100" step="5" value="${draft.brightness}" class="std-sl" data-sched-bri="1" />
              </div>
              <label style="display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;">
                <input type="checkbox" ${draft.dreamview ? "checked" : ""} data-sched-check="dreamview" />
                ✨ Włącz także DreamView (dla kompatybilnych lamp Govee)
              </label>
            ` : ""}
          </div>

          <div class="row-flex" style="justify-content:space-between;padding-top:4px;">
            <div class="row-flex">
              <button class="p-btn sm danger" data-delete-sched="${this._esc(draft.id)}">🗑️ Usuń</button>
              <button class="p-btn sm" data-test-draft-on="1">▶ Test WŁ</button>
              <button class="p-btn sm" data-test-draft-off="1">⏻ Test WYŁ</button>
            </div>
            <button ${this._schedSaving ? "disabled" : ""} class="p-btn act-green" data-save-sched="1">
              ${this._schedSaving ? "Zapisywanie..." : "💾 Zapisz harmonogram w HA"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  _renderConfigPage(presets, allItems) {
    const pr = presets.find((p) => p.id === this._editingPresetId) || presets[0];

    const auroraAutos = (this._config.aurora_automations || []).map((a) => {
      const entity = typeof a === "string" ? a : a.entity;
      const st = this._hass?.states?.[entity];
      return {
        entity,
        name: (typeof a === "object" && a.name) || st?.attributes?.friendly_name || entity,
        desc: (typeof a === "object" && a.desc) || "",
        on: st?.state === "on",
        missing: !st,
      };
    });

    const hueAutos = (this._config.automations || []).map((a) => {
      const entity = typeof a === "string" ? a : a.entity;
      const st = this._hass?.states?.[entity];
      return {
        entity,
        name: (typeof a === "object" && a.name) || st?.attributes?.friendly_name || entity,
        on: st?.state === "on",
      };
    });

    const params = (this._config.parameters || []).map((p) => {
      const entity = typeof p === "string" ? p : p.entity;
      const st = this._hass?.states?.[entity];
      const attrs = st?.attributes || {};
      const isTime = entity.startsWith("input_datetime.");
      const isSelect = entity.startsWith("input_select.") || entity.startsWith("select.");
      const rawTime = String(st?.state || "23:00:00");
      return {
        entity,
        isTime,
        isSelect,
        options: Array.isArray(attrs.options) ? attrs.options : [],
        selectVal: String(st?.state || ""),
        timeVal: rawTime.length >= 5 ? rawTime.slice(0, 5) : "23:00",
        name: (typeof p === "object" && p.name) || attrs.friendly_name || entity,
        val: Number(st?.state ?? 0),
        min: Number(attrs.min ?? 0),
        max: Number(attrs.max ?? 100),
        step: Number(attrs.step ?? 1),
        unit: attrs.unit_of_measurement || "",
        missing: !st,
      };
    });

    return `
      <div class="cfg-grid">
        <!-- LEFT: INTERACTIVE GLOBAL PRESET EDITOR -->
        <div class="cfg-box">
          <div class="cfg-h">
            <div>
              <div class="cfg-title">🎨 Edytor Scen Globalnych</div>
              <div class="cfg-sub">Zmiany działają od razu; przycisk YAML pozwala zapisać je na stałe dla wszystkich urządzeń</div>
            </div>
            <button class="p-btn sm act-cyan" data-copy-yaml="1">${this._copiedFlash ? "✓ Skopiowano!" : "📋 Kopiuj YAML"}</button>
          </div>

          <div class="row-flex">
            ${presets
              .map(
                (p) =>
                  `<button class="p-btn sm ${p.id === pr?.id ? "act-amber" : ""}" data-edit-preset="${this._esc(p.id)}">${this._esc(p.name)} (${p.entities.length})</button>`
              )
              .join("")}
          </div>

          ${pr ? `
            <div class="param-row">
              <div class="param-head">
                <span>Jasność docelowa sceny</span>
                <span class="param-val" data-pr-bri-val="1">${pr.brightness}%</span>
              </div>
              <input type="range" min="10" max="100" step="5" value="${pr.brightness}" class="std-sl" data-pr-bri="1" />
            </div>

            <div class="row-flex" style="justify-content:space-between;">
              <label style="display:flex;align-items:center;gap:7px;font-size:12.5px;cursor:pointer;">
                <input type="checkbox" ${pr.dreamview ? "checked" : ""} data-pr-dv="1" /> Włącz DreamView (Govee)
              </label>
              <label style="display:flex;align-items:center;gap:7px;font-size:12.5px;cursor:pointer;">
                <input type="checkbox" ${pr.turn_off_others ? "checked" : ""} data-pr-off-others="1" /> Zgaś pozostałe lampy
              </label>
            </div>

            <div class="cfg-sub" style="margin-top:4px;">Zaznacz lampy włączane w scenie <strong>${this._esc(pr.name)}</strong>:</div>
            <div class="chk-grid">
              ${allItems
                .map((l) => {
                  const sel = pr.entities.includes(l.entity);
                  return `
                    <label class="chk-item ${sel ? "sel" : ""}">
                      <input type="checkbox" ${sel ? "checked" : ""} data-pr-ent="${this._esc(l.entity)}" />
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${l.isNew ? "✨ " : ""}${this._esc(l.name)}</span>
                    </label>
                  `;
                })
                .join("")}
            </div>

            <div class="row-flex" style="justify-content:space-between;margin-top:4px;">
              <button class="p-btn sm" data-reset-presets="1">↺ Przywróć domyślne</button>
              <button class="p-btn act-amber" data-run-preset="${this._esc(pr.id)}">▶ Przetestuj scenę</button>
            </div>
          ` : ""}
        </div>

        <!-- RIGHT: AUTOMATIONS & PARAMETERS -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          ${auroraAutos.length ? `
            <div class="cfg-box">
              <div>
                <div class="cfg-title">🛡️ Inteligentne Automatyzacje Aurora</div>
                <div class="cfg-sub">Aktywacja funkcji z pakietu <code>aurora_oswietlenie.yaml</code></div>
              </div>
              ${auroraAutos
                .map(
                  (a) => `
                <div class="auto-row">
                  <div>
                    <div class="auto-name">${this._esc(a.name)}</div>
                    ${a.desc ? `<div class="auto-desc">${this._esc(a.desc)}</div>` : ""}
                  </div>
                  <div class="tog ${a.on ? "on" : ""}" data-auto-toggle="${this._esc(a.entity)}" title="${a.missing ? "Brak encji w HA — wgraj pakiet YAML" : "Przełącz"}"></div>
                </div>
              `
                )
                .join("")}
            </div>
          ` : ""}

          ${params.length ? `
            <div class="cfg-box">
              <div class="cfg-title">🎛️ Parametry, Godziny i Przesunięcia</div>
              ${params
                .map((p) =>
                  p.isTime
                    ? `
                <div class="param-row" style="flex-direction:row;align-items:center;justify-content:space-between;gap:10px;">
                  <span style="font-size:12.5px;">${this._esc(p.name)}</span>
                  <input ${p.missing ? "disabled" : ""} type="time" value="${this._esc(p.timeVal)}" data-time-input="${this._esc(p.entity)}"
                    style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;border-radius:8px;padding:4px 8px;font-size:13px;font-weight:700;font-family:monospace;cursor:pointer;" />
                </div>
              `
                    : p.isSelect
                    ? `
                <div class="param-row" style="flex-direction:row;align-items:center;justify-content:space-between;gap:10px;">
                  <span style="font-size:12.5px;">${this._esc(p.name)}</span>
                  <select ${p.missing ? "disabled" : ""} data-param-select="${this._esc(p.entity)}"
                    style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;border-radius:8px;padding:5px 8px;font-size:12px;font-weight:600;max-width:190px;cursor:pointer;">
                    ${p.options.map((opt) => `<option value="${this._esc(opt)}" ${opt === p.selectVal ? "selected" : ""}>${this._esc(opt)}</option>`).join("")}
                  </select>
                </div>
              `
                    : `
                <div class="param-row">
                  <div class="param-head">
                    <span>${this._esc(p.name)}</span>
                    <span class="param-val" data-param-readout="${this._esc(p.entity)}">${p.missing ? "—" : `${p.val > 0 && p.min < 0 ? "+" : ""}${p.val} ${this._esc(p.unit)}`}</span>
                  </div>
                  <input ${p.missing ? "disabled" : ""} type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.val}"
                    class="std-sl" data-param-slider="${this._esc(p.entity)}" data-param-unit="${this._esc(p.unit)}" data-param-signed="${p.min < 0 ? "1" : "0"}" />
                </div>
              `
                )
                .join("")}
            </div>
          ` : ""}

          ${hueAutos.length ? `
            <div class="cfg-box">
              <div class="cfg-title">⏰ Harmonogramy Hue Bridge</div>
              <div class="row-flex">
                ${hueAutos
                  .map(
                    (h) =>
                      `<button class="p-btn sm ${h.on ? "act-amber" : ""}" data-auto-toggle="${this._esc(h.entity)}">${h.on ? "●" : "○"} ${this._esc(h.name)}</button>`
                  )
                  .join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  _renderHelpPage(presets) {
    return `
      <div class="cfg-grid">
        <div class="help-card">
          <h3>✨ Automatyczne wykrywanie nowych lamp</h3>
          <ul>
            <li><strong>Zero ręcznej edycji YAML</strong> — karta skanuje wszystkie encje <code>light.*</code> w Home Assistant i automatycznie wykrywa nowe urządzenia (np. <strong>Twinkly Łańcuch</strong>, nowe taśmy Govee czy żarówki Hue).</li>
            <li><strong>Inteligentne dopasowanie strefy</strong> — nowe lampy Twinkly trafiają automatycznie do <em>Twinkly Elewacja</em>, Govee do <em>Govee Zewnętrzne</em>, Hue do <em>Ogród &amp; Elewacja</em>, a pozostałe do zakładki <em>✨ Nowo wykryte</em>.</li>
            <li><strong>Przycisk ⇄ na karcie lampy</strong> — przenosi oprawę do dowolnej strefy, ukrywa niechciane encje diagnostyczne lub kopiuje gotowy blok <code>zones:</code> do YAML.</li>
            <li><strong>Filtr ✨ Nowe / 👁️ Odłączone</strong> — jeśli nowa lampa sezonowa jest chwilowo wyłączona z gniazdka (<code>offline</code>), kliknięcie przycisku <em>✨ Nowe</em> automatycznie ją odsłoni.</li>
          </ul>
        </div>

        <div class="help-card">
          <h3>⏰ Harmonogramy grup świateł (24/7)</h3>
          <ul>
            <li><strong>Niezależne harmonogramy per strefa lub własna grupa</strong> — w zakładce <strong>⏰ Harmonogramy</strong> (lub klikając <code>+ ⏰</code> przy strefie) utworzysz osobne reguły WŁ/WYŁ dla dowolnej strefy albo wybranej listy lamp.</li>
            <li><strong>Zapis bezpośrednio w Home Assistant</strong> — każdy harmonogram zapisuje się jako natywna automatyzacja HA (<code>automations.yaml</code>), dzięki czemu działa na serwerze 24/7 i synchronizuje się między komputerem, telefonem i panelem CrowPanel.</li>
            <li><strong>Ochrona kolorów i efektów</strong> — domyślny tryb <em>Zachowaj kolor, scenę i efekt</em> wysyła czyste <code>light.turn_on</code> bez zmiany jasności i animacji Twinkly/Govee.</li>
            <li><strong>Praca przez północ</strong> — wyłączenie po północy (np. 20:00 → 01:00 w piątek i sobotę) automatycznie przesuwa wyłączenie na sobotę/niedzielę rano.</li>
          </ul>
        </div>

        <div class="help-card">
          <h3>💡 Sterowanie na karcie lampy</h3>
          <ul>
            <li><strong>Kliknięcie w ikonę 2.5D oprawy</strong> — natychmiastowe włączenie lub wyłączenie danej lampy/strefy.</li>
            <li><strong>Kliknięcie w nazwę lampy</strong> — otwiera natywne okno Home Assistant z pełnym kołem barw, temperaturą bieli i pojedynczymi żarówkami strefy Hue.</li>
            <li><strong>Gradientowy pasek jasności + Koło Barw 360°</strong> — płynne ściemnianie (1–100%) oraz szybki wybór koloru RGB i temperatury bieli 2200–6500K.</li>
            <li><strong>Selektor sceny / trybu</strong> — zmienia scenę Philips Hue, efekt Govee lub tryb Twinkly (<code>movie / effect / playlist</code>) bez opuszczania karty.</li>
          </ul>
        </div>

        <div class="help-card">
          <h3>🎨 Sceny globalne i automatyzacje Aurora</h3>
          <ul>
            ${presets
              .map(
                (p) =>
                  `<li><strong>${this._esc(p.name)}</strong> — włącza ${p.entities.length} wybranych lamp na <strong>${p.brightness}%</strong>${p.dreamview ? " + aktywuje <strong>DreamView</strong>" : ""}${p.turn_off_others ? " oraz gasi pozostałe strefy" : ""}.</li>`
              )
              .join("")}
            <li><strong>🛡️ Pakiet <code>aurora_oswietlenie.yaml</code></strong> — w zakładce <strong>⚙️ Sceny i Auto</strong> sterujesz nadrzędnymi regułami (Inteligentny zmierzch Sencor, Watchdog Hue/Govee, Tryb Dobranoc z roletami, Ochrona baterii TP30).</li>
          </ul>
        </div>
      </div>
    `;
  }

  _runPreset(preset, allItems) {
    if (!preset || !this._hass) return;
    const online = allItems.filter((l) => !l.offline);
    const targetItems = online.filter((l) => preset.entities.includes(l.entity));
    if (targetItems.length) {
      this._hass.callService("light", "turn_on", {
        entity_id: targetItems.map((l) => l.entity),
        brightness_pct: preset.brightness,
      });
    }
    if (preset.dreamview) {
      const dvs = targetItems.map((l) => l.dvSwitch).filter(Boolean);
      if (dvs.length) this._hass.callService("switch", "turn_on", { entity_id: dvs });
    }
    if (preset.turn_off_others) {
      const others = online.filter((l) => !preset.entities.includes(l.entity)).map((l) => l.entity);
      if (others.length) this._hass.callService("light", "turn_off", { entity_id: others });
    }
  }

  _bindEvents(zones, allItems, presets, schedules = []) {
    const root = this.shadowRoot;

    root.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => {
        this._page = el.getAttribute("data-nav");
        this._schedMsg = null;
        this._lastSig = "";
        this._render();
      });
    });

    root.querySelector("[data-toggle-only-on]")?.addEventListener("click", () => {
      this._onlyOn = !this._onlyOn;
      this._lastSig = "";
      this._render();
    });
    root.querySelector("[data-toggle-only-new]")?.addEventListener("click", () => {
      this._onlyNew = !this._onlyNew;
      if (this._onlyNew && allItems.some((l) => l.isDiscovered && l.offline)) {
        this._hideOffline = false;
      }
      this._lastSig = "";
      this._render();
    });
    root.querySelector("[data-toggle-hide-off]")?.addEventListener("click", () => {
      this._hideOffline = !this._hideOffline;
      this._lastSig = "";
      this._render();
    });
    root.querySelector("[data-unhide-all]")?.addEventListener("click", () => {
      const ov = this._getZoneOverrides();
      this._saveZoneOverrides({ ...ov, hidden: [] });
      this._lastSig = "";
      this._render();
    });
    root.querySelectorAll("[data-zone-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this._activeZone = el.getAttribute("data-zone-tab");
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openMoreInfo(this, el.getAttribute("data-more-info"));
      });
    });
    root.querySelectorAll("[data-expand-sub]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-expand-sub");
        if (this._expandedLights.has(eid)) this._expandedLights.delete(eid);
        else this._expandedLights.add(eid);
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-sub-all]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.getAttribute("data-sub-all");
        const parentId = el.getAttribute("data-parent");
        const parent = allItems.find((x) => x.entity === parentId);
        if (!parent || !parent.subLights?.length) return;
        const ids = parent.subLights.filter((s) => !s.offline).map((s) => s.entity);
        if (!ids.length) return;
        this._hass?.callService("light", act === "on" ? "turn_on" : "turn_off", { entity_id: ids });
      });
    });

    // Zone assignment modal bindings
    root.querySelectorAll("[data-open-assign]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._zoneAssignEntity = el.getAttribute("data-open-assign");
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelector("[data-za-box]")?.addEventListener("click", (ev) => ev.stopPropagation());
    root.querySelectorAll("[data-za-close]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._zoneAssignEntity = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-assign-zone]").forEach((el) => {
      el.addEventListener("click", () => {
        const zId = el.getAttribute("data-assign-zone");
        const eid = el.getAttribute("data-assign-ent");
        const ov = this._getZoneOverrides();
        this._saveZoneOverrides({ ...ov, assign: { ...ov.assign, [eid]: zId } });
        this._zoneAssignEntity = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-reset-assign]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-reset-assign");
        const ov = this._getZoneOverrides();
        const nextAssign = { ...ov.assign };
        delete nextAssign[eid];
        this._saveZoneOverrides({ ...ov, assign: nextAssign });
        this._zoneAssignEntity = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-hide-entity]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-hide-entity");
        const ov = this._getZoneOverrides();
        const nextAssign = { ...ov.assign };
        delete nextAssign[eid];
        this._saveZoneOverrides({ assign: nextAssign, hidden: [...ov.hidden, eid] });
        this._zoneAssignEntity = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelector("[data-copy-zones-yaml]")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(this._zonesToYaml(zones, allItems));
        this._copiedZonesFlash = true;
        this._lastSig = "";
        this._render();
        setTimeout(() => {
          this._copiedZonesFlash = false;
          this._lastSig = "";
          this._render();
        }, 1800);
      } catch (_) {}
    });

    // Zone header schedule shortcuts
    root.querySelectorAll("[data-zone-sched]").forEach((el) => {
      el.addEventListener("click", () => {
        const zid = el.getAttribute("data-zone-sched");
        const existing = schedules.find((s) => s.targetMode === "zone" && s.zoneId === zid);
        this._page = "schedules";
        this._schedMsg = null;
        if (existing) {
          this._editingSchedId = existing.id;
          this._schedDraft = this._normalizeSched(existing);
        } else {
          this._editingSchedId = "__new__";
          this._schedDraft = this._createDefaultScheduleDraft(zones, zid);
        }
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-open-sched]").forEach((el) => {
      el.addEventListener("click", () => {
        const sid = el.getAttribute("data-open-sched");
        const found = schedules.find((s) => s.id === sid);
        this._page = "schedules";
        this._schedMsg = null;
        if (found) {
          this._editingSchedId = found.id;
          this._schedDraft = this._normalizeSched(found);
        }
        this._lastSig = "";
        this._render();
      });
    });

    // Built-in Aurora Color Wheel modal bindings
    root.querySelectorAll("[data-open-wheel]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._colorPickerEntity = el.getAttribute("data-open-wheel");
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelector("[data-cw-box]")?.addEventListener("click", (ev) => ev.stopPropagation());
    root.querySelectorAll("[data-cw-close]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._colorPickerEntity = null;
        this._dragging = false;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-cw-cct]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-cw-cct");
        const hasCct = el.getAttribute("data-has-cct") === "1";
        if (hasCct) {
          this._hass?.callService("light", "turn_on", {
            entity_id: eid,
            color_temp_kelvin: Number(el.getAttribute("data-kelvin")),
          });
        } else {
          const rgb = el.getAttribute("data-rgb").split(",").map(Number);
          this._hass?.callService("light", "turn_on", { entity_id: eid, rgb_color: rgb });
        }
      });
    });
    const wheel = root.querySelector("[data-cw-wheel]");
    if (wheel) {
      const eid = wheel.getAttribute("data-cw-wheel");
      const cursor = root.querySelector("[data-cw-cursor]");
      const dot = root.querySelector("[data-cw-dot]");
      const hexLbl = root.querySelector("[data-cw-hex]");
      let activeRgb = null;

      const pickFromEvent = (ev) => {
        const rect = wheel.getBoundingClientRect();
        const r = rect.width / 2;
        const cx = rect.left + r;
        const cy = rect.top + r;
        let dx = ev.clientX - cx;
        let dy = ev.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > r) {
          dx = (dx / dist) * r;
          dy = (dy / dist) * r;
        }
        const sat = Math.min(1, Math.hypot(dx, dy) / r);
        const hue = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        activeRgb = auroraHsvToRgb(hue, sat, 1);
        const hex = "#" + activeRgb.map((c) => c.toString(16).padStart(2, "0")).join("");
        if (cursor) {
          cursor.style.left = `${((dx + r) / (2 * r)) * 100}%`;
          cursor.style.top = `${((dy + r) / (2 * r)) * 100}%`;
          cursor.style.background = hex;
        }
        if (dot) dot.style.background = hex;
        if (hexLbl) hexLbl.textContent = hex.toUpperCase();
      };

      wheel.addEventListener("pointerdown", (ev) => {
        this._dragging = true;
        wheel.setPointerCapture(ev.pointerId);
        pickFromEvent(ev);
      });
      wheel.addEventListener("pointermove", (ev) => {
        if (!this._dragging) return;
        pickFromEvent(ev);
      });
      wheel.addEventListener("pointerup", (ev) => {
        if (!this._dragging) return;
        pickFromEvent(ev);
        this._dragging = false;
        if (activeRgb) {
          this._hass?.callService("light", "turn_on", { entity_id: eid, rgb_color: activeRgb });
        }
      });
    }
    root.querySelectorAll("[data-toggle-light]").forEach((el) => {
      el.addEventListener("click", () => {
        this._hass?.callService("light", "toggle", { entity_id: el.getAttribute("data-toggle-light") });
      });
    });
    root.querySelectorAll("[data-auto-toggle], [data-sw-toggle]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-auto-toggle") || el.getAttribute("data-sw-toggle");
        this._hass?.callService("homeassistant", "toggle", { entity_id: eid });
      });
    });
    root.querySelectorAll("[data-scene-select]").forEach((el) => {
      el.addEventListener("change", () => {
        this._hass?.callService("select", "select_option", {
          entity_id: el.getAttribute("data-scene-select"),
          option: el.value,
        });
      });
    });
    root.querySelectorAll("[data-color-entity]").forEach((el) => {
      el.addEventListener("click", () => {
        const rgb = el.getAttribute("data-rgb").split(",").map(Number);
        this._hass?.callService("light", "turn_on", {
          entity_id: el.getAttribute("data-color-entity"),
          rgb_color: rgb,
        });
      });
    });

    // Brightness sliders with live fill update
    root.querySelectorAll("[data-bri-slider]").forEach((el) => {
      const eid = el.getAttribute("data-bri-slider");
      const readout = root.querySelector(`[data-bri-readout="${CSS.escape(eid)}"]`);
      const fill = root.querySelector(`[data-bri-fill="${CSS.escape(eid)}"]`);
      el.addEventListener("pointerdown", () => { this._dragging = true; });
      el.addEventListener("input", () => {
        if (readout) readout.textContent = `${el.value}%`;
        if (fill) fill.style.width = `${el.value}%`;
      });
      el.addEventListener("change", () => {
        this._dragging = false;
        this._hass?.callService("light", "turn_on", { entity_id: eid, brightness_pct: Number(el.value) });
      });
      el.addEventListener("pointerup", () => { this._dragging = false; });
    });

    // Zone actions
    root.querySelectorAll("[data-zone-act]").forEach((el) => {
      el.addEventListener("click", () => {
        const act = el.getAttribute("data-zone-act");
        const z = zones.find((x) => x.id === el.getAttribute("data-zone-id"));
        if (!z) return;
        const ids = z.items.filter((l) => !l.offline).map((l) => l.entity);
        if (!ids.length) return;
        if (act === "on") this._hass?.callService("light", "turn_on", { entity_id: ids });
        else if (act === "off") this._hass?.callService("light", "turn_off", { entity_id: ids });
        else if (act === "dim40") this._hass?.callService("light", "turn_on", { entity_id: ids, brightness_pct: 40 });
      });
    });

    // Run global preset or all off
    root.querySelectorAll("[data-run-preset]").forEach((el) => {
      el.addEventListener("click", () => {
        const pr = presets.find((p) => p.id === el.getAttribute("data-run-preset"));
        this._runPreset(pr, allItems);
      });
    });
    root.querySelector("[data-all-off]")?.addEventListener("click", () => {
      const online = allItems.filter((l) => !l.offline).map((l) => l.entity);
      if (online.length) this._hass?.callService("light", "turn_off", { entity_id: online });
    });

    // ---- SCHEDULES TAB BINDINGS ----
    root.querySelectorAll("[data-new-sched-zone]").forEach((el) => {
      el.addEventListener("click", () => {
        const zid = el.getAttribute("data-new-sched-zone");
        this._editingSchedId = "__new__";
        this._schedDraft = this._createDefaultScheduleDraft(zones, zid);
        this._schedMsg = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelector("[data-refresh-scheds]")?.addEventListener("click", () => {
      this._schedFetchState.clear();
      this._entRegLoaded = false;
      this._ensureEntityRegistry();
      this._syncHaGroupSchedules();
      this._schedMsg = { type: "ok", text: "Odświeżono listę opraw i automatyzacji z Home Assistant." };
      this._lastSig = "";
      this._render();
    });
    root.querySelector("[data-copy-all-sched-yaml]")?.addEventListener("click", async () => {
      const blocks = [];
      for (const s of schedules) {
        const built = this._buildHaAutomationPayload(s, allItems);
        if (built.payload) blocks.push(this._automationPayloadToYaml(built.payload));
      }
      if (!blocks.length) return;
      try {
        await navigator.clipboard.writeText(`automation:\n${blocks.join("\n\n")}`);
        this._copiedSchedYaml = "__all__";
        this._lastSig = "";
        this._render();
        setTimeout(() => {
          this._copiedSchedYaml = "";
          this._lastSig = "";
          this._render();
        }, 1800);
      } catch (_) {}
    });
    root.querySelectorAll("[data-select-sched]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        if (ev.target.closest("[data-sched-toggle], [data-resync-sched], [data-test-sched-on], [data-test-sched-off]")) return;
        const sid = el.getAttribute("data-select-sched");
        const found = schedules.find((s) => s.id === sid);
        if (!found) return;
        this._editingSchedId = found.id;
        this._schedDraft = this._normalizeSched(found);
        this._schedMsg = null;
        this._lastSig = "";
        this._render();
      });
    });
    root.querySelectorAll("[data-sched-toggle]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const found = schedules.find((s) => s.id === el.getAttribute("data-sched-toggle"));
        this._toggleScheduleEnabled(found);
      });
    });
    root.querySelectorAll("[data-resync-sched]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const found = schedules.find((s) => s.id === el.getAttribute("data-resync-sched"));
        if (found) this._resyncZoneSchedule(found, zones, allItems);
      });
    });
    root.querySelectorAll("[data-test-sched-on]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const found = schedules.find((s) => s.id === el.getAttribute("data-test-sched-on"));
        this._testScheduleAction(found, true, allItems);
      });
    });
    root.querySelectorAll("[data-test-sched-off]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const found = schedules.find((s) => s.id === el.getAttribute("data-test-sched-off"));
        this._testScheduleAction(found, false, allItems);
      });
    });

    if (this._schedDraft) {
      const draft = this._schedDraft;
      root.querySelectorAll("[data-sched-field]").forEach((el) => {
        const key = el.getAttribute("data-sched-field");
        el.addEventListener("input", () => {
          draft[key] = el.value;
        });
        el.addEventListener("change", () => {
          draft[key] = el.value;
        });
      });
      root.querySelectorAll("[data-sched-target]").forEach((el) => {
        el.addEventListener("click", () => {
          const mode = el.getAttribute("data-sched-target");
          draft.targetMode = mode;
          if (mode === "zone") {
            const zid = draft.zoneId || zones.find((z) => z.items.length > 0)?.id || "__all_outdoor__";
            draft.zoneId = zid;
            draft.zoneName = this._getZoneName(zones, zid);
            draft.entities = this._getZoneEntities(zones, zid);
          }
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelector("[data-sched-zone-select]")?.addEventListener("change", (ev) => {
        const zid = ev.target.value;
        const oldAutoPrefix = draft.zoneName ? `${draft.zoneName} —` : "";
        draft.zoneId = zid;
        draft.zoneName = this._getZoneName(zones, zid);
        draft.entities = this._getZoneEntities(zones, zid);
        if (!draft.name || draft.name.startsWith(oldAutoPrefix)) {
          draft.name = `${draft.zoneName} — Wieczór`;
        }
        this._lastSig = "";
        this._render();
      });
      root.querySelectorAll("[data-sched-add-zone]").forEach((el) => {
        el.addEventListener("click", () => {
          const zEnts = this._getZoneEntities(zones, el.getAttribute("data-sched-add-zone"));
          draft.entities = [...new Set([...draft.entities, ...zEnts])];
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelector("[data-sched-clear-ents]")?.addEventListener("click", () => {
        draft.entities = [];
        this._lastSig = "";
        this._render();
      });
      root.querySelectorAll("[data-sched-ent]").forEach((el) => {
        el.addEventListener("change", () => {
          const eid = el.getAttribute("data-sched-ent");
          if (el.checked && !draft.entities.includes(eid)) draft.entities.push(eid);
          else if (!el.checked) draft.entities = draft.entities.filter((x) => x !== eid);
          el.closest(".chk-item")?.classList.toggle("sel", el.checked);
        });
      });
      root.querySelectorAll("[data-sched-onmode]").forEach((el) => {
        el.addEventListener("click", () => {
          draft.onMode = el.getAttribute("data-sched-onmode");
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelectorAll("[data-sched-offmode]").forEach((el) => {
        el.addEventListener("click", () => {
          draft.offMode = el.getAttribute("data-sched-offmode");
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelectorAll("[data-sched-actmode]").forEach((el) => {
        el.addEventListener("click", () => {
          draft.actionMode = el.getAttribute("data-sched-actmode");
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelectorAll("[data-sched-check]").forEach((el) => {
        el.addEventListener("change", () => {
          const k = el.getAttribute("data-sched-check");
          draft[k] = el.checked;
          if (k === "smartDusk") {
            this._lastSig = "";
            this._render();
          }
        });
      });
      const bindDraftRange = (attr, lblAttr, key, fmt) => {
        const sl = root.querySelector(`[${attr}]`);
        const lbl = root.querySelector(`[${lblAttr}]`);
        sl?.addEventListener("pointerdown", () => { this._dragging = true; });
        sl?.addEventListener("input", () => {
          draft[key] = Number(sl.value);
          if (lbl) lbl.textContent = fmt(draft[key]);
        });
        sl?.addEventListener("change", () => { this._dragging = false; });
        sl?.addEventListener("pointerup", () => { this._dragging = false; });
      };
      bindDraftRange("data-sched-onoff", "data-sched-onoff-lbl", "onOffsetMin", (v) => this._formatOffsetLabel(v));
      bindDraftRange("data-sched-offoff", "data-sched-offoff-lbl", "offOffsetMin", (v) => this._formatOffsetLabel(v));
      bindDraftRange("data-sched-solar", "data-sched-solar-lbl", "smartDuskThreshold", (v) => `${v} W/m²`);
      bindDraftRange("data-sched-bri", "data-sched-bri-lbl", "brightness", (v) => `${v}%`);

      root.querySelectorAll("[data-sched-day]").forEach((el) => {
        el.addEventListener("click", () => {
          const d = el.getAttribute("data-sched-day");
          if (draft.weekdays.includes(d)) {
            if (draft.weekdays.length > 1) draft.weekdays = draft.weekdays.filter((x) => x !== d);
          } else {
            draft.weekdays = AURORA_ALL_DAYS.filter((x) => x === d || draft.weekdays.includes(x));
          }
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelectorAll("[data-sched-days]").forEach((el) => {
        el.addEventListener("click", () => {
          const p = el.getAttribute("data-sched-days");
          if (p === "all") draft.weekdays = [...AURORA_ALL_DAYS];
          else if (p === "work") draft.weekdays = ["mon", "tue", "wed", "thu", "fri"];
          else if (p === "weekend") draft.weekdays = ["sat", "sun"];
          this._lastSig = "";
          this._render();
        });
      });
      root.querySelector("[data-save-sched]")?.addEventListener("click", () => {
        this._saveScheduleToHa(draft, zones, allItems);
      });
      root.querySelector("[data-delete-sched]")?.addEventListener("click", () => {
        this._deleteScheduleFromHa(this._editingSchedId === "__new__" ? "__new__" : draft.id);
      });
      root.querySelector("[data-test-draft-on]")?.addEventListener("click", () => {
        const preview = draft.targetMode === "zone" && draft.zoneId
          ? { ...draft, entities: this._getZoneEntities(zones, draft.zoneId) }
          : draft;
        this._testScheduleAction(preview, true, allItems);
      });
      root.querySelector("[data-test-draft-off]")?.addEventListener("click", () => {
        const preview = draft.targetMode === "zone" && draft.zoneId
          ? { ...draft, entities: this._getZoneEntities(zones, draft.zoneId) }
          : draft;
        this._testScheduleAction(preview, false, allItems);
      });
      root.querySelector("[data-copy-sched-yaml]")?.addEventListener("click", async () => {
        const preview = draft.targetMode === "zone" && draft.zoneId
          ? { ...draft, entities: this._getZoneEntities(zones, draft.zoneId), zoneName: this._getZoneName(zones, draft.zoneId) }
          : draft;
        const built = this._buildHaAutomationPayload(preview, allItems);
        if (built.error) {
          this._schedMsg = { type: "err", text: built.error };
          this._render();
          return;
        }
        try {
          await navigator.clipboard.writeText(`automation:\n${this._automationPayloadToYaml(built.payload)}`);
          this._copiedSchedYaml = draft.id;
          this._lastSig = "";
          this._render();
          setTimeout(() => {
            this._copiedSchedYaml = "";
            this._lastSig = "";
            this._render();
          }, 1800);
        } catch (_) {}
      });
    }

    // Config tab: Preset editor controls
    root.querySelectorAll("[data-edit-preset]").forEach((el) => {
      el.addEventListener("click", () => {
        this._editingPresetId = el.getAttribute("data-edit-preset");
        this._lastSig = "";
        this._render();
      });
    });
    const curPr = presets.find((p) => p.id === this._editingPresetId);
    if (curPr) {
      const briSl = root.querySelector("[data-pr-bri]");
      const briVal = root.querySelector("[data-pr-bri-val]");
      briSl?.addEventListener("input", () => {
        curPr.brightness = Number(briSl.value);
        if (briVal) briVal.textContent = `${curPr.brightness}%`;
      });
      briSl?.addEventListener("change", () => this._savePresetsLocal());

      root.querySelector("[data-pr-dv]")?.addEventListener("change", (ev) => {
        curPr.dreamview = ev.target.checked;
        this._savePresetsLocal();
      });
      root.querySelector("[data-pr-off-others]")?.addEventListener("change", (ev) => {
        curPr.turn_off_others = ev.target.checked;
        this._savePresetsLocal();
      });
      root.querySelectorAll("[data-pr-ent]").forEach((el) => {
        el.addEventListener("change", () => {
          const eid = el.getAttribute("data-pr-ent");
          if (el.checked && !curPr.entities.includes(eid)) curPr.entities.push(eid);
          else if (!el.checked) curPr.entities = curPr.entities.filter((x) => x !== eid);
          this._savePresetsLocal();
          this._lastSig = "";
          this._render();
        });
      });
    }

    root.querySelector("[data-reset-presets]")?.addEventListener("click", () => {
      try { window.localStorage.removeItem(this._storageKey()); } catch (_) {}
      this._presetsState = null;
      this._lastSig = "";
      this._render();
    });

    root.querySelector("[data-copy-yaml]")?.addEventListener("click", async () => {
      const yamlLines = ["presets:"];
      for (const p of presets) {
        yamlLines.push(`  - id: ${p.id}`);
        yamlLines.push(`    name: "${p.name}"`);
        yamlLines.push(`    brightness: ${p.brightness}`);
        yamlLines.push(`    dreamview: ${p.dreamview}`);
        yamlLines.push(`    turn_off_others: ${p.turn_off_others}`);
        yamlLines.push(`    entities:`);
        for (const e of p.entities) yamlLines.push(`      - ${e}`);
      }
      try {
        await navigator.clipboard.writeText(yamlLines.join("\n"));
        this._copiedFlash = true;
        this._lastSig = "";
        this._render();
        setTimeout(() => {
          this._copiedFlash = false;
          this._lastSig = "";
          this._render();
        }, 1800);
      } catch (_) {}
    });

    // Config tab: input_number parameter sliders
    root.querySelectorAll("[data-param-slider]").forEach((el) => {
      const eid = el.getAttribute("data-param-slider");
      const unit = el.getAttribute("data-param-unit") || "";
      const signed = el.getAttribute("data-param-signed") === "1";
      const readout = root.querySelector(`[data-param-readout="${CSS.escape(eid)}"]`);
      el.addEventListener("pointerdown", () => { this._dragging = true; });
      el.addEventListener("input", () => {
        const v = Number(el.value);
        if (readout) readout.textContent = `${v > 0 && signed ? "+" : ""}${v} ${unit}`;
      });
      el.addEventListener("change", () => {
        this._dragging = false;
        this._hass?.callService("input_number", "set_value", { entity_id: eid, value: Number(el.value) });
      });
      el.addEventListener("pointerup", () => { this._dragging = false; });
    });

    root.querySelectorAll("[data-time-input]").forEach((el) => {
      el.addEventListener("change", () => {
        const eid = el.getAttribute("data-time-input");
        if (el.value) {
          this._hass?.callService("input_datetime", "set_datetime", {
            entity_id: eid,
            time: `${el.value}:00`,
          });
        }
      });
    });
    root.querySelectorAll("[data-param-select]").forEach((el) => {
      el.addEventListener("change", () => {
        const eid = el.getAttribute("data-param-select");
        const domain = eid.startsWith("input_select.") ? "input_select" : "select";
        this._hass?.callService(domain, "select_option", { entity_id: eid, option: el.value });
      });
    });
  }
}

class AuroraLightsHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || "Centrum Oświetlenia"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja statusu Govee MQTT
          <input id="mqtt_status_entity" type="text" value="${this._config.mqtt_status_entity || "sensor.govee_integration_mqtt_status"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja nasłonecznienia (W/m²)
          <input id="solar_entity" type="text" value="${this._config.solar_entity || "sensor.weather_station_sws_12500_solar_irradiance"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">
          <input id="auto_discover" type="checkbox" ${this._config.auto_discover !== false ? "checked" : ""} />
          Automatycznie wykrywaj nowe encje <code>light.*</code> (Hue, Govee, Twinkly)
        </label>
        <div style="font-size:12px;color:var(--secondary-text-color);">
          Harmonogramy grup ustawisz bezpośrednio w zakładce <strong>⏰ Harmonogramy</strong> na karcie. Strefy bazowe (<code>zones</code>) oraz wykluczenia (<code>exclude_entities</code>) konfiguruj w YAML.
        </div>
      </div>
    `;
    ["title", "mqtt_status_entity", "solar_entity"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
    this.querySelector("#auto_discover").addEventListener("change", (ev) => {
      this._config = { ...this._config, auto_discover: ev.target.checked };
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    });
  }
}

/* ============================================================================
 * 9. CARD 8: custom:aurora-miele-hub-card (v1.10.0 — Visual v2)
 * Spatial Obsidian + Elevated 2.5D Miele Kitchen & Laundry Hub
 * Dramatic Standby vs Running contrast, breathing Aurora glow, 4px cycle
 * progress ribbon, 112x116px animated hardware stages (Dishwasher AutoDos,
 * Washer TwinDos zero-wobble drum, Steam Oven Combi, 6-Zone Induction Hob
 * with concentric pulsing coils + Hood, BioFresh HydroBreeze Fridge) & SolaX PV.
 * ============================================================================ */
function auroraMieleStatePL(raw) {
  const s = String(raw || "").toLowerCase();
  const map = {
    off: "Wyłączona",
    on: "Włączona",
    running: "Pracuje",
    in_use: "Pracuje",
    programmed: "Zaplanowana",
    waiting_to_start: "Oczekuje",
    pause: "Pauza",
    finished: "Zakończona",
    end_programmed: "Zakończona",
    failure: "Awaria",
    not_connected: "Niepołączona",
    no_program: "—",
    not_running: "Gotowa",
    unknown: "—",
    unavailable: "Offline",
  };
  return map[s] || raw || "—";
}

function auroraMieleActive(raw) {
  const s = String(raw || "").toLowerCase();
  return ["running", "in_use", "programmed", "waiting_to_start", "pause", "on"].includes(s);
}

function auroraHobStep(raw) {
  const s = String(raw || "").toLowerCase();
  if (!s || s === "unknown" || s === "unavailable" || s === "off") return 0;
  if (s.includes("boost")) return "B";
  const m = s.match(/(\d+)/);
  return m ? Number(m[1]) : 0;
}

function auroraMieleMins(raw) {
  const s = String(raw || "").trim();
  if (!s || s === "—" || s === "unknown" || s === "unavailable") return null;
  const hm = s.match(/^(\d+):(\d{2})(?::\d{2})?$/);
  if (hm) return Number(hm[1]) * 60 + Number(hm[2]);
  const num = Number(s.replace(",", "."));
  return Number.isFinite(num) && num >= 0 ? num : null;
}

function auroraMieleProgress(elapsedRaw, remRaw) {
  const el = auroraMieleMins(elapsedRaw);
  const rem = auroraMieleMins(remRaw);
  if (el === null || rem === null || el + rem <= 0) return null;
  return Math.max(2, Math.min(99, Math.round((el / (el + rem)) * 100)));
}

const MIELE_DEFAULT_PROGRAMS = {
  dishwasher: [
    { id: 1, name: "ECO" },
    { id: 2, name: "Automatyczny 45–65°C" },
    { id: 3, name: "Intensywny 75°C" },
    { id: 6, name: "QuickPowerWash 65°C" },
    { id: 9, name: "Delikatny 45°C" },
    { id: 13, name: "ExtraQuiet 40 dB" },
  ],
  washer: [
    { id: 1, name: "Bawełna" },
    { id: 3, name: "Tkaniny delikatne / Minimum Iron" },
    { id: 4, name: "Delikatne" },
    { id: 8, name: "Wełna" },
    { id: 24, name: "Koszule" },
    { id: 27, name: "Express 20" },
    { id: 29, name: "Ciemne / Jeans" },
    { id: 50, name: "QuickPowerWash" },
    { id: 122, name: "ECO 40–60" },
  ],
  oven: [
    { id: 1, name: "Termoobieg Plus" },
    { id: 6, name: "Góra / Dół" },
    { id: 7, name: "Pieczenie intensywne" },
    { id: 13, name: "Grill" },
    { id: 14, name: "Grill z termoobiegiem" },
    { id: 19, name: "Gotowanie na parze" },
    { id: 29, name: "Pieczenie parowe (Combi)" },
    { id: 31, name: "Podgrzewanie parowe" },
  ],
};

class AuroraMieleHubCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("aurora-miele-hub-card-editor");
  }
  static getStubConfig() {
    return {
      title: "Miele Kitchen & Laundry Hub",
      pv_power_entity: "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001",
      battery_soc_entity: "sensor.system_solax_developer_battery_soc_device_tp30ah806ad132",
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._lastSig = "";
    this._ui = {
      drawer: null,
      loading: {},
      programs: {},
      selectedProg: { dishwasher: 2, washer: 1, oven: 1 },
      ovenTemp: 180,
      ovenMins: 45,
      toast: {},
    };
  }

  setConfig(config) {
    const cfg = config || {};
    this._config = {
      title: cfg.title || "Miele Kitchen & Laundry Hub",
      pv_power_entity:
        cfg.pv_power_entity !== undefined
          ? cfg.pv_power_entity
          : "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001",
      battery_soc_entity:
        cfg.battery_soc_entity !== undefined
          ? cfg.battery_soc_entity
          : "sensor.system_solax_developer_battery_soc_device_tp30ah806ad132",
      dishwasher: {
        device_id: "",
        state: "sensor.dishwasher",
        power: "switch.dishwasher_power",
        start_button: "button.dishwasher_start",
        pause_button: "button.dishwasher_pause",
        stop_button: "button.dishwasher_stop",
        door: "binary_sensor.dishwasher_drzwi",
        mobile_start: "binary_sensor.dishwasher_mobile_start",
        problem: "binary_sensor.dishwasher_problem",
        program: "sensor.dishwasher_program",
        phase: "sensor.dishwasher_program_phase",
        elapsed: "sensor.dishwasher_elapsed_time",
        remaining: "sensor.dishwasher_remaining_time",
        finish: "sensor.dishwasher_finish",
        energy: "sensor.dishwasher_energy_consumption",
        water: "sensor.dishwasher_water_consumption",
        powerdisk: "sensor.dishwasher_powerdisk_level",
        rinse_aid: "sensor.dishwasher_rinse_aid_level",
        salt: "sensor.dishwasher_salt_level",
        ...(cfg.dishwasher || {}),
      },
      washer: {
        device_id: "",
        state: "sensor.washing_machine",
        power: "switch.washing_machine_power",
        start_button: "button.washing_machine_start",
        pause_button: "button.washing_machine_pause",
        stop_button: "button.washing_machine_stop",
        door: "binary_sensor.washing_machine_drzwi",
        mobile_start: "binary_sensor.washing_machine_mobile_start",
        problem: "binary_sensor.washing_machine_problem",
        program: "sensor.washing_machine_program",
        phase: "sensor.washing_machine_program_phase",
        target_temp: "sensor.washing_machine_temperatura_docelowa",
        spin: "sensor.washing_machine_spin_speed",
        elapsed: "sensor.washing_machine_elapsed_time",
        remaining: "sensor.washing_machine_remaining_time",
        finish: "sensor.washing_machine_finish",
        twindos_1: "sensor.washing_machine_twindos_1_level",
        twindos_2: "sensor.washing_machine_twindos_2_level",
        ...(cfg.washer || {}),
      },
      oven: {
        device_id: "",
        state: "sensor.steam_oven_combi",
        power: "switch.steam_oven_combi_power",
        start_button: "button.steam_oven_combi_start",
        pause_button: "button.steam_oven_combi_pause",
        stop_button: "button.steam_oven_combi_stop",
        light: "light.steam_oven_combi_light",
        door: "binary_sensor.steam_oven_combi_drzwi",
        remote: "binary_sensor.steam_oven_combi_remote_control",
        problem: "binary_sensor.steam_oven_combi_problem",
        program: "sensor.steam_oven_combi_program",
        temp: "sensor.steam_oven_combi_temperatura",
        target_temp: "sensor.steam_oven_combi_temperatura_docelowa",
        elapsed: "sensor.steam_oven_combi_elapsed_time",
        remaining: "sensor.steam_oven_combi_remaining_time",
        finish: "sensor.steam_oven_combi_finish",
        descaling: "sensor.steam_oven_combi_descaling_cycles",
        ...(cfg.oven || {}),
      },
      cooking: {
        hob_state: "sensor.hob",
        hob_problem: "binary_sensor.hob_problem",
        plates: [
          "sensor.hob_plate_1",
          "sensor.hob_plate_2",
          "sensor.hob_plate_3",
          "sensor.hob_plate_4",
          "sensor.hob_plate_5",
          "sensor.hob_plate_6",
        ],
        hood_state: "sensor.hood",
        hood_fan: "fan.hood_fan",
        hood_light: "light.hood_light",
        hood_ambient: "light.hood_ambient_light",
        ...(cfg.cooking || {}),
      },
      fridge: {
        temp: "sensor.chlodziarka_1",
        setpoint: "number.chlodziarka_1_setpoint",
        hydrobreeze: "select.chlodziarka_1_hydrobreeze",
        supercool: "switch.chlodziarka_1_supercool",
        party: "switch.chlodziarka_1_partymode",
        night: "switch.chlodziarka_1_nightmode",
        ...(cfg.fridge || {}),
      },
    };
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._computeSig();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  getCardSize() {
    return 12;
  }

  _allTrackedEntities() {
    const c = this._config || {};
    const list = [c.pv_power_entity, c.battery_soc_entity];
    for (const grp of [c.dishwasher, c.washer, c.oven, c.cooking, c.fridge]) {
      if (!grp) continue;
      for (const [k, v] of Object.entries(grp)) {
        if (k === "device_id") continue;
        if (Array.isArray(v)) list.push(...v);
        else if (typeof v === "string" && v) list.push(v);
      }
    }
    return list.filter(Boolean);
  }

  _computeSig() {
    if (!this._hass || !this._config) return "";
    const fanPct = this._hass.states[this._config.cooking?.hood_fan]?.attributes?.percentage ?? "";
    return (
      this._allTrackedEntities()
        .map((eid) => `${eid}:${this._hass.states[eid]?.state ?? ""}`)
        .join("|") + `|hoodPct:${fanPct}`
    );
  }

  _esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _resolveDeviceId(stateEntity, explicitId) {
    if (explicitId) return explicitId;
    return this._hass?.entities?.[stateEntity]?.device_id || "";
  }

  _findButton(stateEntity, explicitBtn, kind) {
    const h = this._hass;
    if (!h) return null;
    if (explicitBtn && h.states[explicitBtn]) return explicitBtn;
    const devId = this._resolveDeviceId(stateEntity, "");
    if (!devId || !h.entities) return explicitBtn || null;
    const patterns = {
      start: /start|uruchom|wzn/i,
      pause: /pause|pauz|wstrzym/i,
      stop: /stop|zatrzym|przerw/i,
    };
    const rx = patterns[kind];
    for (const [eid, meta] of Object.entries(h.entities)) {
      if (meta?.device_id === devId && eid.startsWith("button.") && rx.test(eid)) {
        return eid;
      }
    }
    return explicitBtn || null;
  }

  _actionBarHtml(appKey, cfg, isRunning, remoteReady) {
    const h = this._hass;
    const startBtn = this._findButton(cfg.state, cfg.start_button, "start");
    const pauseBtn = this._findButton(cfg.state, cfg.pause_button, "pause");
    const stopBtn = this._findButton(cfg.state, cfg.stop_button, "stop");
    const isAvail = (eid) => eid && h?.states?.[eid] && h.states[eid].state !== "unavailable";
    const open = this._ui.drawer === appKey;
    return `
      <div class="ctrl-bar">
        <button class="pill sm ${isAvail(startBtn) ? "ok" : "muted"}" data-press="${this._esc(startBtn || "")}" data-app="${appKey}" title="${isAvail(startBtn) ? "Start / Wznów program" : "Wymaga aktywnego MobileStart lub wybranego programu"}">▶ Start</button>
        <button class="pill sm ${isAvail(pauseBtn) ? "amber" : "muted"}" data-press="${this._esc(pauseBtn || "")}" data-app="${appKey}" title="Wstrzymaj program">⏸ Pauza</button>
        <button class="pill sm ${isAvail(stopBtn) ? "danger" : "muted"}" data-press="${this._esc(stopBtn || "")}" data-app="${appKey}" title="Zatrzymaj program">⏹ Stop</button>
        <button class="pill sm ${open ? "on" : ""}" style="margin-left:auto;" data-drawer="${appKey}">⚙️ Program ${open ? "▴" : "▾"}</button>
      </div>
    `;
  }

  _programDrawerHtml(appKey, cfg, remoteReady) {
    if (this._ui.drawer !== appKey) return "";
    const fetched = this._ui.programs[appKey];
    const list = fetched && fetched.length ? fetched : MIELE_DEFAULT_PROGRAMS[appKey] || [];
    const selId = this._ui.selectedProg[appKey] ?? list[0]?.id ?? 1;
    const loading = !!this._ui.loading[appKey];
    const toast = this._ui.toast[appKey];
    const isOven = appKey === "oven";

    return `
      <div class="drawer">
        <div class="drawer-head">
          <span class="drawer-title">📱 Ustawienia i uruchomienie (${fetched ? `API: ${fetched.length} prog.` : "presety Miele"})</span>
          <button class="pill sm" data-fetch-progs="${appKey}" ${loading ? "disabled" : ""}>${loading ? "⏳ Pobieram..." : "🔄 Pobierz z Miele"}</button>
        </div>

        ${!remoteReady ? `<div class="hint-warn">⚠️ Włącz <strong>MobileStart / Remote Control</strong> na urządzeniu (i zasilanie ⏻), aby zdalnie uruchomić program.</div>` : ""}

        <div class="drawer-row">
          <label class="d-lbl">Program</label>
          <select class="d-sel" data-prog-sel="${appKey}">
            ${list.map((p) => `<option value="${this._esc(p.id)}" ${Number(selId) === Number(p.id) ? "selected" : ""}>${this._esc(p.name)} (ID ${this._esc(p.id)})</option>`).join("")}
          </select>
          <input class="d-num" type="number" min="1" max="999" value="${this._esc(selId)}" data-prog-id="${appKey}" title="Własne Program ID" />
        </div>

        ${isOven ? `
          <div class="drawer-col">
            <div class="drawer-head">
              <span class="d-lbl">Temperatura docelowa</span>
              <span class="d-val">${this._ui.ovenTemp}°C</span>
            </div>
            <input class="d-range" type="range" min="30" max="250" step="5" value="${this._ui.ovenTemp}" data-oven-temp />
            <div class="chip-row">
              ${[100, 160, 180, 200, 220].map((t) => `<button class="chip ${this._ui.ovenTemp === t ? "on" : ""}" data-set-temp="${t}">${t === 100 ? "100°C Para" : `${t}°C`}</button>`).join("")}
            </div>
          </div>
          <div class="drawer-col">
            <div class="drawer-head">
              <span class="d-lbl">Czas pieczenia / parowania</span>
              <span class="d-val">${Math.floor(this._ui.ovenMins / 60)}h ${String(this._ui.ovenMins % 60).padStart(2, "0")}m</span>
            </div>
            <div class="chip-row">
              ${[15, 30, 45, 60, 90].map((m) => `<button class="chip ${this._ui.ovenMins === m ? "on" : ""}" data-set-mins="${m}">${m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`}</button>`).join("")}
              <input class="d-num" style="width:68px;" type="number" min="1" max="720" value="${this._ui.ovenMins}" data-oven-mins title="Czas w minutach" />
            </div>
          </div>
        ` : ""}

        <button class="launch-btn" data-launch="${appKey}">▶ Ustaw i uruchom program</button>

        ${toast ? `<div class="toast ${toast.ok ? "ok" : "err"}">${this._esc(toast.msg)}</div>` : ""}
      </div>
    `;
  }

  async _fetchPrograms(appKey) {
    const cfg = this._config?.[appKey];
    if (!cfg || !this._hass) return;
    const devId = this._resolveDeviceId(cfg.state, cfg.device_id);
    if (!devId) {
      this._ui.toast[appKey] = { ok: false, msg: "Nie znaleziono device_id — podaj je w YAML lub przeładuj integrację Miele." };
      this._render();
      return;
    }
    this._ui.loading[appKey] = true;
    this._ui.toast[appKey] = null;
    this._render();
    try {
      const res = await this._hass.callWS({
        type: "call_service",
        domain: "miele",
        service: "get_programs",
        service_data: { device_id: devId },
        return_response: true,
      });
      const rawList = res?.response?.programs || res?.programs || [];
      if (Array.isArray(rawList) && rawList.length) {
        this._ui.programs[appKey] = rawList.map((p) => ({
          id: p.program_id ?? p.id,
          name: p.name || p.program_name || p.program || `Program ${p.program_id ?? p.id}`,
        }));
        this._ui.selectedProg[appKey] = this._ui.programs[appKey][0].id;
        this._ui.toast[appKey] = { ok: true, msg: `Pobrano ${rawList.length} programów z urządzenia Miele.` };
      } else {
        this._ui.toast[appKey] = { ok: false, msg: "Urządzenie nie zwróciło listy (włącz zasilanie ⏻ i MobileStart)." };
      }
    } catch (e) {
      this._ui.toast[appKey] = { ok: false, msg: `Błąd Miele API: ${e?.message || "włącz urządzenie i MobileStart"}` };
    } finally {
      this._ui.loading[appKey] = false;
      this._render();
    }
  }

  async _launchProgram(appKey) {
    const cfg = this._config?.[appKey];
    if (!cfg || !this._hass) return;
    const devId = this._resolveDeviceId(cfg.state, cfg.device_id);
    const progId = Number(this._ui.selectedProg[appKey] || 1);
    if (!devId) {
      this._ui.toast[appKey] = { ok: false, msg: "Brak device_id urządzenia w HA." };
      this._render();
      return;
    }
    try {
      if (appKey === "oven") {
        const hrs = String(Math.floor(this._ui.ovenMins / 60)).padStart(2, "0");
        const mins = String(this._ui.ovenMins % 60).padStart(2, "0");
        await this._hass.callService("miele", "set_program_oven", {
          device_id: devId,
          program_id: progId,
          temperature: Number(this._ui.ovenTemp),
          duration: `${hrs}:${mins}:00`,
        });
        this._ui.toast[appKey] = { ok: true, msg: `Wysłano: Program ${progId} · ${this._ui.ovenTemp}°C · ${hrs}:${mins}` };
      } else {
        await this._hass.callService("miele", "set_program", {
          device_id: devId,
          program_id: progId,
        });
        this._ui.toast[appKey] = { ok: true, msg: `Uruchomiono program ID ${progId}.` };
      }
    } catch (e) {
      this._ui.toast[appKey] = { ok: false, msg: `Nie udało się uruchomić: ${e?.message || "sprawdź zasilanie i MobileStart"}` };
    }
    this._render();
  }

  _meterBar(label, val, entityId, lowThresh = 15) {
    const hasVal = val !== null && val !== undefined && Number.isFinite(val);
    const pct = hasVal ? Math.max(0, Math.min(100, Math.round(val))) : 0;
    const isLow = hasVal && pct <= lowThresh;
    const color = isLow ? "#f43f5e" : pct < 40 ? "#fbbf24" : "#38bdf8";
    return `
      <div class="m-row" data-more-info="${this._esc(entityId)}">
        <div class="m-head">
          <span class="m-lbl">${this._esc(label)}</span>
          <span class="m-val ${isLow ? "low" : ""}">${hasVal ? `${pct}%${isLow ? " ⚠️" : ""}` : "—"}</span>
        </div>
        <div class="m-track"><div class="m-fill" style="width:${hasVal ? Math.max(4, pct) : 0}%;background:${color};"></div></div>
      </div>
    `;
  }

  _ribbonHtml(running, pct) {
    if (!running) return "";
    if (pct !== null) {
      return `<div class="prog-ribbon"><div class="prog-ribbon-fill" style="width:${pct}%;"></div></div>`;
    }
    return `<div class="prog-ribbon"><div class="prog-ribbon-indet"></div></div>`;
  }

  _render() {
    if (!this._config) return;
    const h = this._hass;
    const c = this._config;

    // 1. Dishwasher
    const dCfg = c.dishwasher;
    const dRaw = strState(h, dCfg.state, "off");
    const dRun = auroraMieleActive(dRaw);
    const dDoor = boolState(h, dCfg.door);
    const dMob = boolState(h, dCfg.mobile_start);
    const dProg = auroraMieleStatePL(strState(h, dCfg.program, "—"));
    const dPhase = auroraMieleStatePL(strState(h, dCfg.phase, "—"));
    const dRem = strState(h, dCfg.remaining, "—");
    const dFin = strState(h, dCfg.finish, "—");
    const dPct = dRun ? auroraMieleProgress(strState(h, dCfg.elapsed, ""), dRem) : null;
    const dKwh = strState(h, dCfg.energy, "—");
    const dWat = strState(h, dCfg.water, "—");
    const dDisk = numState(h, dCfg.powerdisk, null);
    const dRinse = numState(h, dCfg.rinse_aid, null);
    const dSalt = numState(h, dCfg.salt, null);

    // 2. Washer
    const wCfg = c.washer;
    const wRaw = strState(h, wCfg.state, "off");
    const wRun = auroraMieleActive(wRaw);
    const wDoor = boolState(h, wCfg.door);
    const wMob = boolState(h, wCfg.mobile_start);
    const wProg = auroraMieleStatePL(strState(h, wCfg.program, "—"));
    const wPhase = auroraMieleStatePL(strState(h, wCfg.phase, "—"));
    const wTemp = strState(h, wCfg.target_temp, "—");
    const wSpin = strState(h, wCfg.spin, "—");
    const wRem = strState(h, wCfg.remaining, "—");
    const wFin = strState(h, wCfg.finish, "—");
    const wPct = wRun ? auroraMieleProgress(strState(h, wCfg.elapsed, ""), wRem) : null;
    const wT1 = numState(h, wCfg.twindos_1, null);
    const wT2 = numState(h, wCfg.twindos_2, null);
    const wLed1 = wT1 !== null && wT1 <= 15 ? "#f43f5e" : wT1 !== null && wT1 < 40 ? "#fbbf24" : "#38bdf8";
    const wLed2 = wT2 !== null && wT2 <= 15 ? "#f43f5e" : wT2 !== null && wT2 < 40 ? "#fbbf24" : "#38bdf8";

    // 3. Steam Oven Combi
    const oCfg = c.oven;
    const oRaw = strState(h, oCfg.state, "off");
    const oRun = auroraMieleActive(oRaw);
    const oLight = h?.states?.[oCfg.light]?.state === "on";
    const oRemote = boolState(h, oCfg.remote);
    const oProg = auroraMieleStatePL(strState(h, oCfg.program, "—"));
    const oTemp = numState(h, oCfg.temp, null);
    const oTarget = numState(h, oCfg.target_temp, null);
    const oRem = strState(h, oCfg.remaining, "—");
    const oFin = strState(h, oCfg.finish, "—");
    const oPct = oRun ? auroraMieleProgress(strState(h, oCfg.elapsed, ""), oRem) : null;
    const oDesc = numState(h, oCfg.descaling, 0);

    // 4. Cooking: Hob + Hood
    const kCfg = c.cooking;
    const plates = (kCfg.plates || []).map((eid) => ({
      entity: eid,
      step: auroraHobStep(strState(h, eid, "0")),
    }));
    const activePlates = plates.filter((p) => p.step !== 0).length;
    const hoodFanOn = h?.states?.[kCfg.hood_fan]?.state === "on";
    const hoodPct = hoodFanOn ? Number(h?.states?.[kCfg.hood_fan]?.attributes?.percentage ?? 50) : 0;
    const hoodStep = !hoodFanOn || hoodPct <= 0 ? 0 : hoodPct <= 30 ? 1 : hoodPct <= 60 ? 2 : hoodPct <= 85 ? 3 : 4;
    const hoodLightOn = h?.states?.[kCfg.hood_light]?.state === "on";
    const hoodAmbOn = h?.states?.[kCfg.hood_ambient]?.state === "on";
    const cookingActive = activePlates > 0 || hoodFanOn;

    // 5. Fridge BioFresh HydroBreeze
    const fCfg = c.fridge;
    const fTemp = numState(h, fCfg.temp, null);
    const fSet = numState(h, fCfg.setpoint, 6);
    const fSetAttrs = h?.states?.[fCfg.setpoint]?.attributes || {};
    const fMin = Number(fSetAttrs.min ?? 2);
    const fMax = Number(fSetAttrs.max ?? 9);
    const fHydroSt = h?.states?.[fCfg.hydrobreeze];
    const fHydroVal = fHydroSt?.state || "—";
    const fHydroOpts = Array.isArray(fHydroSt?.attributes?.options) ? fHydroSt.attributes.options : [];
    const fSuper = boolState(h, fCfg.supercool);
    const fParty = boolState(h, fCfg.party);
    const fNight = boolState(h, fCfg.night);
    const fMistOn = fSuper || (fHydroVal && !["off", "unknown", "unavailable", "—"].includes(String(fHydroVal).toLowerCase()));

    // Alerts & PV Advisor
    const alerts = [];
    if (dSalt !== null && dSalt <= 15) alerts.push(`Sól (${Math.round(dSalt)}%)`);
    if (dDisk !== null && dDisk <= 15) alerts.push(`PowerDisk (${Math.round(dDisk)}%)`);
    if (dRinse !== null && dRinse <= 15) alerts.push(`Nabłyszczacz (${Math.round(dRinse)}%)`);
    if (wT1 !== null && wT1 <= 15) alerts.push(`TwinDos 1 (${Math.round(wT1)}%)`);
    if (wT2 !== null && wT2 <= 15) alerts.push(`TwinDos 2 (${Math.round(wT2)}%)`);

    const pvW = numState(h, c.pv_power_entity, null);
    const soc = numState(h, c.battery_soc_entity, null);
    const pvGood = (pvW !== null && pvW >= 1500) || (soc !== null && soc >= 70);
    const pvBadgeHtml =
      pvW !== null || soc !== null
        ? `<span class="pill ${pvGood ? "ok" : ""}">☀️ PV: ${pvW !== null ? `${(pvW / 1000).toFixed(1)} kW` : "—"}${soc !== null ? ` · Bat ${Math.round(soc)}%` : ""}${pvGood ? " · Dobry start" : ""}</span>`
        : "";

    const activeCount = [dRun, wRun, oRun, cookingActive, fSuper].filter(Boolean).length;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f1f5f9; }
        * { box-sizing: border-box; }

        .wrap {
          background:
            radial-gradient(ellipse 85% 45% at 12% -5%, rgba(14, 165, 233, 0.14), transparent 60%),
            radial-gradient(ellipse 75% 45% at 88% 0%, rgba(249, 115, 22, 0.14), transparent 55%),
            radial-gradient(ellipse 65% 50% at 50% 108%, rgba(129, 140, 248, 0.12), transparent 60%),
            linear-gradient(180deg, #060a15 0%, #040710 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 22px; padding: 18px;
          box-shadow: 0 22px 55px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.06);
        }

        .header {
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
          padding-bottom: 15px; border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        }
        .brand { display: flex; align-items: center; gap: 13px; }
        .brand-logo {
          width: 48px; height: 46px; border-radius: 15px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, rgba(225, 29, 72, 0.30), rgba(15, 23, 42, 0.94), rgba(56, 189, 248, 0.22));
          border: 1px solid rgba(244, 63, 94, 0.45);
          box-shadow: 0 0 20px rgba(244, 63, 94, 0.20);
          font-weight: 900; font-size: 13px; letter-spacing: -0.03em; color: #fecdd3;
        }
        .title { font-size: 19px; font-weight: 700; color: #f8fafc; line-height: 1.2; }
        .subtitle { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .row-flex { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }

        .pill {
          font-size: 12px; font-weight: 600; padding: 6px 11px; border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(24, 34, 58, 0.82); color: #cbd5e1;
          cursor: pointer; transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 5px;
        }
        .pill:hover { border-color: rgba(56, 189, 248, 0.6); color: #fff; }
        .pill.on { background: rgba(56, 189, 248, 0.22); border-color: #38bdf8; color: #e0f2fe; }
        .pill.amber { background: rgba(251, 191, 36, 0.20); border-color: #fbbf24; color: #fde68a; }
        .pill.danger { background: rgba(244, 63, 94, 0.16); border-color: rgba(244, 63, 94, 0.55); color: #fda4af; }
        .pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(52, 211, 153, 0.5); color: #6ee7b7; }
        .pill.sm { padding: 4px 8px; font-size: 11px; }

        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr)); gap: 16px; margin-top: 16px; }

        /* STANDBY vs RUNNING DRAMATIC CONTRAST */
        .app-card {
          position: relative;
          background: rgba(9, 14, 27, 0.82);
          border-radius: 22px;
          border: 1px solid rgba(148, 163, 184, 0.12);
          padding: 17px;
          overflow: hidden;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, opacity 0.25s ease;
          display: flex; flex-direction: column; gap: 14px;
        }
        .app-card.is-idle { opacity: 0.86; }
        .app-card.is-idle:hover { opacity: 1; border-color: rgba(148, 163, 184, 0.28); }
        .app-card.warn { border-color: rgba(244, 63, 94, 0.48); }

        .app-card.is-running {
          opacity: 1;
          background: linear-gradient(165deg, rgba(17, 26, 48, 0.96) 0%, rgba(9, 15, 30, 0.96) 100%);
          border: 1.5px solid var(--ac-border, rgba(56, 189, 248, 0.78));
          box-shadow:
            0 18px 46px rgba(0, 0, 0, 0.56),
            0 0 34px var(--ac-glow, rgba(56, 189, 248, 0.28)),
            inset 0 1px 0 rgba(255, 255, 255, 0.10);
          animation: cardBreathe 3.2s ease-in-out infinite;
        }
        .app-card.is-running::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(circle 195px at 78px 90px, var(--ac-halo, rgba(56, 189, 248, 0.24)), transparent 72%);
        }
        @keyframes cardBreathe {
          0%, 100% { box-shadow: 0 18px 46px rgba(0,0,0,0.56), 0 0 24px var(--ac-glow, rgba(56,189,248,0.22)); }
          50% { box-shadow: 0 20px 52px rgba(0,0,0,0.6), 0 0 42px var(--ac-glow-hi, rgba(56,189,248,0.44)); }
        }
        .app-card.span2 { grid-column: span 2; }
        @media (max-width: 780px) { .app-card.span2 { grid-column: span 1; } }

        /* Top 4px cycle progress ribbon */
        .prog-ribbon {
          position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: rgba(15, 23, 42, 0.85); overflow: hidden;
        }
        .prog-ribbon-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--ac-dim, #0284c7), var(--ac-color, #38bdf8), #ffffff);
          box-shadow: 0 0 14px var(--ac-color, #38bdf8);
          transition: width 0.4s ease;
        }
        .prog-ribbon-indet {
          height: 100%; width: 45%;
          background: linear-gradient(90deg, transparent, var(--ac-color, #38bdf8), #ffffff, transparent);
          box-shadow: 0 0 14px var(--ac-color, #38bdf8);
          animation: ribbonSlide 2.4s ease-in-out infinite;
        }
        @keyframes ribbonSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(320%); }
        }

        .c-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; position: relative; z-index: 1; }
        .c-name { font-size: 16px; font-weight: 700; color: #f8fafc; cursor: pointer; line-height: 1.25; }
        .c-name:hover { color: #7dd3fc; }
        .c-sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }

        /* Live beacon & Idle pill */
        .live-pill {
          display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
          font-size: 11px; font-weight: 800; letter-spacing: 0.04em; white-space: nowrap;
          background: var(--ac-badge-bg, rgba(56, 189, 248, 0.24));
          border: 1px solid var(--ac-color, #38bdf8); color: #ffffff;
          box-shadow: 0 0 14px var(--ac-glow, rgba(56, 189, 248, 0.4));
        }
        .live-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #ffffff; box-shadow: 0 0 8px #ffffff;
          animation: dotPulse 1.2s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.45); opacity: 0.55; }
        }
        .idle-pill {
          display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 999px;
          font-size: 11px; font-weight: 700; white-space: nowrap;
          background: rgba(30, 41, 59, 0.72); border: 1px solid rgba(148, 163, 184, 0.2); color: #94a3b8;
        }

        /* Elevated 2.5D Hardware Stage */
        .c-body { display: flex; align-items: center; gap: 15px; position: relative; z-index: 1; }
        @media (max-width: 420px) { .c-body { flex-direction: column; align-items: stretch; } }
        .hw-stage {
          width: 112px; height: 116px; border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          background: radial-gradient(circle at 50% 45%, rgba(30, 41, 59, 0.55), rgba(4, 7, 16, 0.92));
          border: 1px solid rgba(148, 163, 184, 0.16);
          flex-shrink: 0; position: relative; z-index: 1; cursor: pointer;
          transition: all 0.25s ease;
        }
        .app-card.is-running .hw-stage {
          background: radial-gradient(circle at 50% 50%, var(--ac-stage, rgba(56, 189, 248, 0.26)), rgba(4, 7, 16, 0.92) 78%);
          border-color: var(--ac-border, rgba(56, 189, 248, 0.65));
          box-shadow: 0 0 24px var(--ac-glow, rgba(56, 189, 248, 0.3)), inset 0 0 16px var(--ac-glow, rgba(56, 189, 248, 0.16));
        }

        .c-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }

        .status-box {
          padding: 10px 12px; border-radius: 13px;
          background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.14);
          font-size: 12px; color: #94a3b8; cursor: pointer;
        }
        .status-box.live {
          background: var(--ac-box-bg, rgba(56, 189, 248, 0.14));
          border-color: var(--ac-border, rgba(56, 189, 248, 0.4));
        }
        .sb-lbl { font-size: 11px; font-weight: 600; color: var(--ac-color, #7dd3fc); }
        .sb-big { font-size: 20px; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #ffffff; line-height: 1.2; margin-top: 2px; }
        .sb-sub { font-size: 11px; color: #cbd5e1; margin-top: 2px; }

        .meters { display: flex; flex-direction: column; gap: 7px; }
        .m-row { display: flex; flex-direction: column; gap: 3px; cursor: pointer; }
        .m-head { display: flex; justify-content: space-between; font-size: 12px; }
        .m-lbl { color: #cbd5e1; font-weight: 500; }
        .m-val { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; color: #f1f5f9; }
        .m-val.low { color: #fb7185; }
        .m-track { height: 7px; border-radius: 999px; background: rgba(30, 41, 59, 0.92); overflow: hidden; }
        .m-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; }

        .foot {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
          font-size: 12px; color: #94a3b8; padding-top: 8px; border-top: 1px solid rgba(148, 163, 184, 0.10);
          position: relative; z-index: 1;
        }
        .door-open { color: #fcd34d; font-weight: 600; }

        /* 6-zone induction cooktop */
        .hob-glass {
          display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; padding: 14px;
          border-radius: 16px; background: #03050c; border: 1px solid rgba(148, 163, 184, 0.16);
          position: relative; z-index: 1;
        }
        @media (max-width: 640px) { .hob-glass { grid-template-columns: repeat(3, 1fr); } }
        .hob-zone {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 9px 6px; border-radius: 13px; cursor: pointer; transition: all 0.2s ease;
          border: 1px solid rgba(148, 163, 184, 0.14); background: rgba(15, 23, 42, 0.5);
        }
        .hob-zone.hot {
          border-color: rgba(244, 63, 94, 0.75); background: rgba(244, 63, 94, 0.14);
          box-shadow: 0 0 24px rgba(244, 63, 94, 0.35);
        }
        .hob-lbl { font-size: 11px; font-weight: 600; color: #64748b; margin-top: 3px; }
        .hob-zone.hot .hob-lbl { color: #fecdd3; }

        /* Fridge controls */
        .fridge-big { font-size: 24px; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #67e8f9; line-height: 1; }
        .set-row {
          display: flex; align-items: center; justify-content: space-between; padding: 8px 10px;
          border-radius: 12px; background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(148, 163, 184, 0.14);
        }
        .sel-box {
          background: rgba(15, 23, 42, 0.94); border: 1px solid rgba(34, 211, 238, 0.45);
          color: #67e8f9; border-radius: 8px; padding: 4px 8px; font-size: 12px; font-weight: 700; cursor: pointer;
        }

        /* Zero-wobble axial animations */
        @keyframes spinFast { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin-drum { animation: spinFast 1.3s linear infinite; transform-origin: 0px 0px; }
        .spin-spray { animation: spinSlow 2.0s linear infinite; transform-origin: 0px 0px; }
        .spin-oven-fan { animation: spinFast 1.1s linear infinite; transform-origin: 0px 0px; }

        @keyframes riseFade {
          0% { transform: translateY(6px); opacity: 0; }
          40% { opacity: 0.95; }
          100% { transform: translateY(-10px); opacity: 0; }
        }
        .rise-1 { animation: riseFade 1.8s ease-out infinite; }
        .rise-2 { animation: riseFade 1.8s ease-out 0.6s infinite; }
        .rise-3 { animation: riseFade 1.8s ease-out 1.2s infinite; }

        @keyframes heatPulse {
          0%, 100% { opacity: 0.55; transform: scale(0.97); }
          50% { opacity: 1; transform: scale(1.03); }
        }
        .coil-hot { animation: heatPulse 1.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }

        /* Miele App Action Bar & Program Drawer */
        .pill.muted { opacity: 0.52; }
        .pill.muted:hover { opacity: 0.9; }
        .ctrl-bar {
          display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
          padding-top: 10px; border-top: 1px solid rgba(148, 163, 184, 0.12);
          position: relative; z-index: 1;
        }
        .drawer {
          display: flex; flex-direction: column; gap: 10px; padding: 12px;
          border-radius: 15px; background: rgba(4, 9, 22, 0.92);
          border: 1px solid var(--ac-border, rgba(56, 189, 248, 0.45));
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
          position: relative; z-index: 1;
        }
        .drawer-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .drawer-title { font-size: 12px; font-weight: 700; color: #e2e8f0; }
        .drawer-row { display: flex; align-items: center; gap: 8px; }
        .drawer-col { display: flex; flex-direction: column; gap: 6px; }
        .d-lbl { font-size: 11px; font-weight: 600; color: #94a3b8; white-space: nowrap; }
        .d-val { font-size: 12px; font-weight: 800; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--ac-color, #38bdf8); }
        .d-sel {
          flex: 1; min-width: 0; background: rgba(15, 23, 42, 0.96);
          border: 1px solid rgba(148, 163, 184, 0.28); color: #f8fafc;
          border-radius: 9px; padding: 6px 8px; font-size: 12px; font-weight: 600;
        }
        .d-num {
          width: 62px; background: rgba(15, 23, 42, 0.96);
          border: 1px solid rgba(148, 163, 184, 0.28); color: #f8fafc;
          border-radius: 9px; padding: 6px 8px; font-size: 12px; font-family: monospace; text-align: center;
        }
        .d-range { width: 100%; accent-color: var(--ac-color, #f97316); cursor: pointer; }
        .chip-row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }
        .chip {
          font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 8px;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(24, 34, 58, 0.8); color: #cbd5e1;
          cursor: pointer; transition: all 0.15s ease;
        }
        .chip.on { background: var(--ac-badge-bg, rgba(56, 189, 248, 0.26)); border-color: var(--ac-color, #38bdf8); color: #fff; }
        .launch-btn {
          width: 100%; padding: 9px 12px; border-radius: 11px; border: 1px solid var(--ac-color, #38bdf8);
          background: linear-gradient(90deg, var(--ac-dim, #0284c7), var(--ac-color, #38bdf8));
          color: #fff; font-size: 13px; font-weight: 800; letter-spacing: 0.02em; cursor: pointer;
          box-shadow: 0 6px 20px var(--ac-glow, rgba(56, 189, 248, 0.32));
          transition: filter 0.15s ease, transform 0.12s ease;
        }
        .launch-btn:hover { filter: brightness(1.1); }
        .launch-btn:active { transform: scale(0.99); }
        .hint-warn {
          font-size: 11px; color: #fde68a; background: rgba(251, 191, 36, 0.12);
          border: 1px solid rgba(251, 191, 36, 0.35); border-radius: 9px; padding: 7px 9px; line-height: 1.35;
        }
        .toast { font-size: 11px; font-weight: 600; border-radius: 9px; padding: 7px 9px; }
        .toast.ok { background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(52, 211, 153, 0.45); color: #6ee7b7; }
        .toast.err { background: rgba(244, 63, 94, 0.16); border: 1px solid rgba(244, 63, 94, 0.45); color: #fda4af; }
        .hood-steps {
          display: inline-flex; align-items: center; gap: 3px; padding: 3px; border-radius: 10px;
          background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.2);
        }
        .hood-step {
          font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 7px; border: none;
          background: transparent; color: #94a3b8; cursor: pointer; transition: all 0.15s ease;
        }
        .hood-step:hover { color: #fff; }
        .hood-step.on { background: rgba(56, 189, 248, 0.28); color: #e0f2fe; box-shadow: 0 0 10px rgba(56, 189, 248, 0.3); }
        .hood-step.boost.on { background: rgba(244, 63, 94, 0.35); color: #ffe4e6; box-shadow: 0 0 12px rgba(244, 63, 94, 0.4); }
      </style>

      <div class="wrap">
        <div class="header">
          <div class="brand">
            <div class="brand-logo">Miele</div>
            <div>
              <div class="title">${this._esc(c.title)}</div>
              <div class="subtitle">${activeCount > 0 ? `Aktywne urządzenia: ${activeCount} · ` : "Wszystkie urządzenia w spoczynku · "}Zmywarka · Pralka · Piekarnik · Płyta + Okap · Chłodziarka</div>
            </div>
          </div>
          <div class="row-flex">
            ${pvBadgeHtml}
            ${alerts.length ? `<span class="pill danger">⚠️ Uzupełnij: ${this._esc(alerts.join(", "))}</span>` : `<span class="pill ok">✓ Materiały eksploatacyjne OK</span>`}
          </div>
        </div>

        <div class="grid">
          <!-- 1. ZMYWARKA AUTODOS -->
          <div class="app-card ${dRun ? "is-running" : "is-idle"} ${!dRun && dSalt !== null && dSalt <= 15 ? "warn" : ""}" style="--ac-color:#38bdf8;--ac-dim:#0284c7;--ac-border:rgba(56,189,248,0.75);--ac-glow:rgba(56,189,248,0.28);--ac-glow-hi:rgba(56,189,248,0.46);--ac-halo:rgba(56,189,248,0.22);--ac-stage:rgba(14,165,233,0.28);--ac-badge-bg:rgba(14,165,233,0.28);--ac-box-bg:rgba(14,165,233,0.14);">
            ${this._ribbonHtml(dRun, dPct)}

            <div class="c-head">
              <div>
                <div class="c-name" data-more-info="${this._esc(dCfg.state)}">Zmywarka AutoDos</div>
                <div class="c-sub">${dRun ? `${this._esc(dProg)}${dPhase !== "—" ? ` · ${this._esc(dPhase)}` : ""}` : `${this._esc(auroraMieleStatePL(dRaw))} · ${dDoor ? "Drzwi uchylone" : "Zamknięta"}`}</div>
              </div>
              <div class="row-flex" style="gap:5px;flex-wrap:nowrap;">
                ${dRun ? `<span class="live-pill"><span class="live-dot"></span>PRACUJE${dPct !== null ? ` · ${dPct}%` : ""}</span>` : `<span class="idle-pill">STANDBY</span>`}
                <button class="pill sm ${dRun ? "on" : ""}" data-toggle="${this._esc(dCfg.power)}" title="Zasilanie">⏻</button>
              </div>
            </div>

            <div class="c-body">
              <div class="hw-stage" data-more-info="${this._esc(dCfg.state)}">
                <svg width="94" height="100" viewBox="0 0 94 100">
                  <defs>
                    <linearGradient id="dwBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0b1120"/></linearGradient>
                    <linearGradient id="dwWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/><stop offset="100%" stop-color="#0369a1" stop-opacity="0.12"/></linearGradient>
                  </defs>
                  <rect x="8" y="4" width="78" height="92" rx="10" fill="url(#dwBody)" stroke="${dRun ? "#38bdf8" : "#475569"}" stroke-width="2"/>
                  <rect x="13" y="9" width="68" height="15" rx="4" fill="#020617"/>
                  <rect x="20" y="15" width="26" height="3" rx="1.5" fill="${dRun ? "#38bdf8" : "#475569"}"/>
                  <circle cx="68" cy="16.5" r="3" fill="${dRun ? "#34d399" : "#475569"}"/>
                  <rect x="15" y="29" width="64" height="59" rx="6" fill="${dRun ? "url(#dwWater)" : "#070c18"}" stroke="${dRun ? "#38bdf8" : "#1e293b"}" stroke-width="1.4"/>
                  <line x1="21" y1="45" x2="73" y2="45" stroke="${dRun ? "#7dd3fc" : "#334155"}" stroke-width="1.6"/>
                  <line x1="21" y1="74" x2="73" y2="74" stroke="${dRun ? "#7dd3fc" : "#334155"}" stroke-width="1.6"/>
                  <path d="M27 45 v-9 m8 9 v-10 m8 10 v-9 m14 9 v-11 m7 11 v-9" stroke="${dRun ? "#bae6fd" : "#334155"}" stroke-width="2" stroke-linecap="round"/>
                  <g transform="translate(47, 59)">
                    <g class="${dRun ? "spin-spray" : ""}">
                      <line x1="-18" y1="0" x2="18" y2="0" stroke="${dRun ? "#e0f2fe" : "#475569"}" stroke-width="3" stroke-linecap="round"/>
                      <circle r="3.5" fill="${dRun ? "#38bdf8" : "#64748b"}"/>
                    </g>
                  </g>
                  ${dRun ? `
                    <circle cx="30" cy="64" r="2.2" fill="#bae6fd" class="rise-1"/>
                    <circle cx="52" cy="68" r="2.6" fill="#7dd3fc" class="rise-2"/>
                    <circle cx="64" cy="62" r="2.0" fill="#e0f2fe" class="rise-3"/>
                  ` : ""}
                </svg>
              </div>

              <div class="c-info">
                ${dRun ? `
                  <div class="status-box live" data-more-info="${this._esc(dCfg.remaining)}">
                    <div class="sb-lbl">Pozostały czas</div>
                    <div class="sb-big">${this._esc(dRem)}</div>
                    <div class="sb-sub">${dFin !== "—" ? `Koniec: <strong>${this._esc(dFin)}</strong> · ` : ""}${this._esc(dKwh)} · ${this._esc(dWat)}</div>
                  </div>
                ` : `
                  <div class="status-box" data-more-info="${this._esc(dCfg.state)}">
                    <div>Gotowa do uruchomienia</div>
                    <div style="color:${dMob ? "#6ee7b7" : "#94a3b8"};font-weight:600;margin-top:2px;">${dMob ? "● MobileStart aktywny" : "○ MobileStart wyłączony"}</div>
                  </div>
                `}
                <div class="meters">
                  ${this._meterBar("PowerDisk", dDisk, dCfg.powerdisk)}
                  ${this._meterBar("Nabłyszczacz", dRinse, dCfg.rinse_aid)}
                  ${this._meterBar("Sól regeneracyjna", dSalt, dCfg.salt)}
                </div>
              </div>
            </div>

            <div class="foot">
              <span>⚡ ${this._esc(dKwh)} · 💧 ${this._esc(dWat)}</span>
              <span class="${dDoor ? "door-open" : ""}">${dDoor ? "🚪 Drzwi otwarte" : "🔒 Zamknięta"}</span>
            </div>
            ${this._actionBarHtml("dishwasher", dCfg, dRun, dMob)}
            ${this._programDrawerHtml("dishwasher", dCfg, dMob)}
          </div>

          <!-- 2. PRALKA TWINDOS -->
          <div class="app-card ${wRun ? "is-running" : "is-idle"} ${!wRun && ((wT1 !== null && wT1 <= 15) || (wT2 !== null && wT2 <= 15)) ? "warn" : ""}" style="--ac-color:#818cf8;--ac-dim:#4f46e5;--ac-border:rgba(129,140,248,0.78);--ac-glow:rgba(129,140,248,0.30);--ac-glow-hi:rgba(129,140,248,0.48);--ac-halo:rgba(129,140,248,0.24);--ac-stage:rgba(99,102,241,0.30);--ac-badge-bg:rgba(99,102,241,0.32);--ac-box-bg:rgba(99,102,241,0.16);">
            ${this._ribbonHtml(wRun, wPct)}

            <div class="c-head">
              <div>
                <div class="c-name" data-more-info="${this._esc(wCfg.state)}">Pralka TwinDos</div>
                <div class="c-sub">${wRun ? `${this._esc(wProg)}${wPhase !== "—" ? ` · ${this._esc(wPhase)}` : ""}` : `${this._esc(auroraMieleStatePL(wRaw))} · ${wDoor ? "Drzwi uchylone" : "Zamknięta"}`}</div>
              </div>
              <div class="row-flex" style="gap:5px;flex-wrap:nowrap;">
                ${wRun ? `<span class="live-pill"><span class="live-dot"></span>PRACUJE${wPct !== null ? ` · ${wPct}%` : ""}</span>` : `<span class="idle-pill">STANDBY</span>`}
                <button class="pill sm ${wRun ? "on" : ""}" data-toggle="${this._esc(wCfg.power)}" title="Zasilanie">⏻</button>
              </div>
            </div>

            <div class="c-body">
              <div class="hw-stage" data-more-info="${this._esc(wCfg.state)}">
                <svg width="94" height="100" viewBox="0 0 94 100">
                  <defs>
                    <linearGradient id="wmBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0b1120"/></linearGradient>
                    <radialGradient id="wmDrum" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#050814"/></radialGradient>
                  </defs>
                  <rect x="8" y="4" width="78" height="92" rx="10" fill="url(#wmBody)" stroke="${wRun ? "#818cf8" : "#475569"}" stroke-width="2"/>
                  <rect x="13" y="9" width="68" height="15" rx="4" fill="#020617"/>
                  <rect x="18" y="13" width="16" height="7" rx="2" fill="#1e293b"/>
                  <circle cx="52" cy="16.5" r="4" fill="#1e293b" stroke="${wRun ? "#818cf8" : "#475569"}" stroke-width="1.5"/>
                  <circle cx="71" cy="16.5" r="2.8" fill="${wRun ? "#34d399" : "#475569"}"/>
                  <circle cx="47" cy="57" r="26" fill="#070c18" stroke="${wRun ? "#a5b4fc" : "#64748b"}" stroke-width="3.5"/>
                  <circle cx="47" cy="57" r="21" fill="url(#wmDrum)"/>
                  ${wRun ? `<path d="M27 61 Q37 54 47 61 T67 61 A21 21 0 0 1 27 61 Z" fill="#38bdf8" opacity="0.45"/>` : ""}
                  <g transform="translate(47, 57)">
                    <g class="${wRun ? "spin-drum" : ""}">
                      <circle r="17" fill="none" stroke="${wRun ? "#818cf8" : "#334155"}" stroke-width="2" stroke-dasharray="9 5"/>
                      <path d="M-15 0 L-7 0 M7 0 L15 0 M0 -15 L0 -7 M0 7 L0 15" stroke="${wRun ? "#e0e7ff" : "#475569"}" stroke-width="2.4" stroke-linecap="round"/>
                      <circle r="3.5" fill="${wRun ? "#818cf8" : "#475569"}"/>
                    </g>
                  </g>
                  <path d="M32 45 A19 19 0 0 1 56 41" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.28"/>
                  <rect x="22" y="88" width="18" height="3" rx="1.5" fill="${wLed1}"/>
                  <rect x="54" y="88" width="18" height="3" rx="1.5" fill="${wLed2}"/>
                </svg>
              </div>

              <div class="c-info">
                ${wRun ? `
                  <div class="status-box live" data-more-info="${this._esc(wCfg.remaining)}">
                    <div class="sb-lbl">Pozostały czas</div>
                    <div class="sb-big">${this._esc(wRem)}</div>
                    <div class="sb-sub">${wFin !== "—" ? `Koniec: <strong>${this._esc(wFin)}</strong>` : ""}${wTemp !== "—" ? ` · ${this._esc(wTemp)}°C` : ""}${wSpin !== "—" ? ` · ${this._esc(wSpin)}` : ""}</div>
                  </div>
                ` : `
                  <div class="status-box" data-more-info="${this._esc(wCfg.state)}">
                    <div>Gotowa do prania</div>
                    <div style="color:${wDoor ? "#fcd34d" : "#6ee7b7"};font-weight:600;margin-top:2px;">${wDoor ? "🚪 Drzwi uchylone" : "● Zamknięta · gotowa"}</div>
                  </div>
                `}
                <div class="meters">
                  ${this._meterBar("TwinDos 1 (UltraPhase 1)", wT1, wCfg.twindos_1)}
                  ${this._meterBar("TwinDos 2 (UltraPhase 2)", wT2, wCfg.twindos_2)}
                </div>
              </div>
            </div>

            <div class="foot">
              <span>MobileStart: ${wMob ? "Aktywne" : "Wył."}</span>
              <span class="${wDoor ? "door-open" : ""}">${wDoor ? "🚪 Drzwi otwarte" : "🔒 Zamknięta"}</span>
            </div>
            ${this._actionBarHtml("washer", wCfg, wRun, wMob)}
            ${this._programDrawerHtml("washer", wCfg, wMob)}
          </div>

          <!-- 3. PIEKARNIK PAROWY COMBI -->
          <div class="app-card ${oRun || oLight ? "is-running" : "is-idle"}" style="--ac-color:#f97316;--ac-dim:#c2410c;--ac-border:rgba(249,115,22,0.80);--ac-glow:rgba(249,115,22,0.30);--ac-glow-hi:rgba(249,115,22,0.52);--ac-halo:rgba(249,115,22,0.26);--ac-stage:rgba(234,88,12,0.34);--ac-badge-bg:rgba(234,88,12,0.32);--ac-box-bg:rgba(234,88,12,0.16);">
            ${this._ribbonHtml(oRun, oPct)}

            <div class="c-head">
              <div>
                <div class="c-name" data-more-info="${this._esc(oCfg.state)}">Piekarnik Parowy Combi</div>
                <div class="c-sub">${oRun ? this._esc(oProg) : `${this._esc(auroraMieleStatePL(oRaw))}${oRemote ? " · Remote OK" : ""}`}</div>
              </div>
              <div class="row-flex" style="gap:5px;flex-wrap:nowrap;">
                ${oRun ? `<span class="live-pill"><span class="live-dot"></span>${oTemp !== null ? `${Math.round(oTemp)}°C` : "PRACUJE"}</span>` : `<span class="idle-pill">STANDBY</span>`}
                <button class="pill sm ${oRun ? "on" : ""}" data-toggle="${this._esc(oCfg.power)}" title="Zasilanie">⏻</button>
              </div>
            </div>

            <div class="c-body">
              <div class="hw-stage" data-more-info="${this._esc(oCfg.state)}">
                <svg width="94" height="100" viewBox="0 0 94 100">
                  <defs>
                    <radialGradient id="ovenFire" cx="50%" cy="55%" r="55%">
                      <stop offset="0%" stop-color="#fde047" stop-opacity="0.72"/>
                      <stop offset="55%" stop-color="#f97316" stop-opacity="0.48"/>
                      <stop offset="100%" stop-color="#7c2d12" stop-opacity="0.2"/>
                    </radialGradient>
                  </defs>
                  <rect x="8" y="4" width="78" height="92" rx="10" fill="#090d16" stroke="${oRun ? "#fb923c" : "#475569"}" stroke-width="2"/>
                  <rect x="13" y="9" width="68" height="13" rx="3" fill="#020617"/>
                  <rect x="33" y="14" width="28" height="3" rx="1.5" fill="${oRun ? "#fb923c" : "#475569"}"/>
                  <rect x="20" y="26" width="54" height="4" rx="2" fill="#cbd5e1"/>
                  <rect x="15" y="34" width="64" height="53" rx="6" fill="${oRun || oLight ? "url(#ovenFire)" : "#050811"}" stroke="${oRun ? "#fdba74" : "#1e293b"}" stroke-width="1.5"/>
                  <g transform="translate(47, 56)">
                    <g class="${oRun ? "spin-oven-fan" : ""}">
                      <circle r="11" fill="none" stroke="${oRun ? "#fed7aa" : "#1e293b"}" stroke-width="1.4" stroke-dasharray="5 3"/>
                      <line x1="-8" y1="0" x2="8" y2="0" stroke="${oRun ? "#fef08a" : "#334155"}" stroke-width="2" stroke-linecap="round"/>
                      <line x1="0" y1="-8" x2="0" y2="8" stroke="${oRun ? "#fef08a" : "#334155"}" stroke-width="2" stroke-linecap="round"/>
                    </g>
                  </g>
                  <line x1="20" y1="62" x2="74" y2="62" stroke="${oRun ? "#ffedd5" : "#334155"}" stroke-width="2"/>
                  <line x1="20" y1="75" x2="74" y2="75" stroke="${oRun ? "#ffedd5" : "#334155"}" stroke-width="2"/>
                  ${oRun ? `
                    <path d="M30 72 Q27 65 30 58" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" class="rise-1"/>
                    <path d="M62 72 Q65 65 62 58" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" class="rise-2"/>
                  ` : ""}
                </svg>
              </div>

              <div class="c-info">
                ${oRun ? `
                  <div class="status-box live" data-more-info="${this._esc(oCfg.temp)}">
                    <div class="sb-lbl">Nagrzewanie${oTarget !== null ? ` · Zadana ${Math.round(oTarget)}°C` : ""}</div>
                    <div class="sb-big">${oTemp !== null ? `${Math.round(oTemp)}°C` : "—"}${oRem !== "—" ? ` · ${this._esc(oRem)}` : ""}</div>
                    ${oFin !== "—" ? `<div class="sb-sub">Koniec: <strong>${this._esc(oFin)}</strong></div>` : ""}
                  </div>
                ` : `
                  <div class="status-box" data-more-info="${this._esc(oCfg.temp)}">
                    <div>Komora ${oTemp !== null ? `(${Math.round(oTemp)}°C)` : "zimna"}</div>
                    <div style="color:${oRemote ? "#6ee7b7" : "#94a3b8"};font-weight:600;margin-top:2px;">${oRemote ? "● Zdalne sterowanie OK" : "○ Zdalne sterowanie wył."}</div>
                  </div>
                `}
                <div class="row-flex" style="justify-content:space-between;">
                  <button class="pill sm ${oLight ? "amber" : ""}" style="flex:1;justify-content:center;" data-toggle="${this._esc(oCfg.light)}">💡 Światło</button>
                  <span style="font-size:12px;color:#6ee7b7;font-family:monospace;font-weight:700;cursor:pointer;padding:0 6px;" data-more-info="${this._esc(oCfg.descaling)}">Odkam.: ${oDesc !== null ? Math.round(oDesc) : "—"}</span>
                </div>
              </div>
            </div>
            ${this._actionBarHtml("oven", oCfg, oRun, oRemote)}
            ${this._programDrawerHtml("oven", oCfg, oRemote)}
          </div>

          <!-- 4. STREFA GOTOWANIA: PŁYTA 6-POLOWA + OKAP -->
          <div class="app-card span2 ${cookingActive ? "is-running" : "is-idle"}" style="--ac-color:#f43f5e;--ac-dim:#be123c;--ac-border:rgba(244,63,94,0.75);--ac-glow:rgba(244,63,94,0.28);--ac-glow-hi:rgba(244,63,94,0.48);--ac-halo:rgba(244,63,94,0.22);--ac-badge-bg:rgba(225,29,72,0.32);">
            ${this._ribbonHtml(cookingActive, null)}

            <div class="c-head">
              <div>
                <div class="c-name" data-more-info="${this._esc(kCfg.hob_state)}">Strefa Gotowania · Płyta 6-polowa &amp; Okap</div>
                <div class="c-sub">${cookingActive ? `Aktywne pola: ${activePlates} · Okap: ${hoodFanOn ? `Bieg ${hoodStep === 4 ? "Boost" : hoodStep}` : this._esc(auroraMieleStatePL(strState(h, kCfg.hood_state, "—")))}` : `Płyta: ${this._esc(auroraMieleStatePL(strState(h, kCfg.hob_state, "—")))} · Okap: ${this._esc(auroraMieleStatePL(strState(h, kCfg.hood_state, "—")))}`}</div>
              </div>
              <div class="row-flex">
                ${cookingActive ? `<span class="live-pill"><span class="live-dot"></span>GOTOWANIE</span>` : `<span class="idle-pill">STANDBY</span>`}
                <div class="hood-steps" title="Bieg wyciągu okapu">
                  <button class="hood-step ${hoodStep === 0 ? "on" : ""}" data-hood-pct="0" data-hood-entity="${this._esc(kCfg.hood_fan)}">WYŁ</button>
                  <button class="hood-step ${hoodStep === 1 ? "on" : ""}" data-hood-pct="25" data-hood-entity="${this._esc(kCfg.hood_fan)}">1</button>
                  <button class="hood-step ${hoodStep === 2 ? "on" : ""}" data-hood-pct="50" data-hood-entity="${this._esc(kCfg.hood_fan)}">2</button>
                  <button class="hood-step ${hoodStep === 3 ? "on" : ""}" data-hood-pct="75" data-hood-entity="${this._esc(kCfg.hood_fan)}">3</button>
                  <button class="hood-step boost ${hoodStep === 4 ? "on" : ""}" data-hood-pct="100" data-hood-entity="${this._esc(kCfg.hood_fan)}">B</button>
                </div>
                <button class="pill sm ${hoodLightOn ? "amber" : ""}" data-toggle="${this._esc(kCfg.hood_light)}">💡 Robocze</button>
                <button class="pill sm ${hoodAmbOn ? "on" : ""}" data-toggle="${this._esc(kCfg.hood_ambient)}">✨ Ambient</button>
              </div>
            </div>

            <div class="hob-glass">
              ${plates
                .map((p, idx) => {
                  const hot = p.step !== 0;
                  return `
                    <div class="hob-zone ${hot ? "hot" : ""}" data-more-info="${this._esc(p.entity)}">
                      <svg width="56" height="56" viewBox="0 0 56 56">
                        ${hot ? `<circle cx="28" cy="28" r="24" fill="#f43f5e" opacity="0.22" class="coil-hot"/>` : ""}
                        <circle cx="28" cy="28" r="20" fill="none" stroke="${hot ? "#fb7185" : "#334155"}" stroke-width="2" stroke-dasharray="${hot ? "none" : "4 4"}"/>
                        <circle cx="28" cy="28" r="13" fill="none" stroke="${hot ? "#fda4af" : "#1e293b"}" stroke-width="1.6"/>
                        <text x="28" y="33" text-anchor="middle" fill="${hot ? "#ffffff" : "#64748b"}" font-size="15" font-weight="800" font-family="monospace">${this._esc(p.step)}</text>
                      </svg>
                      <span class="hob-lbl">Pole ${idx + 1}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>

          <!-- 5. CHŁODZIARKA BIOFRESH HYDROBREEZE -->
          <div class="app-card ${fSuper ? "is-running" : "is-idle"}" style="--ac-color:#22d3ee;--ac-dim:#0891b2;--ac-border:rgba(34,211,238,0.75);--ac-glow:rgba(34,211,238,0.28);--ac-glow-hi:rgba(34,211,238,0.46);--ac-halo:rgba(34,211,238,0.22);--ac-stage:rgba(6,182,212,0.28);--ac-badge-bg:rgba(8,145,178,0.32);">
            ${this._ribbonHtml(fSuper, null)}

            <div class="c-head">
              <div>
                <div class="c-name" data-more-info="${this._esc(fCfg.temp)}">Chłodziarka BioFresh</div>
                <div class="c-sub">HydroBreeze: <strong style="color:#67e8f9;text-transform:uppercase;">${this._esc(fHydroVal)}</strong></div>
              </div>
              ${fSuper ? `<span class="live-pill"><span class="live-dot"></span>SUPERCOOL</span>` : `<span class="fridge-big">${fTemp !== null ? `${fTemp}°C` : "—"}</span>`}
            </div>

            <div class="c-body">
              <div class="hw-stage" data-more-info="${this._esc(fCfg.temp)}">
                <svg width="94" height="100" viewBox="0 0 94 100">
                  <defs>
                    <linearGradient id="frBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0b1120"/></linearGradient>
                  </defs>
                  <rect x="20" y="4" width="54" height="92" rx="9" fill="url(#frBody)" stroke="${fSuper ? "#22d3ee" : "#475569"}" stroke-width="2"/>
                  <line x1="22" y1="62" x2="72" y2="62" stroke="#1e293b" stroke-width="2"/>
                  <rect x="65" y="24" width="3" height="22" rx="1.5" fill="#94a3b8"/>
                  <rect x="65" y="70" width="3" height="14" rx="1.5" fill="#94a3b8"/>
                  <rect x="33" y="14" width="28" height="16" rx="4" fill="#020617" stroke="${fSuper ? "#22d3ee" : "#334155"}"/>
                  <text x="47" y="26" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="800" font-family="monospace">${fTemp !== null ? `${fTemp}°C` : "—"}</text>
                  <rect x="26" y="68" width="34" height="20" rx="4" fill="#22d3ee" opacity="${fMistOn ? 0.28 : 0.10}"/>
                  ${fMistOn ? `
                    <circle cx="34" cy="80" r="2.2" fill="#a5f3fc" class="rise-1"/>
                    <circle cx="44" cy="82" r="2.6" fill="#67e8f9" class="rise-2"/>
                    <circle cx="54" cy="79" r="2.0" fill="#cffafe" class="rise-3"/>
                  ` : ""}
                </svg>
              </div>

              <div class="c-info">
                <div class="set-row">
                  <span style="font-size:12px;color:#cbd5e1;font-weight:600;">Zadana</span>
                  <div class="row-flex" style="gap:5px;">
                    <button class="pill sm" data-num-step="-1" data-num-entity="${this._esc(fCfg.setpoint)}" data-num-val="${fSet}" data-num-min="${fMin}" data-num-max="${fMax}">−</button>
                    <span style="font-family:monospace;font-weight:700;color:#67e8f9;min-width:32px;text-align:center;">${fSet}°C</span>
                    <button class="pill sm" data-num-step="1" data-num-entity="${this._esc(fCfg.setpoint)}" data-num-val="${fSet}" data-num-min="${fMin}" data-num-max="${fMax}">+</button>
                  </div>
                </div>
                ${fHydroOpts.length ? `
                  <div class="set-row">
                    <span style="font-size:12px;color:#cbd5e1;font-weight:600;">HydroBreeze</span>
                    <select class="sel-box" data-sel="${this._esc(fCfg.hydrobreeze)}">
                      ${fHydroOpts.map((o) => `<option value="${this._esc(o)}" ${o === fHydroVal ? "selected" : ""}>${this._esc(o)}</option>`).join("")}
                    </select>
                  </div>
                ` : ""}
                <div class="row-flex">
                  <button class="pill sm ${fSuper ? "on" : ""}" style="flex:1;justify-content:center;" data-toggle="${this._esc(fCfg.supercool)}">❄️ Super</button>
                  <button class="pill sm ${fParty ? "amber" : ""}" style="flex:1;justify-content:center;" data-toggle="${this._esc(fCfg.party)}">🎉 Party</button>
                  <button class="pill sm ${fNight ? "on" : ""}" style="flex:1;justify-content:center;" data-toggle="${this._esc(fCfg.night)}">🌙 Night</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", () => openMoreInfo(this, el.getAttribute("data-more-info")));
    });
    root.querySelectorAll("[data-toggle]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._hass?.callService("homeassistant", "toggle", { entity_id: el.getAttribute("data-toggle") });
      });
    });
    root.querySelectorAll("[data-num-step]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-num-entity");
        const cur = Number(el.getAttribute("data-num-val"));
        const step = Number(el.getAttribute("data-num-step"));
        const min = Number(el.getAttribute("data-num-min"));
        const max = Number(el.getAttribute("data-num-max"));
        const next = Math.max(min, Math.min(max, cur + step));
        this._hass?.callService("number", "set_value", { entity_id: eid, value: next });
      });
    });
    root.querySelectorAll("[data-sel]").forEach((el) => {
      el.addEventListener("change", () => {
        this._hass?.callService("select", "select_option", {
          entity_id: el.getAttribute("data-sel"),
          option: el.value,
        });
      });
    });
    root.querySelectorAll("[data-press]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const eid = el.getAttribute("data-press");
        const appKey = el.getAttribute("data-app");
        if (!eid || !this._hass?.states?.[eid] || this._hass.states[eid].state === "unavailable") {
          if (appKey) {
            this._ui.drawer = appKey;
            this._ui.toast[appKey] = { ok: false, msg: "Przycisk niedostępny — sprawdź zasilanie ⏻ i MobileStart na urządzeniu." };
            this._render();
          }
          return;
        }
        this._hass.callService("button", "press", { entity_id: eid });
      });
    });
    root.querySelectorAll("[data-drawer]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const appKey = el.getAttribute("data-drawer");
        this._ui.drawer = this._ui.drawer === appKey ? null : appKey;
        this._render();
      });
    });
    root.querySelectorAll("[data-fetch-progs]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._fetchPrograms(el.getAttribute("data-fetch-progs"));
      });
    });
    root.querySelectorAll("[data-prog-sel]").forEach((el) => {
      el.addEventListener("change", () => {
        const appKey = el.getAttribute("data-prog-sel");
        this._ui.selectedProg[appKey] = Number(el.value);
        this._render();
      });
    });
    root.querySelectorAll("[data-prog-id]").forEach((el) => {
      el.addEventListener("change", () => {
        const appKey = el.getAttribute("data-prog-id");
        this._ui.selectedProg[appKey] = Math.max(1, Number(el.value) || 1);
      });
    });
    root.querySelectorAll("[data-oven-temp]").forEach((el) => {
      el.addEventListener("input", () => {
        this._ui.ovenTemp = Number(el.value);
        const valEl = el.previousElementSibling?.querySelector(".d-val");
        if (valEl) valEl.textContent = `${this._ui.ovenTemp}°C`;
      });
      el.addEventListener("change", () => this._render());
    });
    root.querySelectorAll("[data-set-temp]").forEach((el) => {
      el.addEventListener("click", () => {
        this._ui.ovenTemp = Number(el.getAttribute("data-set-temp"));
        this._render();
      });
    });
    root.querySelectorAll("[data-set-mins]").forEach((el) => {
      el.addEventListener("click", () => {
        this._ui.ovenMins = Number(el.getAttribute("data-set-mins"));
        this._render();
      });
    });
    root.querySelectorAll("[data-oven-mins]").forEach((el) => {
      el.addEventListener("change", () => {
        this._ui.ovenMins = Math.max(1, Math.min(720, Number(el.value) || 30));
        this._render();
      });
    });
    root.querySelectorAll("[data-launch]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._launchProgram(el.getAttribute("data-launch"));
      });
    });
    root.querySelectorAll("[data-hood-pct]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const eid = el.getAttribute("data-hood-entity");
        const pct = Number(el.getAttribute("data-hood-pct"));
        if (!eid) return;
        if (pct <= 0) {
          this._hass?.callService("fan", "turn_off", { entity_id: eid });
        } else {
          this._hass?.callService("fan", "set_percentage", { entity_id: eid, percentage: pct });
        }
      });
    });
  }
}

class AuroraMieleHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || "Miele Kitchen & Laundry Hub"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja mocy PV (doradca startu)
          <input id="pv_power_entity" type="text" value="${this._config.pv_power_entity || "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja SOC baterii TP30
          <input id="battery_soc_entity" type="text" value="${this._config.battery_soc_entity || "sensor.system_solax_developer_battery_soc_device_tp30ah806ad132"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
      </div>
    `;
    ["title", "pv_power_entity", "battery_soc_entity"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 10. CARD 9: custom:aurora-dreame-hub-card (v1.12.0)
 * Spatial Obsidian + 2.5D Dreame S10 Robot Vacuum Hub
 * 3 built-in tabs: Sterowanie (2.5D robot + dock, live KPI, mode/suction/water/
 * wetness/route/map controls) | Serwis i Części (5 consumable health bars +
 * safe 2-click reset + map backup/fast mapping) | Pokoje i AI (4 rooms + AI/DND).
 * ============================================================================ */
class AuroraDreameHubCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("aurora-dreame-hub-card-editor");
  }
  static getStubConfig() {
    return {
      title: "Dreame S10 · Centrum Sprzątania",
      entity: "vacuum.s10",
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._lastSig = "";
    this._tab = "control";
    this._confirmReset = null;
  }

  setConfig(config) {
    const cfg = config || {};
    const p = cfg.prefix || "s10";
    this._config = {
      title: cfg.title || "Dreame S10 · Centrum Sprzątania",
      entity: cfg.entity || `vacuum.${p}`,
      status: cfg.status || `sensor.${p}_status`,
      battery: cfg.battery || `sensor.${p}_battery_level`,
      current_room: cfg.current_room || `sensor.${p}_current_room`,
      progress: cfg.progress || `sensor.${p}_cleaning_progress`,
      cleaned_area: cfg.cleaned_area || `sensor.${p}_cleaned_area`,
      cleaning_time: cfg.cleaning_time || `sensor.${p}_cleaning_time`,
      base_status: cfg.base_status || `sensor.${p}_self_wash_base_status`,
      problem: cfg.problem || `binary_sensor.${p}_problem`,
      maintenance: cfg.maintenance || `binary_sensor.${p}_maintenance`,
      error: cfg.error || `sensor.${p}_error`,
      total_area: cfg.total_area || `sensor.${p}_total_cleaned_area`,
      total_time: cfg.total_time || `sensor.${p}_total_cleaning_time`,
      cleaning_count: cfg.cleaning_count || `sensor.${p}_cleaning_count`,
      mop_pad: cfg.mop_pad || `sensor.${p}_mop_pad`,
      selected_map: cfg.selected_map || `select.${p}_selected_map`,
      map_rotation: cfg.map_rotation || `select.${p}_map_rotation`,
      cleaning_mode: cfg.cleaning_mode || `select.${p}_cleaning_mode`,
      suction_level: cfg.suction_level || `select.${p}_suction_level`,
      water_volume: cfg.water_volume || `select.${p}_water_volume`,
      wetness_level: cfg.wetness_level || `number.${p}_wetness_level`,
      cleaning_route: cfg.cleaning_route || `select.${p}_cleaning_route`,
      auto_empty_mode: cfg.auto_empty_mode || `select.${p}_auto_empty_mode`,
      consumables: cfg.consumables || [
        { label: "Szczotka główna", sensor: `sensor.${p}_main_brush_left`, reset: `button.${p}_reset_main_brush`, icon: "🧹" },
        { label: "Szczotka boczna", sensor: `sensor.${p}_side_brush_left`, reset: `button.${p}_reset_side_brush`, icon: "🌀" },
        { label: "Filtr HEPA", sensor: `sensor.${p}_filter_left`, reset: `button.${p}_reset_filter`, icon: "🌬️" },
        { label: "Nakładki mopa", sensor: `sensor.${p}_mop_pad_left`, reset: `button.${p}_reset_mop_pad`, icon: "💧" },
        { label: "Czystość czujników", sensor: `sensor.${p}_sensor_dirty_left`, reset: `button.${p}_reset_sensor`, icon: "👁️" },
      ],
      actions: {
        clear_warning: `button.${p}_clear_warning`,
        backup_map: `button.${p}_backup_saved_map`,
        fast_mapping: `button.${p}_start_fast_mapping`,
        ...(cfg.actions || {}),
      },
      rooms: cfg.rooms || [1, 2, 3, 4].map((n) => ({
        title: `Pokój ${n}`,
        name: `select.${p}_room_${n}_name`,
        mode: `select.${p}_room_${n}_cleaning_mode`,
        suction: `select.${p}_room_${n}_suction_level`,
        water: `select.${p}_room_${n}_water_volume`,
        times: `select.${p}_room_${n}_cleaning_times`,
      })),
      switches: cfg.switches || [
        { label: "Wzmocnienie dywanów", entity: `switch.${p}_carpet_boost`, icon: "🧶" },
        { label: "Omijanie dywanów", entity: `switch.${p}_carpet_avoidance`, icon: "🚫" },
        { label: "Omijanie przeszkód AI", entity: `switch.${p}_obstacle_avoidance`, icon: "🤖" },
        { label: "Dokładne narożniki", entity: `switch.${p}_wider_corner_coverage`, icon: "📐" },
        { label: "Mapy wielopiętrowe", entity: `switch.${p}_multi_floor_map`, icon: "🏢" },
        { label: "Blokada rodzicielska", entity: `switch.${p}_child_lock`, icon: "🔒" },
        { label: "Nie przeszkadzać (DND)", entity: `switch.${p}_dnd`, icon: "🌙" },
        { label: "Ładowanie poza szczytem", entity: `switch.${p}_off_peak_charging`, icon: "⚡" },
      ],
      volume: cfg.volume || `number.${p}_volume`,
      dnd_start: cfg.dnd_start || `time.${p}_dnd_start`,
      dnd_end: cfg.dnd_end || `time.${p}_dnd_end`,
      off_peak_start: cfg.off_peak_start || `time.${p}_off_peak_charging_start`,
      off_peak_end: cfg.off_peak_end || `time.${p}_off_peak_charging_end`,
    };
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._computeSig();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  getCardSize() {
    return 10;
  }

  _allTracked() {
    const c = this._config || {};
    const list = [
      c.entity, c.status, c.battery, c.current_room, c.progress, c.cleaned_area, c.cleaning_time,
      c.base_status, c.problem, c.maintenance, c.error, c.total_area, c.total_time, c.cleaning_count,
      c.mop_pad, c.selected_map, c.map_rotation, c.cleaning_mode, c.suction_level, c.water_volume,
      c.wetness_level, c.cleaning_route, c.auto_empty_mode, c.volume, c.dnd_start, c.dnd_end,
      c.off_peak_start, c.off_peak_end,
    ];
    (c.consumables || []).forEach((x) => list.push(x.sensor));
    (c.rooms || []).forEach((r) => list.push(r.name, r.mode, r.suction, r.water, r.times));
    (c.switches || []).forEach((s) => list.push(s.entity));
    return list.filter(Boolean);
  }

  _computeSig() {
    if (!this._hass || !this._config) return "";
    return this._allTracked()
      .map((eid) => `${eid}:${this._hass.states[eid]?.state ?? ""}`)
      .join("|");
  }

  _esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _selHtml(label, eid) {
    const st = this._hass?.states?.[eid];
    if (!st) return "";
    const cur = st.state || "";
    const opts = Array.isArray(st.attributes?.options) ? st.attributes.options : [];
    return `
      <div class="ctrl-box">
        <span class="ctrl-lbl">${this._esc(label)}</span>
        <select class="d-sel" data-sel="${this._esc(eid)}">
          ${opts.length
            ? opts.map((o) => `<option value="${this._esc(o)}" ${o === cur ? "selected" : ""}>${this._esc(o)}</option>`).join("")
            : `<option value="${this._esc(cur)}" selected>${this._esc(cur || "—")}</option>`}
        </select>
      </div>
    `;
  }

  _timeHtml(label, eid) {
    const st = this._hass?.states?.[eid];
    if (!st) return "";
    const raw = String(st.state || "22:00:00");
    const val = raw.length >= 5 ? raw.slice(0, 5) : "22:00";
    return `
      <div class="ctrl-box">
        <span class="ctrl-lbl">${this._esc(label)}</span>
        <input class="d-time" type="time" value="${this._esc(val)}" data-time="${this._esc(eid)}" />
      </div>
    `;
  }

  _render() {
    if (!this._config) return;
    const h = this._hass;
    const c = this._config;

    const vacState = String(h?.states?.[c.entity]?.state || "docked").toLowerCase();
    const statusTxt = strState(h, c.status, vacState);
    const bat = numState(h, c.battery, null);
    const room = strState(h, c.current_room, "—");
    const prog = numState(h, c.progress, 0);
    const area = numState(h, c.cleaned_area, 0);
    const mins = numState(h, c.cleaning_time, 0);
    const baseSt = strState(h, c.base_status, "—");
    const hasProb = boolState(h, c.problem);
    const hasMaint = boolState(h, c.maintenance);
    const errTxt = strState(h, c.error, "OK");
    const totArea = numState(h, c.total_area, 0);
    const totTime = strState(h, c.total_time, "—");
    const cnt = strState(h, c.cleaning_count, "—");
    const mopInfo = strState(h, c.mop_pad, "—");

    const isCleaning = ["cleaning", "returning"].includes(vacState) || /clean|mop|sweep|sprz/i.test(statusTxt);
    const isBaseBusy = /wash|dry|empty|myj|susz|opr/i.test(baseSt);
    const isRunning = isCleaning || isBaseBusy;
    const batColor = bat === null ? "#38bdf8" : bat <= 20 ? "#f43f5e" : bat <= 50 ? "#fbbf24" : "#34d399";

    const wetSt = h?.states?.[c.wetness_level];
    const wetVal = numState(h, c.wetness_level, 16);
    const wetMin = Number(wetSt?.attributes?.min ?? 1);
    const wetMax = Number(wetSt?.attributes?.max ?? 32);

    const volSt = h?.states?.[c.volume];
    const volVal = numState(h, c.volume, 50);
    const volMin = Number(volSt?.attributes?.min ?? 0);
    const volMax = Number(volSt?.attributes?.max ?? 100);

    const lowConsumables = (c.consumables || []).filter((x) => {
      const v = numState(h, x.sensor, null);
      return v !== null && v <= 15;
    }).length;

    const acColor = hasProb ? "#f43f5e" : isCleaning ? "#38bdf8" : isBaseBusy ? "#22d3ee" : "#818cf8";

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f1f5f9; }
        * { box-sizing: border-box; }
        .wrap {
          position: relative; overflow: hidden;
          background:
            radial-gradient(ellipse 85% 45% at 10% -5%, rgba(56, 189, 248, 0.16), transparent 60%),
            radial-gradient(ellipse 75% 45% at 90% 0%, rgba(129, 140, 248, 0.15), transparent 55%),
            linear-gradient(180deg, #060a15 0%, #040710 100%);
          border: 1.5px solid ${isRunning ? "rgba(56, 189, 248, 0.72)" : "rgba(148, 163, 184, 0.18)"};
          border-radius: 22px; padding: 18px;
          box-shadow: 0 22px 55px rgba(0,0,0,0.55)${isRunning ? ", 0 0 36px rgba(56, 189, 248, 0.25)" : ""}, inset 0 1px 0 rgba(255,255,255,0.06);
          display: flex; flex-direction: column; gap: 15px;
        }
        .prog-ribbon { position: absolute; top: 0; left: 0; right: 0; height: 4px; background: rgba(15, 23, 42, 0.85); }
        .prog-ribbon-fill { height: 100%; background: linear-gradient(90deg, #0284c7, #38bdf8, #ffffff); box-shadow: 0 0 14px #38bdf8; transition: width 0.4s ease; }

        .hero { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
        .hw-stage {
          width: 112px; height: 116px; border-radius: 18px; flex-shrink: 0; cursor: pointer;
          display: flex; align-items: center; justify-content: center; position: relative;
          background: radial-gradient(circle at 50% 50%, ${isRunning ? "rgba(56, 189, 248, 0.28)" : "rgba(30, 41, 59, 0.55)"}, rgba(4, 7, 16, 0.94));
          border: 1px solid ${isRunning ? "rgba(56, 189, 248, 0.7)" : "rgba(148, 163, 184, 0.18)"};
          box-shadow: ${isRunning ? "0 0 26px rgba(56, 189, 248, 0.32)" : "none"};
        }
        .hero-main { flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 8px; }
        .hero-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
        .title { font-size: 19px; font-weight: 800; color: #f8fafc; cursor: pointer; }
        .sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }

        .live-pill {
          display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px;
          font-size: 11px; font-weight: 800; letter-spacing: 0.04em;
          background: rgba(14, 165, 233, 0.28); border: 1px solid ${acColor}; color: #fff;
          box-shadow: 0 0 14px rgba(56, 189, 248, 0.35);
        }
        .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: dotPulse 1.2s ease-in-out infinite; }
        @keyframes dotPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.45); opacity: 0.5; } }
        .idle-pill {
          display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 999px;
          font-size: 11px; font-weight: 700; background: rgba(30, 41, 59, 0.78); border: 1px solid rgba(148, 163, 184, 0.22); color: #94a3b8;
        }

        .row-flex { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
        .pill {
          font-size: 12px; font-weight: 700; padding: 7px 12px; border-radius: 11px;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(24, 34, 58, 0.84); color: #cbd5e1;
          cursor: pointer; transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 5px;
        }
        .pill:hover { border-color: rgba(56, 189, 248, 0.65); color: #fff; }
        .pill.on { background: rgba(56, 189, 248, 0.24); border-color: #38bdf8; color: #e0f2fe; }
        .pill.ok { background: rgba(16, 185, 129, 0.18); border-color: rgba(52, 211, 153, 0.55); color: #6ee7b7; }
        .pill.amber { background: rgba(251, 191, 36, 0.20); border-color: #fbbf24; color: #fde68a; }
        .pill.danger { background: rgba(244, 63, 94, 0.18); border-color: rgba(244, 63, 94, 0.6); color: #fda4af; }
        .pill.sm { padding: 5px 9px; font-size: 11px; }

        .tabs { display: flex; gap: 6px; padding: 4px; border-radius: 14px; background: rgba(10, 16, 30, 0.88); border: 1px solid rgba(148, 163, 184, 0.15); }
        .tab {
          flex: 1; text-align: center; padding: 8px 10px; border-radius: 10px; border: none;
          background: transparent; color: #94a3b8; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s ease;
        }
        .tab.on { background: rgba(56, 189, 248, 0.22); color: #f8fafc; box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.55); }

        .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 10px; }
        .kpi {
          padding: 11px 12px; border-radius: 14px; background: rgba(11, 18, 35, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.14); cursor: pointer;
        }
        .kpi-lbl { font-size: 11px; color: #94a3b8; font-weight: 600; }
        .kpi-val { font-size: 16px; font-weight: 800; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #f8fafc; margin-top: 3px; }
        .kpi-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }

        .ctrl-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 10px; }
        .ctrl-box {
          display: flex; flex-direction: column; gap: 5px; padding: 10px 11px; border-radius: 13px;
          background: rgba(11, 18, 35, 0.82); border: 1px solid rgba(148, 163, 184, 0.14);
        }
        .ctrl-lbl { font-size: 11px; font-weight: 600; color: #94a3b8; }
        .d-sel, .d-time {
          width: 100%; background: rgba(15, 23, 42, 0.96); border: 1px solid rgba(148, 163, 184, 0.25);
          color: #f8fafc; border-radius: 9px; padding: 6px 8px; font-size: 12px; font-weight: 600;
        }
        .d-range { width: 100%; accent-color: #38bdf8; cursor: pointer; }

        .srv-list { display: flex; flex-direction: column; gap: 10px; }
        .srv-row {
          display: flex; align-items: center; gap: 12px; padding: 11px 13px; border-radius: 14px;
          background: rgba(11, 18, 35, 0.86); border: 1px solid rgba(148, 163, 184, 0.14);
        }
        .srv-mid { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; cursor: pointer; }
        .m-head { display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; }
        .m-track { height: 8px; border-radius: 999px; background: rgba(30, 41, 59, 0.95); overflow: hidden; }
        .m-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; }

        .room-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
        .room-card {
          padding: 13px; border-radius: 16px; background: rgba(11, 18, 35, 0.86);
          border: 1px solid rgba(148, 163, 184, 0.15); display: flex; flex-direction: column; gap: 8px;
        }
        .room-head { font-size: 13px; font-weight: 800; color: #7dd3fc; }
        .sw-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 8px; }

        @keyframes spinLidar { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin-lidar { animation: spinLidar 1.6s linear infinite; transform-origin: 0px 0px; }
        .spin-mop { animation: spinLidar 1.0s linear infinite; transform-origin: 0px 0px; }
      </style>

      <div class="wrap">
        ${isRunning ? `<div class="prog-ribbon"><div class="prog-ribbon-fill" style="width:${Math.max(6, Math.min(100, prog || 100))}%;"></div></div>` : ""}

        <div class="hero">
          <div class="hw-stage" data-more-info="${this._esc(c.entity)}">
            <svg width="96" height="100" viewBox="0 0 96 100">
              <defs>
                <radialGradient id="drBody" cx="45%" cy="38%" r="60%">
                  <stop offset="0%" stop-color="#334155"/>
                  <stop offset="70%" stop-color="#0f172a"/>
                  <stop offset="100%" stop-color="#020617"/>
                </radialGradient>
              </defs>
              <!-- Self-Wash Dock Silhouette behind Robot -->
              <rect x="20" y="4" width="56" height="24" rx="6" fill="#0b1120" stroke="${isBaseBusy ? "#22d3ee" : "#334155"}" stroke-width="1.6"/>
              <rect x="33" y="9" width="30" height="4" rx="2" fill="${isBaseBusy ? "#22d3ee" : "#475569"}"/>
              <!-- Dreame S10 Circular Body -->
              <circle cx="48" cy="58" r="34" fill="url(#drBody)" stroke="${isRunning ? "#38bdf8" : "#475569"}" stroke-width="2.4"/>
              <circle cx="48" cy="58" r="29" fill="none" stroke="${isRunning ? "rgba(56,189,248,0.45)" : "rgba(148,163,184,0.16)"}" stroke-width="1.2"/>
              <!-- Dual Rotating Mop Pads (Zero Wobble) -->
              <g transform="translate(36, 73)">
                <g class="${isCleaning ? "spin-mop" : ""}">
                  <circle r="9" fill="#0e7490" fill-opacity="${isCleaning ? 0.5 : 0.2}" stroke="${isCleaning ? "#38bdf8" : "#334155"}" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <line x1="-6" y1="0" x2="6" y2="0" stroke="${isCleaning ? "#bae6fd" : "#475569"}" stroke-width="1.4"/>
                </g>
              </g>
              <g transform="translate(60, 73)">
                <g class="${isCleaning ? "spin-mop" : ""}">
                  <circle r="9" fill="#0e7490" fill-opacity="${isCleaning ? 0.5 : 0.2}" stroke="${isCleaning ? "#38bdf8" : "#334155"}" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <line x1="-6" y1="0" x2="6" y2="0" stroke="${isCleaning ? "#bae6fd" : "#475569"}" stroke-width="1.4"/>
                </g>
              </g>
              <!-- LiDAR Turret (Zero Wobble) -->
              <circle cx="48" cy="50" r="11" fill="#020617" stroke="${isRunning ? "#7dd3fc" : "#64748b"}" stroke-width="2"/>
              <g transform="translate(48, 50)">
                <g class="${isRunning ? "spin-lidar" : ""}">
                  <circle r="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/>
                  <line x1="0" y1="0" x2="9" y2="0" stroke="${isRunning ? "#38bdf8" : "#475569"}" stroke-width="2" stroke-linecap="round"/>
                </g>
              </g>
              <!-- Front Bumper AI Sensor -->
              <rect x="42" y="25" width="12" height="3" rx="1.5" fill="${isRunning ? "#34d399" : "#475569"}"/>
            </svg>
          </div>

          <div class="hero-main">
            <div class="hero-top">
              <div>
                <div class="title" data-more-info="${this._esc(c.entity)}">${this._esc(c.title)}</div>
                <div class="sub">Status: <strong style="color:#e2e8f0;">${this._esc(statusTxt)}</strong> · Stacja: ${this._esc(baseSt)}</div>
              </div>
              <div class="row-flex">
                ${hasProb
                  ? `<span class="pill sm danger">⚠️ Błąd: ${this._esc(errTxt)}</span>`
                  : hasMaint || lowConsumables > 0
                  ? `<span class="pill sm amber">🔧 Serwis (${lowConsumables || "!"})</span>`
                  : `<span class="pill sm ok">✓ OK</span>`}
                ${isRunning
                  ? `<span class="live-pill"><span class="live-dot"></span>${isCleaning ? `SPRZĄTA · ${Math.round(prog)}%` : "STACJA AKTYWNA"}</span>`
                  : `<span class="idle-pill">W BAZIE · ${bat !== null ? `${Math.round(bat)}%` : "—"}</span>`}
              </div>
            </div>

            <!-- Action Bar -->
            <div class="row-flex">
              <button class="pill ok" data-vac="start">▶ Start</button>
              <button class="pill amber" data-vac="pause">⏸ Pauza</button>
              <button class="pill danger" data-vac="stop">⏹ Stop</button>
              <button class="pill on" data-vac="return_to_base">🏠 Do bazy</button>
              <button class="pill" data-vac="locate">📍 Znajdź</button>
            </div>
          </div>
        </div>

        <!-- Tabs -->
        <div class="tabs">
          <button class="tab ${this._tab === "control" ? "on" : ""}" data-tab="control">🤖 Sterowanie</button>
          <button class="tab ${this._tab === "service" ? "on" : ""}" data-tab="service">🔧 Serwis${lowConsumables > 0 ? ` (${lowConsumables})` : ""}</button>
          <button class="tab ${this._tab === "rooms" ? "on" : ""}" data-tab="rooms">🏠 Pokoje i AI</button>
        </div>

        ${this._tab === "control" ? `
          <div class="kpi-grid">
            <div class="kpi" data-more-info="${this._esc(c.battery)}">
              <div class="kpi-lbl">Bateria</div>
              <div class="kpi-val" style="color:${batColor};">${bat !== null ? `${Math.round(bat)}%` : "—"}</div>
              <div class="m-track" style="margin-top:5px;"><div class="m-fill" style="width:${bat !== null ? Math.max(4, Math.min(100, bat)) : 0}%;background:${batColor};"></div></div>
            </div>
            <div class="kpi" data-more-info="${this._esc(c.current_room)}">
              <div class="kpi-lbl">Pokój &amp; Postęp</div>
              <div class="kpi-val">${this._esc(room)}</div>
              <div class="kpi-sub">Postęp: ${Math.round(prog)}%</div>
            </div>
            <div class="kpi" data-more-info="${this._esc(c.cleaned_area)}">
              <div class="kpi-lbl">Bieżący cykl</div>
              <div class="kpi-val">${Number(area).toFixed(1)} m²</div>
              <div class="kpi-sub">Czas: ${Math.round(mins)} min</div>
            </div>
            <div class="kpi" data-more-info="${this._esc(c.total_area)}">
              <div class="kpi-lbl">Łącznie</div>
              <div class="kpi-val">${Math.round(totArea)} m²</div>
              <div class="kpi-sub">${this._esc(cnt)} cykli · ${this._esc(totTime)} · Mop: ${this._esc(mopInfo)}</div>
            </div>
          </div>

          <div class="ctrl-grid">
            ${this._selHtml("Tryb pracy", c.cleaning_mode)}
            ${this._selHtml("Moc ssania", c.suction_level)}
            ${this._selHtml("Ilość wody", c.water_volume)}
            ${this._selHtml("Trasa sprzątania", c.cleaning_route)}
            ${this._selHtml("Auto-opróżnianie", c.auto_empty_mode)}
            ${this._selHtml("Aktywna mapa", c.selected_map)}
            ${this._selHtml("Obrót mapy", c.map_rotation)}
            <div class="ctrl-box">
              <div class="m-head" style="font-size:11px;"><span class="ctrl-lbl">💧 Wilgotność mopa</span><span style="color:#38bdf8;font-family:monospace;">${Math.round(wetVal)} / ${wetMax}</span></div>
              <input class="d-range" type="range" min="${wetMin}" max="${wetMax}" step="1" value="${wetVal}" data-num="${this._esc(c.wetness_level)}" />
            </div>
          </div>
        ` : ""}

        ${this._tab === "service" ? `
          <div class="srv-list">
            ${(c.consumables || [])
              .map((item) => {
                const v = numState(h, item.sensor, null);
                const pct = v !== null ? Math.max(0, Math.min(100, Math.round(v))) : 0;
                const col = v === null ? "#64748b" : pct <= 15 ? "#f43f5e" : pct < 35 ? "#fbbf24" : "#34d399";
                const confirming = this._confirmReset === item.reset;
                return `
                  <div class="srv-row">
                    <div class="srv-mid" data-more-info="${this._esc(item.sensor)}">
                      <div class="m-head">
                        <span>${item.icon || "🔧"} ${this._esc(item.label)}</span>
                        <span style="font-family:monospace;color:${col};">${v !== null ? `${pct}%${pct <= 15 ? " ⚠️" : ""}` : "—"}</span>
                      </div>
                      <div class="m-track"><div class="m-fill" style="width:${v !== null ? Math.max(4, pct) : 0}%;background:${col};"></div></div>
                    </div>
                    <button class="pill sm ${confirming ? "danger" : ""}" data-reset-btn="${this._esc(item.reset)}">${confirming ? "Potwierdź ↺" : "↺ Reset"}</button>
                  </div>
                `;
              })
              .join("")}
          </div>
          <div class="row-flex">
            <button class="pill sm amber" data-press="${this._esc(c.actions.clear_warning)}">🔕 Wyczyść ostrzeżenia</button>
            <button class="pill sm on" data-press="${this._esc(c.actions.backup_map)}">💾 Kopia zapasowa mapy</button>
            <button class="pill sm" data-press="${this._esc(c.actions.fast_mapping)}">🗺️ Szybkie mapowanie</button>
          </div>
        ` : ""}

        ${this._tab === "rooms" ? `
          <div class="room-grid">
            ${(c.rooms || [])
              .map((r) => {
                const rName = strState(h, r.name, r.title);
                return `
                  <div class="room-card">
                    <div class="room-head">🚪 ${this._esc(r.title)}${rName && rName !== r.title && rName !== "—" ? ` · ${this._esc(rName)}` : ""}</div>
                    ${this._selHtml("Nazwa", r.name)}
                    ${this._selHtml("Tryb", r.mode)}
                    ${this._selHtml("Moc ssania", r.suction)}
                    ${this._selHtml("Woda", r.water)}
                    ${this._selHtml("Przejazdy", r.times)}
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="sw-grid">
            ${(c.switches || [])
              .map((sw) => {
                const on = boolState(h, sw.entity);
                return `<button class="pill sm ${on ? "on" : ""}" style="justify-content:space-between;" data-toggle="${this._esc(sw.entity)}"><span>${sw.icon || "⚙️"} ${this._esc(sw.label)}</span><strong>${on ? "WŁ" : "WYŁ"}</strong></button>`;
              })
              .join("")}
          </div>

          <div class="ctrl-grid">
            <div class="ctrl-box">
              <div class="m-head" style="font-size:11px;"><span class="ctrl-lbl">🔊 Głośność komunikatów</span><span style="color:#38bdf8;font-family:monospace;">${Math.round(volVal)}%</span></div>
              <input class="d-range" type="range" min="${volMin}" max="${volMax}" step="5" value="${volVal}" data-num="${this._esc(c.volume)}" />
            </div>
            ${this._timeHtml("🌙 DND — początek", c.dnd_start)}
            ${this._timeHtml("🌙 DND — koniec", c.dnd_end)}
            ${this._timeHtml("⚡ Poza szczytem — start", c.off_peak_start)}
            ${this._timeHtml("⚡ Poza szczytem — koniec", c.off_peak_end)}
          </div>
        ` : ""}
      </div>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    const root = this.shadowRoot;
    root.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", () => openMoreInfo(this, el.getAttribute("data-more-info")));
    });
    root.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        this._tab = el.getAttribute("data-tab");
        this._confirmReset = null;
        this._render();
      });
    });
    root.querySelectorAll("[data-vac]").forEach((el) => {
      el.addEventListener("click", () => {
        this._hass?.callService("vacuum", el.getAttribute("data-vac"), { entity_id: this._config.entity });
      });
    });
    root.querySelectorAll("[data-sel]").forEach((el) => {
      el.addEventListener("change", () => {
        this._hass?.callService("select", "select_option", {
          entity_id: el.getAttribute("data-sel"),
          option: el.value,
        });
      });
    });
    root.querySelectorAll("[data-num]").forEach((el) => {
      el.addEventListener("change", () => {
        this._hass?.callService("number", "set_value", {
          entity_id: el.getAttribute("data-num"),
          value: Number(el.value),
        });
      });
    });
    root.querySelectorAll("[data-toggle]").forEach((el) => {
      el.addEventListener("click", () => {
        this._hass?.callService("homeassistant", "toggle", { entity_id: el.getAttribute("data-toggle") });
      });
    });
    root.querySelectorAll("[data-press]").forEach((el) => {
      el.addEventListener("click", () => {
        this._hass?.callService("button", "press", { entity_id: el.getAttribute("data-press") });
      });
    });
    root.querySelectorAll("[data-reset-btn]").forEach((el) => {
      el.addEventListener("click", () => {
        const eid = el.getAttribute("data-reset-btn");
        if (this._confirmReset === eid) {
          this._confirmReset = null;
          this._hass?.callService("button", "press", { entity_id: eid });
          this._render();
        } else {
          this._confirmReset = eid;
          this._render();
        }
      });
    });
    root.querySelectorAll("[data-time]").forEach((el) => {
      el.addEventListener("change", () => {
        const val = el.value.length === 5 ? `${el.value}:00` : el.value;
        this._hass?.callService("time", "set_value", {
          entity_id: el.getAttribute("data-time"),
          time: val,
        });
      });
    });
  }
}

class AuroraDreameHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || "Dreame S10 · Centrum Sprzątania"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Encja robota (vacuum.*)
          <input id="entity" type="text" value="${this._config.entity || "vacuum.s10"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
      </div>
    `;
    ["title", "entity"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * 11. CARD 10: custom:aurora-home-hub-card (v1.13.0 — Fusion 1+3)
 * Spatial Obsidian Home Command Center:
 *  - Smart Briefing + Live Running / Finished / Alert Process Feed
 *  - Central Orbital House Medallion (/local/dom.jpg or 2.5D fallback) + 6 System Wings
 *  - Bottom 3-Column Quick Deck: Outdoor Lights sliders, TV Sony 77" + Liebherr, Sencor Weather
 * ============================================================================ */
function auroraMieleFinished(raw) {
  const s = String(raw || "").toLowerCase();
  return ["finished", "end_programmed", "program_ended", "completed"].includes(s);
}

class AuroraHomeHubCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("aurora-home-hub-card-editor");
  }
  static getStubConfig() {
    return {
      title: "Dom · Centrum Dowodzenia",
      house_image: "",
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._lastSig = "";
    this._imgError = false;
  }

  setConfig(config) {
    const cfg = config || {};
    this._imgError = false;
    this._config = {
      title: cfg.title || "Dom · Centrum Dowodzenia",
      house_image: cfg.house_image || "",
      house_nav: cfg.house_nav || "",
      weather: {
        entity: "weather.dom",
        out_temp: "sensor.weather_station_sws_12500_outside_temperature",
        in_temp: "sensor.weather_station_sws_12500_indoor_temperature",
        humidity: "sensor.weather_station_sws_12500_outside_humidity",
        wind: "sensor.weather_station_sws_12500_wind_speed",
        pressure: "sensor.weather_station_sws_12500_barometric_pressure",
        nav: "",
        ...(cfg.weather || {}),
      },
      energy: {
        pv_power: "sensor.system_solax_developer_mppttotal_input_power_device_h34t10h7309001",
        battery_soc: "sensor.system_solax_developer_battery_soc_device_tp30ah806ad132",
        grid_power: "sensor.system_solax_developer_grid_power_device_h34t10h7309001",
        daily_yield: "sensor.system_solax_developer_plant_1556702531429089282_daily_yield",
        nav: "#energia",
        ...(cfg.energy || {}),
      },
      lwz: {
        cwu: "sensor.kotlownia_stiebel_eltron_lwz_x04_sol_actual_temperature_water",
        flow: "sensor.kotlownia_stiebel_eltron_lwz_x04_sol_flow_temperature",
        sg_ready: "switch.kotlownia_stiebel_eltron_lwz_x04_sol_sg_ready_active",
        nav: "#pompa",
        ...(cfg.lwz || {}),
      },
      miele: {
        dishwasher: "sensor.dishwasher",
        dishwasher_rem: "sensor.dishwasher_remaining_time",
        dishwasher_salt: "sensor.dishwasher_salt_level",
        dishwasher_disk: "sensor.dishwasher_powerdisk_level",
        dishwasher_prob: "binary_sensor.dishwasher_problem",
        washer: "sensor.washing_machine",
        washer_rem: "sensor.washing_machine_remaining_time",
        washer_t1: "sensor.washing_machine_twindos_1_level",
        washer_t2: "sensor.washing_machine_twindos_2_level",
        washer_prob: "binary_sensor.washing_machine_problem",
        oven: "sensor.steam_oven_combi",
        oven_temp: "sensor.steam_oven_combi_temperatura",
        oven_prob: "binary_sensor.steam_oven_combi_problem",
        hob_plates: [
          "sensor.hob_plate_1", "sensor.hob_plate_2", "sensor.hob_plate_3",
          "sensor.hob_plate_4", "sensor.hob_plate_5", "sensor.hob_plate_6",
        ],
        fridge: "sensor.chlodziarka_1",
        fridge_hydro: "select.chlodziarka_1_hydrobreeze",
        nav: "/miele",
        ...(cfg.miele || {}),
      },
      dreame: {
        entity: "vacuum.s10",
        status: "sensor.s10_status",
        battery: "sensor.s10_battery_level",
        room: "sensor.s10_current_room",
        progress: "sensor.s10_cleaning_progress",
        base_status: "sensor.s10_self_wash_base_status",
        problem: "binary_sensor.s10_problem",
        maintenance: "binary_sensor.s10_maintenance",
        error: "sensor.s10_error",
        nav: "#odkurzacz",
        ...(cfg.dreame || {}),
      },
      blinds: {
        nav: "/rolety",
        ...(cfg.blinds || {}),
      },
      lights: {
        master: "light.ogrod_ogrod",
        nav: "#ogrod",
        quick: [
          { name: "Taras", entity: "light.taras_taras" },
          { name: "Podjazd", entity: "light.podjazd_podjazd" },
          { name: "Ganek", entity: "light.ganek_ganek" },
          { name: "Ogród", entity: "light.ogrod_ogrod" },
        ],
        ...(cfg.lights || {}),
      },
      media: {
        entity: "media_player.salon_sony_xr_77a95l",
        name: 'TV Salon (Sony 77")',
        ...(cfg.media || {}),
      },
      scenes: cfg.scenes || [
        { label: "🌅 Dzień", nav: "/rolety" },
        { label: "🌆 Wieczór", nav: "#ogrod" },
        { label: "🫧 Miele", nav: "/miele" },
        { label: "🤖 Dreame", nav: "#odkurzacz" },
      ],
    };
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._computeSig();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  getCardSize() {
    return 12;
  }

  _allTracked() {
    const c = this._config || {};
    const list = [
      c.weather.entity, c.weather.out_temp, c.weather.in_temp, c.weather.humidity, c.weather.wind, c.weather.pressure,
      c.energy.pv_power, c.energy.battery_soc, c.energy.grid_power, c.energy.daily_yield,
      c.lwz.cwu, c.lwz.flow, c.lwz.sg_ready,
      c.miele.dishwasher, c.miele.dishwasher_rem, c.miele.dishwasher_salt, c.miele.dishwasher_disk, c.miele.dishwasher_prob,
      c.miele.washer, c.miele.washer_rem, c.miele.washer_t1, c.miele.washer_t2, c.miele.washer_prob,
      c.miele.oven, c.miele.oven_temp, c.miele.oven_prob, ...(c.miele.hob_plates || []),
      c.miele.fridge, c.miele.fridge_hydro,
      c.dreame.entity, c.dreame.status, c.dreame.battery, c.dreame.room, c.dreame.progress,
      c.dreame.base_status, c.dreame.problem, c.dreame.maintenance, c.dreame.error,
      c.lights.master, ...(c.lights.quick || []).map((q) => q.entity),
      c.media.entity,
    ];
    return list.filter(Boolean);
  }

  _computeSig() {
    if (!this._hass || !this._config) return "";
    const covers = Object.entries(this._hass.states || {}).filter(([k]) => k.startsWith("cover."));
    const openCovers = covers.filter(([, s]) => s.state === "open").length;
    const lBris = (this._config.lights?.quick || [])
      .map((q) => this._hass.states[q.entity]?.attributes?.brightness ?? "")
      .join(",");
    const mediaTitle = this._hass.states[this._config.media?.entity]?.attributes?.media_title ?? "";
    return (
      this._allTracked()
        .map((eid) => `${eid}:${this._hass.states[eid]?.state ?? ""}`)
        .join("|") + `|cov:${openCovers}/${covers.length}|bri:${lBris}|mt:${mediaTitle}`
    );
  }

  _esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _navigate(path) {
    if (!path) return;
    if (path.startsWith("#")) {
      window.location.hash = path;
      window.dispatchEvent(new Event("hashchange"));
      return;
    }
    window.history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true }));
  }

  _greeting() {
    const hr = new Date().getHours();
    if (hr < 12) return "Dzień dobry";
    if (hr < 18) return "Miłego popołudnia";
    if (hr < 22) return "Dobry wieczór";
    return "Dobrej nocy";
  }

  _render() {
    if (!this._config) return;
    const h = this._hass;
    const c = this._config;

    // Weather
    const outT = numState(h, c.weather.out_temp, null);
    const inT = numState(h, c.weather.in_temp, null);
    const hum = numState(h, c.weather.humidity, null);
    const wind = numState(h, c.weather.wind, null);
    const pres = numState(h, c.weather.pressure, null);
    const wState = strState(h, c.weather.entity, "—");

    // Energy
    const pvW = numState(h, c.energy.pv_power, 0);
    const soc = numState(h, c.energy.battery_soc, null);
    const gridW = numState(h, c.energy.grid_power, null);
    const dailyKwh = numState(h, c.energy.daily_yield, null);

    // LWZ
    const cwu = numState(h, c.lwz.cwu, null);
    const flow = numState(h, c.lwz.flow, null);
    const sgOn = boolState(h, c.lwz.sg_ready);

    // Blinds (auto-count all covers)
    const allCovers = Object.entries(h?.states || {}).filter(([k]) => k.startsWith("cover."));
    const openCovers = allCovers.filter(([, s]) => s.state === "open").length;

    // Miele & Processes
    const dRaw = strState(h, c.miele.dishwasher, "off");
    const dRun = auroraMieleActive(dRaw);
    const dFin = auroraMieleFinished(dRaw);
    const dRem = strState(h, c.miele.dishwasher_rem, "");
    const dSalt = numState(h, c.miele.dishwasher_salt, null);
    const dDisk = numState(h, c.miele.dishwasher_disk, null);
    const dProb = boolState(h, c.miele.dishwasher_prob);

    const wRaw = strState(h, c.miele.washer, "off");
    const wRun = auroraMieleActive(wRaw);
    const wFin = auroraMieleFinished(wRaw);
    const wRem = strState(h, c.miele.washer_rem, "");
    const wT1 = numState(h, c.miele.washer_t1, null);
    const wT2 = numState(h, c.miele.washer_t2, null);
    const wProb = boolState(h, c.miele.washer_prob);

    const oRaw = strState(h, c.miele.oven, "off");
    const oRun = auroraMieleActive(oRaw);
    const oFin = auroraMieleFinished(oRaw);
    const oTemp = numState(h, c.miele.oven_temp, null);
    const oProb = boolState(h, c.miele.oven_prob);

    const hotPlates = (c.miele.hob_plates || []).filter((eid) => auroraHobStep(strState(h, eid, "0")) !== 0).length;
    const fridgeT = numState(h, c.miele.fridge, null);
    const fridgeHydro = strState(h, c.miele.fridge_hydro, "—");

    // Dreame S10
    const vacSt = String(h?.states?.[c.dreame.entity]?.state || "docked").toLowerCase();
    const drStatus = strState(h, c.dreame.status, vacSt);
    const drBat = numState(h, c.dreame.battery, null);
    const drRoom = strState(h, c.dreame.room, "");
    const drProg = numState(h, c.dreame.progress, 0);
    const drBase = strState(h, c.dreame.base_status, "—");
    const drProb = boolState(h, c.dreame.problem);
    const drMaint = boolState(h, c.dreame.maintenance);
    const drErr = strState(h, c.dreame.error, "");
    const drRun = ["cleaning", "returning"].includes(vacSt) || /clean|mop|sweep|sprz/i.test(drStatus);
    const drBaseBusy = /wash|dry|empty|myj|susz|opr/i.test(drBase);
    const drFin = /complet|finish|zako/i.test(drStatus);

    // Build Live Process / Finished / Alert Feed
    const runningList = [];
    const finishedList = [];
    const alertList = [];

    if (dRun) runningList.push({ text: `🍽️ Zmywarka${dRem && dRem !== "—" ? ` · ${dRem}` : ""}`, nav: c.miele.nav });
    if (wRun) runningList.push({ text: `🫧 Pralka${wRem && wRem !== "—" ? ` · ${wRem}` : ""}`, nav: c.miele.nav });
    if (oRun) runningList.push({ text: `🔥 Piekarnik${oTemp !== null ? ` · ${Math.round(oTemp)}°C` : ""}`, nav: c.miele.nav });
    if (hotPlates > 0) runningList.push({ text: `🍳 Płyta · ${hotPlates} pola`, nav: c.miele.nav });
    if (drRun) runningList.push({ text: `🤖 Dreame · ${drRoom && drRoom !== "—" ? drRoom : "Sprząta"} ${Math.round(drProg)}%`, nav: c.dreame.nav });
    else if (drBaseBusy) runningList.push({ text: `🤖 Stacja S10 · ${drBase}`, nav: c.dreame.nav });

    if (dFin) finishedList.push({ text: "✅ Zmywarka zakończyła!", nav: c.miele.nav });
    if (wFin) finishedList.push({ text: "✅ Pralka zakończyła!", nav: c.miele.nav });
    if (oFin) finishedList.push({ text: "✅ Piekarnik zakończył!", nav: c.miele.nav });
    if (drFin) finishedList.push({ text: "✅ Dreame zakończył!", nav: c.dreame.nav });

    if (dProb) alertList.push({ text: "⚠️ Zmywarka: Problem", nav: c.miele.nav });
    if (wProb) alertList.push({ text: "⚠️ Pralka: Problem", nav: c.miele.nav });
    if (oProb) alertList.push({ text: "⚠️ Piekarnik: Problem", nav: c.miele.nav });
    if (dSalt !== null && dSalt <= 15) alertList.push({ text: `⚠️ Sól zmywarki (${Math.round(dSalt)}%)`, nav: c.miele.nav });
    if (dDisk !== null && dDisk <= 15) alertList.push({ text: `⚠️ PowerDisk (${Math.round(dDisk)}%)`, nav: c.miele.nav });
    if (wT1 !== null && wT1 <= 15) alertList.push({ text: `⚠️ TwinDos 1 (${Math.round(wT1)}%)`, nav: c.miele.nav });
    if (wT2 !== null && wT2 <= 15) alertList.push({ text: `⚠️ TwinDos 2 (${Math.round(wT2)}%)`, nav: c.miele.nav });
    if (drProb) alertList.push({ text: `⚠️ Dreame: ${drErr || "Błąd"}`, nav: c.dreame.nav });
    else if (drMaint) alertList.push({ text: "🔧 Dreame: Serwis", nav: c.dreame.nav });
    if (wind !== null && wind >= 35) alertList.push({ text: `💨 Silny wiatr (${Math.round(wind)} km/h)`, nav: c.blinds.nav });

    const mieleActive = dRun || wRun || oRun || hotPlates > 0;
    const mieleFinished = dFin || wFin || oFin;
    const mieleSummary = mieleActive
      ? [dRun && "Zmywarka", wRun && "Pralka", oRun && `Piekarnik ${oTemp !== null ? `${Math.round(oTemp)}°C` : ""}`, hotPlates > 0 && `Płyta (${hotPlates})`].filter(Boolean).join(" · ")
      : mieleFinished
      ? [dFin && "Zmywarka ✓", wFin && "Pralka ✓", oFin && "Piekarnik ✓"].filter(Boolean).join(" · ")
      : `Standby · Chłodziarka ${fridgeT !== null ? `${fridgeT}°C` : "—"}`;

    // Lights
    const quickLights = (c.lights.quick || []).map((q) => {
      const st = h?.states?.[q.entity];
      const on = st?.state === "on";
      const bri = on ? Math.max(1, Math.round(((st?.attributes?.brightness ?? 255) / 255) * 100)) : 0;
      return { ...q, on, bri };
    });
    const lightsOnCnt = quickLights.filter((l) => l.on).length;
    const masterOn = h?.states?.[c.lights.master]?.state === "on";

    // Media Sony 77"
    const mSt = h?.states?.[c.media.entity];
    const mState = String(mSt?.state || "off").toLowerCase();
    const mOn = !["off", "unavailable", "unknown", "standby"].includes(mState);
    const mTitle = mSt?.attributes?.media_title || mSt?.attributes?.app_name || mSt?.attributes?.source || (mOn ? "Włączony" : "Standby");
    const mVol = mSt?.attributes?.volume_level !== undefined ? Math.round(Number(mSt.attributes.volume_level) * 100) : null;

    const usePhoto = Boolean(c.house_image) && !this._imgError;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: #f1f5f9; }
        * { box-sizing: border-box; }
        .shell { display: flex; flex-direction: column; gap: 14px; }
        .glass {
          background:
            radial-gradient(ellipse 85% 45% at 12% -5%, rgba(56, 189, 248, 0.14), transparent 60%),
            radial-gradient(ellipse 75% 45% at 88% 0%, rgba(168, 85, 247, 0.12), transparent 55%),
            linear-gradient(180deg, rgba(9, 15, 29, 0.92) 0%, rgba(4, 7, 16, 0.96) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 22px; padding: 16px 18px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        /* Briefing Header & Process Feed */
        .brief { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
        .b-eyebrow { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #38bdf8; }
        .b-title { font-size: 20px; font-weight: 800; color: #f8fafc; line-height: 1.2; margin-top: 2px; }
        .feed { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(148, 163, 184, 0.12); }

        .pill {
          font-size: 12px; font-weight: 700; padding: 6px 11px; border-radius: 11px;
          border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(20, 30, 52, 0.88); color: #cbd5e1;
          cursor: pointer; transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 6px;
        }
        .pill:hover { border-color: rgba(56, 189, 248, 0.65); color: #fff; }
        .pill.on { background: rgba(56, 189, 248, 0.24); border-color: #38bdf8; color: #e0f2fe; box-shadow: 0 0 16px rgba(56, 189, 248, 0.25); }
        .pill.amber { background: rgba(251, 191, 36, 0.20); border-color: #fbbf24; color: #fde68a; }
        .pill.ok { background: rgba(16, 185, 129, 0.18); border-color: rgba(52, 211, 153, 0.6); color: #6ee7b7; }
        .pill.danger { background: rgba(244, 63, 94, 0.18); border-color: rgba(244, 63, 94, 0.6); color: #fda4af; }
        .pill.sm { padding: 4px 8px; font-size: 11px; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; animation: dotPulse 1.3s ease-in-out infinite; }
        @keyframes dotPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.45); opacity: 0.5; } }

        /* Orbital Cockpit Grid (Proposal 3 + 1) */
        .cockpit { display: grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items: center; }
        @media (max-width: 980px) { .cockpit { grid-template-columns: 1fr; } }
        .wings { display: flex; flex-direction: column; gap: 10px; }
        .wing {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
          padding: 13px 14px; border-radius: 17px; cursor: pointer;
          background: rgba(11, 18, 35, 0.86); border: 1px solid rgba(148, 163, 184, 0.16);
          transition: all 0.2s ease;
        }
        .wing:hover { border-color: rgba(56, 189, 248, 0.55); transform: translateY(-1px); }
        .wing.glow-amber { border-color: rgba(251, 191, 36, 0.55); box-shadow: 0 0 22px rgba(251, 191, 36, 0.16); }
        .wing.glow-orange { border-color: rgba(249, 115, 22, 0.55); box-shadow: 0 0 22px rgba(249, 115, 22, 0.16); }
        .wing.glow-sky { border-color: rgba(56, 189, 248, 0.65); box-shadow: 0 0 26px rgba(56, 189, 248, 0.22); }
        .wing.glow-ok { border-color: rgba(52, 211, 153, 0.65); box-shadow: 0 0 24px rgba(16, 185, 129, 0.22); }
        .wing.glow-danger { border-color: rgba(244, 63, 94, 0.65); box-shadow: 0 0 24px rgba(244, 63, 94, 0.22); }
        .w-tag { font-size: 11px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
        .w-val { font-size: 17px; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #f8fafc; margin-top: 2px; }
        .w-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }

        /* Center Orbital House Medallion */
        .orb-col { display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .orb-wrap { position: relative; width: 268px; height: 268px; display: flex; align-items: center; justify-content: center; }
        .orb-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .orbit-ring { animation: slowSpin 26s linear infinite; transform-origin: 134px 134px; }
        .medallion {
          width: 222px; height: 222px; border-radius: 50%; overflow: hidden;
          border: 2px solid rgba(148, 163, 184, 0.45);
          box-shadow: 0 0 42px rgba(56, 189, 248, 0.25);
          position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
          padding-bottom: 18px; text-align: center; background: #091226;
        }
        .med-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .med-grad { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(4,7,16,0.12) 0%, rgba(4,7,16,0.18) 48%, rgba(4,7,16,0.92) 100%); pointer-events: none; }
        .med-txt { position: relative; z-index: 2; }
        .med-temp { font-size: 26px; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #fff; line-height: 1; }
        .med-sub { font-size: 11px; font-weight: 700; color: #7dd3fc; margin-top: 3px; }
        .med-proc { font-size: 10px; font-weight: 700; color: #cbd5e1; margin-top: 2px; }
        .scene-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }

        /* Bottom 3-Column Quick Deck (Proposal 1) */
        .deck { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        @media (max-width: 960px) { .deck { grid-template-columns: 1fr; } }
        .deck-title { font-size: 13px; font-weight: 800; color: #f8fafc; display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
        .l-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
        .l-card {
          padding: 10px 11px; border-radius: 14px; background: rgba(12, 19, 36, 0.86);
          border: 1px solid rgba(148, 163, 184, 0.15); transition: all 0.2s ease;
        }
        .l-card.on {
          border-color: rgba(251, 191, 36, 0.65);
          background: linear-gradient(155deg, rgba(45, 34, 18, 0.55), rgba(12, 19, 36, 0.92));
          box-shadow: 0 0 20px rgba(251, 191, 36, 0.16);
        }
        .l-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 7px; }
        .l-name { font-size: 12px; font-weight: 700; color: #e2e8f0; }
        .d-range { width: 100%; accent-color: #fbbf24; cursor: pointer; }

        .media-box {
          padding: 11px 12px; border-radius: 15px; background: rgba(12, 19, 36, 0.88);
          border: 1px solid rgba(148, 163, 184, 0.16); display: flex; flex-direction: column; gap: 9px;
        }
        .fridge-bar {
          margin-top: 10px; padding: 10px 12px; border-radius: 14px; cursor: pointer;
          background: rgba(6, 182, 212, 0.10); border: 1px solid rgba(34, 211, 238, 0.30);
          display: flex; align-items: center; justify-content: space-between;
        }
        .w-box {
          padding: 12px; border-radius: 15px; background: rgba(12, 19, 36, 0.86);
          border: 1px solid rgba(148, 163, 184, 0.16); cursor: pointer;
          display: flex; align-items: center; justify-content: space-between;
        }
        .w-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }
        .w-kpi { padding: 8px; border-radius: 12px; background: rgba(12, 19, 36, 0.78); border: 1px solid rgba(148, 163, 184, 0.12); text-align: center; }
        .w-kl { font-size: 10px; color: #94a3b8; }
        .w-kv { font-size: 13px; font-weight: 800; font-family: monospace; color: #f8fafc; margin-top: 2px; }
      </style>

      <div class="shell">
        <!-- 1. SMART BRIEFING + LIVE RUNNING / FINISHED / ALERT PROCESS FEED -->
        <div class="glass">
          <div class="brief">
            <div>
              <div class="b-eyebrow">Aurora Home Command Center</div>
              <div class="b-title">${this._greeting()} · ${this._esc(c.title)}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;">
              <span class="pill sm ${outT !== null && outT <= 0 ? "on" : "amber"}">🌡️ Zew: ${outT !== null ? `${outT.toFixed(1)}°C` : "—"}</span>
              <span class="pill sm ok">🏠 Dom: ${inT !== null ? `${inT.toFixed(1)}°C` : "—"}</span>
            </div>
          </div>

          <div class="feed">
            ${runningList.map((p) => `<button class="pill sm on" data-nav="${this._esc(p.nav)}"><span class="dot"></span>${this._esc(p.text)}</button>`).join("")}
            ${finishedList.map((p) => `<button class="pill sm ok" data-nav="${this._esc(p.nav)}"><span class="dot"></span>${this._esc(p.text)}</button>`).join("")}
            ${alertList.map((p) => `<button class="pill sm danger" data-nav="${this._esc(p.nav)}">${this._esc(p.text)}</button>`).join("")}
            ${!runningList.length && !finishedList.length && !alertList.length
              ? `<span class="pill sm ok">✓ Wszystkie urządzenia w spoczynku · Brak alertów</span>`
              : ""}
          </div>
        </div>

        <!-- 2. ORBITAL HOUSE MEDALLION + 6 SYSTEM WINGS -->
        <div class="glass">
          <div class="cockpit">
            <!-- LEFT 3 WINGS -->
            <div class="wings">
              <div class="wing ${pvW >= 500 ? "glow-amber" : ""}" data-nav="${this._esc(c.energy.nav)}">
                <div>
                  <div class="w-tag" style="color:#fbbf24;">☀️ SolaX PV + TP30</div>
                  <div class="w-val">${(pvW / 1000).toFixed(1)} kW · ${soc !== null ? `${Math.round(soc)}%` : "—"}</div>
                  <div class="w-sub">${dailyKwh !== null ? `Dziś ${dailyKwh.toFixed(1)} kWh` : ""}${gridW !== null ? ` · Sieć ${Math.round(gridW)} W` : ""}</div>
                </div>
                <span style="font-size:22px;">⚡</span>
              </div>

              <div class="wing ${sgOn ? "glow-orange" : ""}" data-nav="${this._esc(c.lwz.nav)}">
                <div>
                  <div class="w-tag" style="color:#fb923c;">🔥 Stiebel Eltron LWZ</div>
                  <div class="w-val">CWU ${cwu !== null ? `${Math.round(cwu)}°C` : "—"} · ${inT !== null ? `${inT.toFixed(1)}°C` : "—"}</div>
                  <div class="w-sub">Zasilanie ${flow !== null ? `${flow.toFixed(1)}°C` : "—"} · ${sgOn ? "SG Ready WŁ" : "Tryb standard"}</div>
                </div>
                <span style="font-size:22px;">🌡️</span>
              </div>

              <div class="wing" data-nav="${this._esc(c.blinds.nav)}">
                <div>
                  <div class="w-tag" style="color:#a5b4fc;">🪟 Rolety Somfy</div>
                  <div class="w-val">${openCovers} / ${allCovers.length} Otwarte</div>
                  <div class="w-sub">Wiatr ${wind !== null ? `${Math.round(wind)} km/h` : "—"} · Kliknij po strefy</div>
                </div>
                <span style="font-size:22px;">🏠</span>
              </div>
            </div>

            <!-- CENTER ORBITAL HOUSE MEDALLION -->
            <div class="orb-col">
              <div class="orb-wrap">
                <svg class="orb-svg" viewBox="0 0 268 268">
                  <circle cx="134" cy="134" r="124" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="6"/>
                  <g class="orbit-ring">
                    <circle cx="134" cy="134" r="124" fill="none" stroke="#fbbf24" stroke-width="6" stroke-dasharray="140 650" stroke-linecap="round"/>
                    <circle cx="134" cy="134" r="124" fill="none" stroke="#34d399" stroke-width="6" stroke-dasharray="125 665" stroke-dashoffset="-180" stroke-linecap="round"/>
                    <circle cx="134" cy="134" r="124" fill="none" stroke="#38bdf8" stroke-width="6" stroke-dasharray="115 675" stroke-dashoffset="-350" stroke-linecap="round"/>
                    <circle cx="134" cy="134" r="124" fill="none" stroke="#f97316" stroke-width="6" stroke-dasharray="105 685" stroke-dashoffset="-515" stroke-linecap="round"/>
                  </g>
                </svg>

                <div class="medallion" ${c.house_nav ? `data-nav="${this._esc(c.house_nav)}" style="cursor:pointer;"` : ""}>
                  ${usePhoto
                    ? `<img class="med-img" src="${this._esc(c.house_image)}" alt="Dom" id="houseImg" />`
                    : `<svg class="med-img" viewBox="0 0 240 240">
                        <rect width="240" height="240" fill="#0b1730"/>
                        <rect x="0" y="160" width="240" height="80" fill="#060c18"/>
                        <rect x="38" y="108" width="164" height="58" rx="4" fill="#101b33" stroke="#38bdf8" stroke-opacity="0.5"/>
                        <rect x="58" y="64" width="124" height="48" rx="4" fill="#152340" stroke="#475569"/>
                        <rect x="74" y="76" width="40" height="24" rx="2" fill="#fbbf24" opacity="${lightsOnCnt ? 0.72 : 0.25}"/>
                        <rect x="126" y="76" width="40" height="24" rx="2" fill="#fbbf24" opacity="${lightsOnCnt ? 0.72 : 0.25}"/>
                        <rect x="54" y="120" width="60" height="40" rx="2" fill="#fbbf24" opacity="${lightsOnCnt ? 0.65 : 0.22}"/>
                        <rect x="126" y="120" width="60" height="40" rx="2" fill="#fbbf24" opacity="${lightsOnCnt ? 0.65 : 0.22}"/>
                      </svg>`}
                  <div class="med-grad"></div>
                  <div class="med-txt">
                    <div class="med-temp">${outT !== null ? `${outT.toFixed(1)}°C` : "—"}</div>
                    <div class="med-sub">DOM · ${inT !== null ? `${inT.toFixed(1)}°C` : "—"}</div>
                    <div class="med-proc">${runningList.length ? `● ${runningList.length} aktywne` : finishedList.length ? `✅ ${finishedList.length} zakończ.` : "Spokojny dom"}</div>
                  </div>
                </div>
              </div>

              <div class="scene-row">
                ${(c.scenes || [])
                  .map((sc, idx) => `<button class="pill sm" data-scene-idx="${idx}">${this._esc(sc.label)}</button>`)
                  .join("")}
              </div>
            </div>

            <!-- RIGHT 3 WINGS -->
            <div class="wings">
              <div class="wing ${lightsOnCnt > 0 ? "glow-amber" : ""}" data-nav="${this._esc(c.lights.nav)}">
                <div>
                  <div class="w-tag" style="color:#fbbf24;">💡 Oświetlenie Hue &amp; Govee</div>
                  <div class="w-val">${lightsOnCnt} / ${quickLights.length} Zewn. WŁ</div>
                  <div class="w-sub">Ogród: ${masterOn ? "Włączony" : "Wyłączony"}</div>
                </div>
                <button class="pill sm ${masterOn ? "amber" : ""}" data-toggle="${this._esc(c.lights.master)}" title="Przełącz Ogród">⏻</button>
              </div>

              <div class="wing ${mieleActive ? "glow-sky" : mieleFinished ? "glow-ok" : alertList.some((a) => a.nav === c.miele.nav) ? "glow-danger" : ""}" data-nav="${this._esc(c.miele.nav)}">
                <div>
                  <div class="w-tag" style="color:${mieleFinished ? "#6ee7b7" : "#38bdf8"};">🫧 Miele AGD + BioFresh</div>
                  <div class="w-val" style="font-size:15px;">${this._esc(mieleSummary)}</div>
                  <div class="w-sub">Chłodziarka: ${fridgeT !== null ? `${fridgeT}°C` : "—"} · HydroBreeze: ${this._esc(fridgeHydro)}</div>
                </div>
                <span style="font-size:22px;">${mieleActive ? "🔵" : mieleFinished ? "✅" : "🍽️"}</span>
              </div>

              <div class="wing ${drRun || drBaseBusy ? "glow-sky" : drFin ? "glow-ok" : drProb ? "glow-danger" : ""}" data-nav="${this._esc(c.dreame.nav)}">
                <div>
                  <div class="w-tag" style="color:#22d3ee;">🤖 Dreame S10</div>
                  <div class="w-val">${drRun ? `Sprząta ${Math.round(drProg)}%` : `${drBat !== null ? `${Math.round(drBat)}%` : "—"} · ${this._esc(drStatus)}`}</div>
                  <div class="w-sub">Stacja: ${this._esc(drBase)}</div>
                </div>
                <button class="pill sm ${drRun ? "amber" : "ok"}" data-vac-toggle="${this._esc(c.dreame.entity)}" data-vac-run="${drRun ? "1" : "0"}" title="${drRun ? "Powrót do bazy" : "Start"}">${drRun ? "🏠" : "▶"}</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. BOTTOM 3-COLUMN QUICK DECK (Proposal 1) -->
        <div class="deck">
          <!-- Col 1: Outdoor Lights -->
          <div class="glass">
            <div class="deck-title"><span>💡 Szybkie światła zewnętrzne</span><span style="font-size:11px;color:#fbbf24;">${lightsOnCnt}/${quickLights.length} WŁ</span></div>
            <div class="l-grid">
              ${quickLights
                .map(
                  (l) => `
                <div class="l-card ${l.on ? "on" : ""}">
                  <div class="l-head">
                    <span class="l-name">${this._esc(l.name)}</span>
                    <button class="pill sm ${l.on ? "amber" : ""}" data-toggle="${this._esc(l.entity)}">${l.on ? `${l.bri}%` : "WYŁ"}</button>
                  </div>
                  <input class="d-range" type="range" min="5" max="100" value="${l.on ? l.bri : 50}" data-bri="${this._esc(l.entity)}" />
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <!-- Col 2: Media Sony 77" + Liebherr Fridge -->
          <div class="glass">
            <div class="deck-title"><span ${c.media.nav ? `data-nav="${this._esc(c.media.nav)}" style="cursor:pointer;"` : ""}>📺 ${this._esc(c.media.name)}</span><span class="pill sm ${mOn ? "on" : ""}">${mOn ? "WŁĄCZONY" : "STANDBY"}</span></div>
            <div class="media-box">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div style="min-width:0;">
                  <div style="font-size:13px;font-weight:800;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${this._esc(mTitle)}</div>
                  <div style="font-size:11px;color:#94a3b8;">${mVol !== null ? `Głośność: ${mVol}%` : `Stan: ${this._esc(mState)}`}</div>
                </div>
                <button class="pill sm ${mOn ? "on" : ""}" data-toggle="${this._esc(c.media.entity)}" title="Zasilanie TV">⏻</button>
              </div>
              <div style="display:flex;gap:6px;">
                <button class="pill sm" style="flex:1;justify-content:center;" data-media="media_previous_track">⏮</button>
                <button class="pill sm on" style="flex:1;justify-content:center;" data-media="media_play_pause">⏯</button>
                <button class="pill sm" style="flex:1;justify-content:center;" data-media="media_next_track">⏭</button>
                <button class="pill sm" data-media="volume_mute">🔇</button>
              </div>
            </div>
            <div class="fridge-bar" data-nav="${this._esc(c.miele.nav)}">
              <div><div style="font-size:12px;font-weight:800;color:#a5f3fc;">❄️ Chłodziarka Liebherr</div><div style="font-size:11px;color:#94a3b8;">HydroBreeze: ${this._esc(fridgeHydro)}</div></div>
              <div style="font-size:20px;font-weight:900;font-family:monospace;color:#67e8f9;">${fridgeT !== null ? `${fridgeT}°C` : "—"}</div>
            </div>
          </div>

          <!-- Col 3: Sencor Weather -->
          <div class="glass">
            <div class="deck-title"><span ${c.weather.nav ? `data-nav="${this._esc(c.weather.nav)}" style="cursor:pointer;"` : ""}>🌦️ Pogoda · Sencor SWS 12500</span><span style="font-size:11px;color:#94a3b8;">${this._esc(wState)}</span></div>
            <div class="w-box" ${c.weather.nav ? `data-nav="${this._esc(c.weather.nav)}"` : `data-more-info="${this._esc(c.weather.entity)}"`}>
              <div>
                <div style="font-size:28px;font-weight:900;font-family:monospace;color:#fff;line-height:1;">${outT !== null ? `${outT.toFixed(1)}°C` : "—"}</div>
                <div style="font-size:11px;color:#94a3b8;margin-top:4px;">Wewnątrz: <strong style="color:#6ee7b7;">${inT !== null ? `${inT.toFixed(1)}°C` : "—"}</strong></div>
              </div>
              <div style="font-size:34px;">${outT !== null && outT <= 0 ? "❄️" : "⛅"}</div>
            </div>
            <div class="w-stats">
              <div class="w-kpi"><div class="w-kl">Wilgotność</div><div class="w-kv">${hum !== null ? `${Math.round(hum)}%` : "—"}</div></div>
              <div class="w-kpi"><div class="w-kl">Wiatr</div><div class="w-kv">${wind !== null ? `${Math.round(wind)} km/h` : "—"}</div></div>
              <div class="w-kpi"><div class="w-kl">Ciśnienie</div><div class="w-kv">${pres !== null ? `${Math.round(pres)} hPa` : "—"}</div></div>
            </div>
          </div>
        </div>
      </div>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    const root = this.shadowRoot;
    const img = root.querySelector("#houseImg");
    if (img) {
      img.addEventListener("error", () => {
        this._imgError = true;
        this._render();
      });
    }
    root.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openMoreInfo(this, el.getAttribute("data-more-info"));
      });
    });
    root.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => this._navigate(el.getAttribute("data-nav")));
    });
    root.querySelectorAll("[data-toggle]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._hass?.callService("homeassistant", "toggle", { entity_id: el.getAttribute("data-toggle") });
      });
    });
    root.querySelectorAll("[data-bri]").forEach((el) => {
      el.addEventListener("change", (ev) => {
        ev.stopPropagation();
        const eid = el.getAttribute("data-bri");
        const pct = Number(el.value);
        this._hass?.callService("light", "turn_on", { entity_id: eid, brightness_pct: pct });
      });
    });
    root.querySelectorAll("[data-vac-toggle]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const eid = el.getAttribute("data-vac-toggle");
        const isRun = el.getAttribute("data-vac-run") === "1";
        this._hass?.callService("vacuum", isRun ? "return_to_base" : "start", { entity_id: eid });
      });
    });
    root.querySelectorAll("[data-media]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const act = el.getAttribute("data-media");
        const eid = this._config.media.entity;
        if (act === "volume_mute") {
          const muted = Boolean(this._hass?.states?.[eid]?.attributes?.is_volume_muted);
          this._hass?.callService("media_player", "volume_mute", { entity_id: eid, is_volume_muted: !muted });
        } else {
          this._hass?.callService("media_player", act, { entity_id: eid });
        }
      });
    });
    root.querySelectorAll("[data-scene-idx]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const sc = (this._config.scenes || [])[Number(el.getAttribute("data-scene-idx"))];
        if (!sc) return;
        if (sc.entity) {
          const dom = sc.entity.split(".")[0];
          if (dom === "scene" || dom === "script") {
            this._hass?.callService(dom, "turn_on", { entity_id: sc.entity });
          } else {
            this._hass?.callService("homeassistant", "toggle", { entity_id: sc.entity });
          }
        } else if (sc.nav) {
          this._navigate(sc.nav);
        }
      });
    });
  }
}

class AuroraHomeHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }
  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:12px;padding:8px 0;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Tytuł karty
          <input id="title" type="text" value="${this._config.title || "Dom · Centrum Dowodzenia"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;">Zdjęcie domu (np. /local/dom.jpg — opcjonalne)
          <input id="house_image" type="text" value="${this._config.house_image || ""}" placeholder="/local/dom.jpg" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
      </div>
    `;
    ["title", "house_image"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * AERONODE S3 (SCD41 + BME688 BSEC2) — SHARED HELPERS
 * ============================================================================ */
function defaultAeronodeEntities(prefix = "aeronode_s3_") {
  const p = prefix === undefined || prefix === null ? "aeronode_s3_" : String(prefix);
  return {
    co2: `sensor.${p}stezenie_co2`,
    co2_quality: `sensor.${p}jakosc_powietrza`,
    temperature: `sensor.${p}temperatura`,
    humidity: `sensor.${p}wilgotnosc`,
    pressure: `sensor.${p}cisnienie_atmosferyczne`,
    iaq: `sensor.${p}indeks_iaq_voc`,
    voc_quality: `sensor.${p}ocena_voc_bme688`,
    bvoc: `sensor.${p}ekwiwalent_bvoc`,
    voc_resistance: `sensor.${p}rezystancja_gazu_voc`,
    bsec_accuracy: `sensor.${p}dokladnosc_kalibracji_iaq`,
    eco2_bme: `sensor.${p}szacowane_eco2_bme688`,
    temp_bme: `sensor.${p}temperatura_bme688`,
    hum_bme: `sensor.${p}wilgotnosc_bme688`,
    wifi_signal: `sensor.${p}sygnal_wi_fi`,
    btn_frc: `button.${p}kalibracja_wymuszona_co2_420_ppm`,
    btn_restart: `button.${p}restart_czujnika`,
    // Optional HA package helpers & derived sensors
    co2_rate: `sensor.${p}tempo_co2`,
    dew_point: `sensor.${p}punkt_rosy`,
    comfort: `sensor.${p}komfort_cieplny`,
    abs_humidity: `sensor.${p}wilgotnosc_bezwzgledna`,
    aq_source: `sensor.${p}zrodlo_jakosci_powietrza`,
    press_trend_3h: `sensor.${p}trend_cisnienia_3h`,
    press_tendency: `sensor.${p}tendencja_barometryczna`,
    location: `input_select.${p}miejsce_postoju`,
    auto_vent: "input_boolean.aeronode_lwz_auto_wietrzenie",
    boost_active: "input_boolean.aeronode_lwz_boost_aktywny",
    boost_timer: "timer.aeronode_lwz_boost_timer",
    boost_script: "script.aeronode_lwz_boost_30min",
    boost_stop_script: "script.aeronode_lwz_przywracanie_biegu",
    // v2.5.0 Master AQ, configurable night window & Boost effectiveness
    master_co2: "sensor.aeronode_master_co2",
    master_iaq: "sensor.aeronode_master_iaq",
    master_rate: "sensor.aeronode_master_tempo_co2",
    zone_mode: "input_select.aeronode_lwz_tryb_strefowy",
    agg_strategy: "input_select.aeronode_lwz_strategia_agregacji",
    night_start: "input_datetime.aeronode_lwz_noc_start",
    night_end: "input_datetime.aeronode_lwz_noc_koniec",
    boost_time_today: "sensor.aeronode_lwz_boost_czas_dzis",
    boost_cycles_today: "sensor.aeronode_lwz_boost_cykle_dzis",
    boost_last_report: "input_text.aeronode_lwz_ostatni_boost_raport",
    boost_last_eff: "input_number.aeronode_lwz_ostatni_boost_skutecznosc",
    boost_cooldown_timer: "timer.aeronode_lwz_boost_cooldown",
    boost_cooldown_min: "input_number.aeronode_lwz_boost_cooldown_min",
    boost_max_cycles: "input_number.aeronode_lwz_boost_max_cykli_dzien",
    co2_start_thr: "input_number.aeronode_lwz_co2_start",
    co2_stop_thr: "input_number.aeronode_lwz_co2_stop",
  };
}

function calcDewPointC(tempC, rhPct) {
  if (!Number.isFinite(tempC) || !Number.isFinite(rhPct) || rhPct <= 0) return null;
  const rh = Math.min(100, rhPct);
  const a = 17.625;
  const b = 243.04;
  const alpha = Math.log(rh / 100) + (a * tempC) / (b + tempC);
  return (b * alpha) / (a - alpha);
}

function calcAbsoluteHumidityGm3(tempC, rhPct) {
  if (!Number.isFinite(tempC) || !Number.isFinite(rhPct) || rhPct < 0) return null;
  const rh = Math.min(100, Math.max(0, rhPct));
  const eVal = Math.exp((17.67 * tempC) / (tempC + 243.5));
  return (6.112 * eVal * rh * 2.1674) / (273.15 + tempC);
}

function classifyAirQualitySource(co2, iaq, bvoc, bsecReady = false) {
  const hasCo2 = Number.isFinite(co2);
  const hasIaq = Number.isFinite(iaq);
  if (!hasCo2 && !hasIaq) {
    return { label: "Brak danych", shortLabel: "—", color: "#94a3b8", hint: "Oczekiwanie na odczyty SCD41 / BME688" };
  }
  const co2Hi = hasCo2 && co2 >= 1000;
  const vocHi = Boolean(bsecReady) && hasIaq && iaq > 100;
  if (co2Hi && vocHi) {
    return { label: "Pełne obciążenie (CO₂ + VOC)", shortLabel: "CO₂ + VOC", color: "#f87171", hint: "Zalecane intensywne wietrzenie / Boost LWZ" };
  }
  if (co2Hi) {
    return { label: "Obecność / brak wymiany (CO₂)", shortLabel: "Oddech (CO₂)", color: "#fbbf24", hint: "Wzrost CO₂ bez skoku VOC — zwiększ wymianę" };
  }
  if (vocHi) {
    return {
      label: "Źródło VOC (gotowanie / chemia)",
      shortLabel: "VOC / chemia",
      color: "#c084fc",
      hint: Number.isFinite(bvoc) ? `CO₂ w normie, bVOC ${bvoc.toFixed(2)} ppm` : "Lotne związki chemiczne przy niskim CO₂",
    };
  }
  if (!bsecReady && hasCo2) {
    return { label: "Świeże CO₂ (VOC w kalibracji)", shortLabel: "CO₂ OK (BSEC2…)", color: "#38bdf8", hint: "Poczekaj na status Calibrated z BSEC2" };
  }
  return { label: "Czyste powietrze", shortLabel: "Czyste", color: "#34d399", hint: "Brak obciążenia CO₂ ani VOC" };
}

function calcCo2Eta(co2, ratePpmH, startThr = 1000, highThr = 1400, stopThr = 850) {
  if (!Number.isFinite(co2) || !Number.isFinite(ratePpmH)) return null;
  const sThr = Number.isFinite(startThr) ? startThr : 1000;
  const hThr = Number.isFinite(highThr) ? highThr : 1400;
  const rThr = Number.isFinite(stopThr) ? stopThr : 850;
  if (ratePpmH >= 30) {
    if (co2 < sThr) {
      const mins = Math.round(((sThr - co2) / ratePpmH) * 60);
      if (mins >= 1 && mins <= 360) return { text: `Do ${Math.round(sThr)} ppm za ~${mins} min`, target: sThr, minutes: mins, dir: "up" };
    } else if (co2 < hThr) {
      const mins = Math.round(((hThr - co2) / ratePpmH) * 60);
      if (mins >= 1 && mins <= 360) return { text: `Do ${Math.round(hThr)} ppm za ~${mins} min`, target: hThr, minutes: mins, dir: "up" };
    } else {
      return { text: `Powyżej ${Math.round(hThr)} ppm`, target: hThr, minutes: 0, dir: "up" };
    }
  } else if (ratePpmH <= -30 && co2 > rThr) {
    const mins = Math.round(((co2 - rThr) / Math.abs(ratePpmH)) * 60);
    if (mins >= 1 && mins <= 360) return { text: `Świeże (≤${Math.round(rThr)}) za ~${mins} min`, target: rThr, minutes: mins, dir: "down" };
  }
  return null;
}

function evaluatePressureTrend(delta3h) {
  if (!Number.isFinite(delta3h)) {
    return { label: "Barometr hPa", arrow: "•", color: "#94a3b8", short: "Brak trendu 3h" };
  }
  if (delta3h <= -3.0) {
    return { label: "Gwałtowny spadek (front)", arrow: "⇊", color: "#f87171", short: `⇊ ${delta3h.toFixed(1)} hPa/3h · Front` };
  }
  if (delta3h <= -1.0) {
    return { label: "Spadające", arrow: "↓", color: "#fbbf24", short: `↓ ${delta3h.toFixed(1)} hPa/3h · Spada` };
  }
  if (delta3h < 1.0) {
    const s = delta3h >= 0 ? `+${delta3h.toFixed(1)}` : delta3h.toFixed(1);
    return { label: "Stabilne", arrow: "→", color: "#94a3b8", short: `→ ${s} hPa/3h · Stabilne` };
  }
  if (delta3h < 3.0) {
    return { label: "Rosnące", arrow: "↑", color: "#38bdf8", short: `↑ +${delta3h.toFixed(1)} hPa/3h · Rośnie` };
  }
  return { label: "Silny wzrost (wyż)", arrow: "⇈", color: "#34d399", short: `⇈ +${delta3h.toFixed(1)} hPa/3h · Wyż` };
}

function parseNightWindow(hass, startEntity = "input_datetime.aeronode_lwz_noc_start", endEntity = "input_datetime.aeronode_lwz_noc_koniec") {
  const parseHm = (raw) => {
    const m = String(raw || "").trim().match(/^(\d{1,2}):(\d{2})/);
    if (!m) return null;
    const h = Number(m[1]);
    const min = Number(m[2]);
    if (!Number.isFinite(h) || !Number.isFinite(min) || h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  };
  const fmt = (mins) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  let sMin = parseHm(hass?.states?.[startEntity]?.state);
  let eMin = parseHm(hass?.states?.[endEntity]?.state);
  let isFallback = false;
  if (sMin === null || eMin === null || sMin === eMin) {
    sMin = 22 * 60;
    eMin = 7 * 60;
    isFallback = true;
  }
  const crossesMidnight = sMin > eMin;
  const isDateInNight = (dt) => {
    if (!(dt instanceof Date) || Number.isNaN(dt.getTime())) return false;
    const cur = dt.getHours() * 60 + dt.getMinutes();
    return crossesMidnight ? cur >= sMin || cur < eMin : cur >= sMin && cur < eMin;
  };
  const nightKeyOf = (dt) => {
    const d = new Date(dt.getTime());
    if (crossesMidnight && d.getHours() * 60 + d.getMinutes() < eMin) {
      d.setDate(d.getDate() - 1);
    }
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  return {
    startMin: sMin,
    endMin: eMin,
    startHour: Math.floor(sMin / 60),
    endHour: Math.floor(eMin / 60),
    crossesMidnight,
    isFallback,
    label: `${fmt(sMin)}–${fmt(eMin)}`,
    isDateInNight,
    nightKeyOf,
  };
}

function computeDiurnalProfile(hourlyCo2Rows = [], hourlyIaqRows = []) {
  const buckets = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    co2Sum: 0,
    co2Cnt: 0,
    co2Max: null,
    iaqSum: 0,
    iaqCnt: 0,
  }));
  hourlyCo2Rows.forEach((r) => {
    if (!r || !r.start || !Number.isFinite(r.mean)) return;
    const h = new Date(r.start).getHours();
    if (h < 0 || h > 23) return;
    const b = buckets[h];
    b.co2Sum += r.mean;
    b.co2Cnt += 1;
    if (Number.isFinite(r.max)) b.co2Max = b.co2Max === null ? r.max : Math.max(b.co2Max, r.max);
  });
  hourlyIaqRows.forEach((r) => {
    if (!r || !r.start || !Number.isFinite(r.mean)) return;
    const h = new Date(r.start).getHours();
    if (h < 0 || h > 23) return;
    const b = buckets[h];
    b.iaqSum += r.mean;
    b.iaqCnt += 1;
  });
  const hours = buckets.map((b) => ({
    hour: b.hour,
    co2Mean: b.co2Cnt ? b.co2Sum / b.co2Cnt : null,
    co2Max: b.co2Max,
    iaqMean: b.iaqCnt ? b.iaqSum / b.iaqCnt : null,
    count: b.co2Cnt,
  }));
  const valid = hours.filter((x) => x.co2Mean !== null);
  const worstHour = valid.length ? valid.reduce((a, b) => (b.co2Mean > a.co2Mean ? b : a)) : null;
  const bestHour = valid.length ? valid.reduce((a, b) => (b.co2Mean < a.co2Mean ? b : a)) : null;
  return {
    hours,
    worstHour,
    bestHour,
    sampleCount: hourlyCo2Rows.filter((r) => Number.isFinite(r?.mean)).length,
  };
}

function computeNightAirScore(hourlyCo2Rows = [], hourlyTempRows = [], hourlyHumRows = [], nightWindow = null) {
  const nw = nightWindow || parseNightWindow(null);
  const groups = new Map();
  const ensure = (k) => {
    if (!groups.has(k)) groups.set(k, { key: k, co2: [], co2Max: [], t: [], rh: [] });
    return groups.get(k);
  };
  hourlyCo2Rows.forEach((r) => {
    if (!r || !r.start) return;
    const dt = new Date(r.start);
    if (!nw.isDateInNight(dt)) return;
    const g = ensure(nw.nightKeyOf(dt));
    if (Number.isFinite(r.mean)) g.co2.push(r.mean);
    if (Number.isFinite(r.max)) g.co2Max.push(r.max);
    else if (Number.isFinite(r.mean)) g.co2Max.push(r.mean);
  });
  hourlyTempRows.forEach((r) => {
    if (!r || !r.start || !Number.isFinite(r.mean)) return;
    const dt = new Date(r.start);
    if (!nw.isDateInNight(dt)) return;
    ensure(nw.nightKeyOf(dt)).t.push(r.mean);
  });
  hourlyHumRows.forEach((r) => {
    if (!r || !r.start || !Number.isFinite(r.mean)) return;
    const dt = new Date(r.start);
    if (!nw.isDateInNight(dt)) return;
    ensure(nw.nightKeyOf(dt)).rh.push(r.mean);
  });
  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);
  const nights = Array.from(groups.values())
    .filter((g) => g.co2.length > 0)
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((g) => {
      const n = g.co2.length;
      const pctOk = g.co2.filter((v) => v < 1000).length / n;
      const pctHi = g.co2.filter((v) => v >= 1400).length / n;
      const maxCo2 = g.co2Max.length ? Math.max(...g.co2Max) : Math.max(...g.co2);
      const peakPenalty = Math.min(30, Math.max(0, (maxCo2 - 900) / 25));
      const score = Math.round(Math.max(0, Math.min(100, pctOk * 50 + (1 - pctHi) * 20 + (30 - peakPenalty))));
      return {
        key: g.key,
        score,
        avgCo2: avg(g.co2),
        maxCo2,
        pctOk: Math.round(pctOk * 100),
        pctHi: Math.round(pctHi * 100),
        avgT: avg(g.t),
        avgRH: avg(g.rh),
        hours: n,
      };
    });
  const substantial = nights.filter((x) => x.hours >= 3);
  const lastNight = substantial.length ? substantial[substantial.length - 1] : (nights.length ? nights[nights.length - 1] : null);
  const scoreBase = substantial.length ? substantial : nights;
  const avgScore = scoreBase.length ? Math.round(avg(scoreBase.map((x) => x.score))) : null;
  return { lastNight, avgScore, nightsCount: nights.length, windowLabel: nw.label, nights };
}

function evaluateCo2Drift(hourlyCo2Rows = []) {
  const pts = hourlyCo2Rows
    .map((r) => (Number.isFinite(r?.min) ? r.min : Number.isFinite(r?.mean) ? r.mean : null))
    .filter((v) => v !== null);
  if (pts.length < 24) {
    return { status: "insufficient", label: "Zbieranie danych (<24h)", color: "#94a3b8", minCo2: pts.length ? Math.min(...pts) : null };
  }
  const minCo2 = Math.min(...pts);
  if (minCo2 < 390) {
    return { status: "low", label: `Dryf ujemny? (min ${Math.round(minCo2)} ppm)`, color: "#f87171", minCo2 };
  }
  if (pts.length >= 72 && minCo2 > 580) {
    return { status: "high", label: `Wysokie min (${Math.round(minCo2)} ppm) — rozważ FRC`, color: "#fbbf24", minCo2 };
  }
  return { status: "ok", label: `Stabilny (min ${Math.round(minCo2)} ppm)`, color: "#34d399", minCo2 };
}

function evaluateThermalComfort(tempC, rhPct, dewC = null) {
  if (!Number.isFinite(tempC) || !Number.isFinite(rhPct)) {
    return { label: "Brak danych", color: "#94a3b8", hint: "Oczekiwanie na SCD41" };
  }
  const dew = Number.isFinite(dewC) ? dewC : calcDewPointC(tempC, rhPct);
  if (Number.isFinite(dew) && tempC - dew <= 2.0) {
    return { label: "Ryzyko kondensacji", color: "#f87171", hint: `Δ do punktu rosy ${(tempC - dew).toFixed(1)} °C` };
  }
  if (rhPct < 35) {
    return { label: "Zbyt sucho", color: "#fbbf24", hint: "Zalecane nawilżanie powietrza" };
  }
  if (rhPct > 65) {
    return { label: "Zbyt wilgotno", color: "#60a5fa", hint: "Rozważ intensywniejsze wietrzenie" };
  }
  if (tempC < 19) {
    return { label: "Chłodno", color: "#38bdf8", hint: "Poniżej typowej strefy komfortu" };
  }
  if (tempC > 25) {
    return { label: "Ciepło", color: "#fb923c", hint: "Powyżej typowej strefy komfortu" };
  }
  return { label: "Optymalnie", color: "#34d399", hint: "Komfortowa temperatura i wilgotność" };
}

function evaluateCo2Zone(co2) {
  if (!Number.isFinite(co2)) {
    return { severity: 0, label: "Brak odczytu", hint: "Oczekiwanie na SCD41", color: "#94a3b8", glow: "rgba(148,163,184,0.14)", border: "rgba(255,255,255,0.12)" };
  }
  if (co2 >= 1400) {
    return { severity: 3, label: "Wysokie — wietrz!", hint: "Pilnie przewietrz lub uruchom Boost LWZ", color: "#f87171", glow: "rgba(248,113,113,0.22)", border: "rgba(248,113,113,0.58)" };
  }
  if (co2 >= 1000) {
    return { severity: 2, label: "Umiarkowane", hint: "Rozważ wietrzenie lub wyższy bieg LWZ", color: "#fbbf24", glow: "rgba(251,191,36,0.20)", border: "rgba(251,191,36,0.52)" };
  }
  return { severity: 1, label: "Świeże powietrze", hint: "Poziom CO₂ w strefie komfortu", color: "#34d399", glow: "rgba(52,211,153,0.16)", border: "rgba(52,211,153,0.34)" };
}

function evaluateIaqZone(iaq) {
  if (!Number.isFinite(iaq)) {
    return { severity: 0, label: "Brak odczytu", hint: "Oczekiwanie na BME688", color: "#94a3b8", glow: "rgba(148,163,184,0.14)", border: "rgba(255,255,255,0.12)" };
  }
  if (iaq > 150) {
    return { severity: 3, label: "Zanieczyszczone", hint: "Podwyższone związki lotne VOC", color: "#f87171", glow: "rgba(248,113,113,0.22)", border: "rgba(248,113,113,0.58)" };
  }
  if (iaq > 100) {
    return { severity: 2, label: "Lekko zaniecz.", hint: "Umiarkowane VOC — rozważ wietrzenie", color: "#fbbf24", glow: "rgba(251,191,36,0.20)", border: "rgba(251,191,36,0.52)" };
  }
  if (iaq > 50) {
    return { severity: 1, label: "Dobre", hint: "Niski poziom VOC (BSEC2)", color: "#2dd4bf", glow: "rgba(45,212,191,0.16)", border: "rgba(45,212,191,0.36)" };
  }
  return { severity: 1, label: "Doskonałe", hint: "Bardzo czyste powietrze (BSEC2)", color: "#34d399", glow: "rgba(52,211,153,0.16)", border: "rgba(52,211,153,0.34)" };
}

function evaluateBsecAccuracy(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (s === "calibrated") return { label: "Calibrated", color: "#34d399", ready: true, desc: "Pełna dokładność modelu IAQ / bVOC" };
  if (s === "calibrating") return { label: "Calibrating", color: "#38bdf8", ready: false, desc: "Zbieranie punktów odniesienia tła VOC" };
  if (s === "uncertain") return { label: "Uncertain", color: "#fbbf24", ready: false, desc: "Tło VOC jeszcze niepewne" };
  if (s === "stabilizing") return { label: "Stabilizing", color: "#94a3b8", ready: false, desc: "Wygrzewanie sensora po uruchomieniu" };
  return { label: raw && raw !== "—" ? String(raw) : "Brak danych", color: "#94a3b8", ready: false, desc: "Status BSEC2 niedostępny" };
}

function navigateRelativeView(path) {
  if (!path) return;
  const p = String(path).trim();
  if (p.startsWith("#") || p.startsWith("/")) {
    navigateTo(p);
    return;
  }
  const cur = window.location.pathname || "/";
  const parts = cur.split("/").filter(Boolean);
  if (parts.length >= 2) {
    parts[parts.length - 1] = p;
    navigateTo(`/${parts.join("/")}`);
  } else {
    navigateTo(`/${p}`);
  }
}

/* ============================================================================
 * CARD: custom:aurora-aeronode-hub-card
 * AeroNode S3 (SCD41 + BME688 BSEC2) 2.5D Air Quality Hub + Stiebel LWZ Bridge
 * ============================================================================ */
class AuroraAeronodeHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._entities = defaultAeronodeEntities();
    this._lwzCache = {};
    this._rendered = false;
  }

  static getConfigElement() {
    return document.createElement("aurora-aeronode-hub-card-editor");
  }

  static getStubConfig() {
    return {
      title: "AeroNode S3 · Jakość Powietrza",
      entity_prefix: "aeronode_s3_",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#aeronode-rekuperacja",
      stats_path: "aeronode-statystyki",
      diag_path: "aeronode-diagnostyka",
      show_header: true,
      show_lwz_bridge: true,
    };
  }

  setConfig(config) {
    this._config = {
      title: "AeroNode S3 · Jakość Powietrza",
      entity_prefix: "aeronode_s3_",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#aeronode-rekuperacja",
      stats_path: "aeronode-statystyki",
      diag_path: "aeronode-diagnostyka",
      show_header: true,
      show_lwz_bridge: true,
      entities: {},
      ...config,
    };
    this._entities = {
      ...defaultAeronodeEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._update();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._update();
  }

  getCardSize() {
    return 7;
  }

  _renderSkeleton() {
    this._rendered = true;
    const showHeader = this._config.show_header !== false;
    const showLwz = this._config.show_lwz_bridge !== false;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        ha-card {
          --ambient-glow: rgba(52, 211, 153, 0.16);
          --stage-border: rgba(52, 211, 153, 0.34);
          background:
            radial-gradient(620px 300px at 18% 0%, var(--ambient-glow), transparent 65%),
            radial-gradient(480px 260px at 88% 12%, rgba(56, 189, 248, 0.11), transparent 65%),
            linear-gradient(165deg, #080d18 0%, #0d1526 100%) !important;
          border: 1px solid var(--stage-border) !important;
          border-radius: 26px !important;
          box-shadow: 0 22px 55px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.09) !important;
          padding: 18px 20px;
          color: #f8fafc;
          overflow: hidden;
          transition: border-color 0.45s ease;
        }
        .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
        .head-left { min-width: 190px; }
        .title { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; margin: 0; color: #f8fafc; display: flex; align-items: center; gap: 8px; }
        .dot-live { width: 9px; height: 9px; border-radius: 50%; background: #34d399; box-shadow: 0 0 12px #34d399; display: inline-block; flex-shrink: 0; }
        .sub { font-size: 12px; color: #94a3b8; margin-top: 3px; }
        .pills { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .pill {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border-radius: 999px;
          font-size: 11.5px; font-weight: 700; cursor: pointer; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(15, 23, 42, 0.78); color: #e2e8f0; transition: all 0.2s ease;
          font-variant-numeric: tabular-nums;
        }
        .pill:hover { background: rgba(30, 41, 59, 0.92); border-color: rgba(255,255,255,0.24); }
        .pill-accent { border-color: rgba(56,189,248,0.42); color: #7dd3fc; background: rgba(56,189,248,0.12); }

        .hero-stage {
          display: grid;
          grid-template-columns: ${showLwz ? "minmax(170px, 1fr) minmax(240px, 1.35fr) minmax(170px, 1fr)" : "1fr 1fr"};
          gap: 14px;
          align-items: center;
          padding: 14px;
          border-radius: 20px;
          background: linear-gradient(155deg, rgba(255,255,255,0.035), rgba(15,23,42,0.58));
          border: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 14px;
        }
        .gauge-card {
          display: flex; flex-direction: column; align-items: center; text-align: center; cursor: pointer;
          padding: 8px 6px; border-radius: 16px; transition: transform 0.18s ease, background 0.18s ease;
        }
        .gauge-card:hover { background: rgba(255,255,255,0.04); transform: translateY(-1px); }
        .gauge-svg { width: 146px; height: 146px; overflow: visible; }
        .g-label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; fill: #94a3b8; }
        .g-val { font-size: 30px; font-weight: 800; fill: #f8fafc; font-variant-numeric: tabular-nums; }
        .g-unit { font-size: 11.5px; font-weight: 600; fill: #94a3b8; }
        .g-sub-main { font-size: 12.5px; font-weight: 700; margin-top: -6px; }
        .g-sub-meta { font-size: 11px; color: #94a3b8; margin-top: 2px; font-variant-numeric: tabular-nums; }

        .bridge-box {
          display: ${showLwz ? "flex" : "none"};
          flex-direction: column; align-items: center; justify-content: center;
          cursor: pointer; padding: 6px; border-radius: 16px; transition: background 0.18s ease;
        }
        .bridge-box:hover { background: rgba(255,255,255,0.035); }
        .bridge-svg { width: 100%; max-width: 310px; height: auto; display: block; }
        .flow-line { stroke-dasharray: 8 10; opacity: 0.22; }
        .flow-line.active { opacity: 0.92; animation: flowDash 1.25s linear infinite; }
        @keyframes flowDash { from { stroke-dashoffset: 36; } to { stroke-dashoffset: 0; } }
        .fan-rotor { transform-origin: 222px 62px; animation: spinRotor var(--spin, 2s) linear infinite; }
        .fan-rotor.stopped { animation: none; opacity: 0.45; }
        @keyframes spinRotor { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .led-pulse { animation: ledBreath 2.6s ease-in-out infinite; }
        @keyframes ledBreath { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } }
        .bridge-meta {
          display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 12px;
          font-size: 11px; color: #cbd5e1; margin-top: 4px; font-variant-numeric: tabular-nums;
        }
        .badge-inline { padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 800; letter-spacing: 0.04em; border: 1px solid rgba(255,255,255,0.14); }
        .hidden { display: none !important; }

        .climate-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
          gap: 10px;
          margin-bottom: 14px;
        }
        .mini-tile {
          background: linear-gradient(155deg, rgba(255,255,255,0.045), rgba(15,23,42,0.72));
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 11px 12px;
          cursor: pointer;
          transition: transform 0.16s ease, border-color 0.2s ease;
        }
        .mini-tile:hover { transform: translateY(-1px); border-color: rgba(255,255,255,0.20); }
        .m-lbl { font-size: 11px; color: #94a3b8; font-weight: 600; }
        .m-val { font-size: 18px; font-weight: 800; margin-top: 3px; font-variant-numeric: tabular-nums; color: #f8fafc; }
        .m-sub { font-size: 10.5px; color: #94a3b8; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        .dock {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 9px;
        }
        .dock-btn {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 10px 12px; border-radius: 14px; cursor: pointer;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(15, 23, 42, 0.80);
          color: #e2e8f0; font-size: 12px; font-weight: 700;
          transition: all 0.2s ease;
        }
        .dock-btn:hover { background: rgba(30, 41, 59, 0.96); border-color: rgba(255,255,255,0.24); }
        .dock-btn.on { background: rgba(45, 212, 191, 0.18); border-color: rgba(45, 212, 191, 0.48); color: #5eead4; }
        .dock-btn.boost-on { background: rgba(251, 191, 36, 0.20); border-color: rgba(251, 191, 36, 0.56); color: #fde68a; }

        .smart-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin-bottom: 12px;
        }
        .s-chip {
          display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
          padding: 8px 11px; border-radius: 13px; cursor: pointer; text-align: left;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(15, 23, 42, 0.68); color: #e2e8f0;
          transition: border-color 0.2s ease, background 0.2s ease;
          min-width: 0;
        }
        .s-chip:hover { border-color: rgba(255,255,255,0.22); background: rgba(30, 41, 59, 0.85); }
        .s-lbl { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #94a3b8; }
        .s-val { font-size: 11.5px; font-weight: 700; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; font-variant-numeric: tabular-nums; }

        @media (max-width: 720px) {
          ha-card { padding: 14px; border-radius: 22px !important; }
          .hero-stage { grid-template-columns: 1fr 1fr; padding: 10px 8px; gap: 8px; }
          .bridge-box { grid-column: 1 / -1; order: 3; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 10px; }
          .gauge-svg { width: 128px; height: 128px; }
          .g-val { font-size: 26px; }
          .climate-grid { grid-template-columns: repeat(2, 1fr); }
          .smart-strip { grid-template-columns: 1fr; }
          .dock { grid-template-columns: repeat(2, 1fr); }
        }
      </style>

      <ha-card id="card">
        ${showHeader ? `
        <div class="head">
          <div class="head-left">
            <h2 class="title"><span class="dot-live" id="status-dot"></span><span id="card-title"></span></h2>
            <div class="sub" id="card-sub">Oczekiwanie na odczyty z czujnika SCD41 / BME688…</div>
          </div>
          <div class="pills">
            <button class="pill" id="pill-loc" type="button">📍 <span id="loc-txt">Mobilny</span></button>
            <button class="pill" id="pill-bsec" type="button">BSEC2: <span id="bsec-txt">—</span></button>
            <button class="pill pill-accent" id="pill-lwz" type="button">⚙ Rekuperacja</button>
          </div>
        </div>` : ""}

        <div class="hero-stage">
          <div class="gauge-card" id="box-co2">
            <svg class="gauge-svg" viewBox="0 0 136 136">
              <g transform="rotate(-225 68 68)">
                <circle cx="68" cy="68" r="54" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10" stroke-linecap="round" stroke-dasharray="254.5 339.3" />
                <circle id="arc-co2" cx="68" cy="68" r="54" fill="none" stroke="#34d399" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 339.3" style="transition: stroke-dasharray 0.5s ease, stroke 0.4s ease;" />
              </g>
              <text x="68" y="45" text-anchor="middle" class="g-label">CO₂ · SCD41</text>
              <text x="68" y="76" text-anchor="middle" class="g-val" id="val-co2">—</text>
              <text x="68" y="96" text-anchor="middle" class="g-unit">ppm (NDIR)</text>
              <text x="68" y="122" text-anchor="middle" class="g-unit" font-size="9.5" opacity="0.65">400 – 2000</text>
            </svg>
            <div class="g-sub-main" id="sub-co2-label" style="color:#94a3b8">—</div>
            <div class="g-sub-meta" id="sub-co2-rate">Tempo: —</div>
          </div>

          <div class="bridge-box" id="box-lwz">
            <svg class="bridge-svg" viewBox="0 0 280 124">
              <defs>
                <linearGradient id="puckGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#1e293b"/>
                  <stop offset="100%" stop-color="#0b1120"/>
                </linearGradient>
                <linearGradient id="lwzGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#162033"/>
                  <stop offset="100%" stop-color="#0a101d"/>
                </linearGradient>
              </defs>

              <!-- Airflow bridge ribbons -->
              <path id="flow-top" class="flow-line" d="M 88 50 C 122 30, 152 30, 186 50" fill="none" stroke="#34d399" stroke-width="3.2" stroke-linecap="round"/>
              <path id="flow-bot" class="flow-line" d="M 186 74 C 152 94, 122 94, 88 74" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>

              <!-- AeroNode S3 matte puck (no display) -->
              <g>
                <rect x="24" y="34" width="64" height="56" rx="18" fill="url(#puckGrad)" stroke="rgba(255,255,255,0.16)" stroke-width="1.3"/>
                <rect id="puck-led" class="led-pulse" x="38" y="42" width="36" height="4" rx="2" fill="#34d399"/>
                <!-- Subtle air intake louver slots -->
                <rect x="37" y="54" width="38" height="2.4" rx="1.2" fill="rgba(148,163,184,0.34)"/>
                <rect x="37" y="61" width="38" height="2.4" rx="1.2" fill="rgba(148,163,184,0.34)"/>
                <rect x="37" y="68" width="38" height="2.4" rx="1.2" fill="rgba(148,163,184,0.34)"/>
                <text x="56" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">AeroNode S3</text>
                <text x="56" y="118" text-anchor="middle" font-size="8.2" fill="#64748b">SCD41 + BME688</text>
              </g>

              <!-- Stiebel LWZ 8 CS Premium recuperation rotor module -->
              <g>
                <rect x="186" y="26" width="72" height="72" rx="16" fill="url(#lwzGrad)" stroke="rgba(56,189,248,0.28)" stroke-width="1.3"/>
                <circle cx="222" cy="62" r="21" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.30)" stroke-width="1.2"/>
                <g id="lwz-rotor" class="fan-rotor stopped">
                  <path d="M222 62 C214 52, 217 44, 224 44 C228 48, 226 55, 222 62 Z" fill="#38bdf8"/>
                  <path d="M222 62 C232 54, 240 57, 240 64 C236 68, 229 66, 222 62 Z" fill="#2dd4bf"/>
                  <path d="M222 62 C230 72, 227 80, 220 80 C216 76, 218 69, 222 62 Z" fill="#38bdf8"/>
                  <path d="M222 62 C212 70, 204 67, 204 60 C208 56, 215 58, 222 62 Z" fill="#2dd4bf"/>
                </g>
                <circle cx="222" cy="62" r="4" fill="#e2e8f0"/>
                <text x="222" y="111" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">LWZ 8 CS</text>
                <text x="222" y="122" text-anchor="middle" font-size="8" fill="#64748b" id="svg-lwz-stage">Bieg D/N: —</text>
              </g>
            </svg>
            <div class="bridge-meta">
              <span id="lwz-flow-txt">Przepływ: —</span>
              <span id="lwz-filter-badge" class="badge-inline" style="color:#34d399;border-color:rgba(52,211,153,0.35)">Filtry OK</span>
              <span id="lwz-boost-badge" class="badge-inline hidden" style="color:#fde68a;border-color:rgba(251,191,36,0.55);background:rgba(251,191,36,0.14)">BOOST</span>
            </div>
          </div>

          <div class="gauge-card" id="box-iaq">
            <svg class="gauge-svg" viewBox="0 0 136 136">
              <g transform="rotate(-225 68 68)">
                <circle cx="68" cy="68" r="54" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10" stroke-linecap="round" stroke-dasharray="254.5 339.3" />
                <circle id="arc-iaq" cx="68" cy="68" r="54" fill="none" stroke="#2dd4bf" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 339.3" style="transition: stroke-dasharray 0.5s ease, stroke 0.4s ease;" />
              </g>
              <text x="68" y="45" text-anchor="middle" class="g-label">IAQ · BSEC2</text>
              <text x="68" y="76" text-anchor="middle" class="g-val" id="val-iaq">—</text>
              <text x="68" y="96" text-anchor="middle" class="g-unit">/ 500</text>
              <text x="68" y="122" text-anchor="middle" class="g-unit" font-size="9.5" opacity="0.65">skala 0 – 300</text>
            </svg>
            <div class="g-sub-main" id="sub-iaq-label" style="color:#94a3b8">—</div>
            <div class="g-sub-meta" id="sub-iaq-meta">bVOC: —</div>
          </div>
        </div>

        <div class="climate-grid">
          <div class="mini-tile" id="tile-temp">
            <div class="m-lbl">Temperatura (SCD41)</div>
            <div class="m-val" id="m-temp" style="color:#fb923c">—</div>
            <div class="m-sub" id="m-temp-sub">Wywiew LWZ: —</div>
          </div>
          <div class="mini-tile" id="tile-hum">
            <div class="m-lbl">Wilgotność (SCD41)</div>
            <div class="m-val" id="m-hum" style="color:#38bdf8">—</div>
            <div class="m-sub" id="m-hum-sub">Wywiew LWZ: —</div>
          </div>
          <div class="mini-tile" id="tile-press">
            <div class="m-lbl">Ciśnienie (BME688)</div>
            <div class="m-val" id="m-press" style="color:#a5b4fc">—</div>
            <div class="m-sub" id="m-press-sub">Barometr hPa</div>
          </div>
          <div class="mini-tile" id="tile-bvoc">
            <div class="m-lbl">Ekwiwalent bVOC</div>
            <div class="m-val" id="m-bvoc" style="color:#2dd4bf">—</div>
            <div class="m-sub" id="m-bvoc-sub">BSEC2 (VOC)</div>
          </div>
          <div class="mini-tile" id="tile-dew">
            <div class="m-lbl">Punkt rosy</div>
            <div class="m-val" id="m-dew" style="color:#7dd3fc">—</div>
            <div class="m-sub" id="m-dew-sub">Wzór Magnusa</div>
          </div>
          <div class="mini-tile" id="tile-comfort">
            <div class="m-lbl">Komfort cieplny</div>
            <div class="m-val" id="m-comfort" style="font-size:15px;">—</div>
            <div class="m-sub" id="m-comfort-sub">SCD41 T + RH</div>
          </div>
        </div>

        <div class="smart-strip">
          <button class="s-chip" id="chip-source" type="button">
            <span class="s-lbl">Profil źródła (CO₂ / VOC)</span>
            <span class="s-val" id="val-chip-source">—</span>
          </button>
          <button class="s-chip" id="chip-master" type="button">
            <span class="s-lbl">Master AQ / Strefa</span>
            <span class="s-val" id="val-chip-master">—</span>
          </button>
          <button class="s-chip" id="chip-boost-today" type="button">
            <span class="s-lbl">Boost LWZ dziś</span>
            <span class="s-val" id="val-chip-boost-today">—</span>
          </button>
        </div>

        <div class="dock">
          <button class="dock-btn" id="btn-auto" type="button">🤖 Auto LWZ</button>
          <button class="dock-btn" id="btn-boost" type="button">💨 Boost 30 min</button>
          <button class="dock-btn" id="btn-stats" type="button">📊 Statystyki</button>
          <button class="dock-btn" id="btn-diag" type="button">🩺 Diagnostyka</button>
        </div>
      </ha-card>
    `;

    const bind = (id, fn) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.addEventListener("click", fn);
    };
    const e = this._entities;
    bind("box-co2", () => openMoreInfo(this, e.co2));
    bind("box-iaq", () => openMoreInfo(this, e.iaq));
    bind("box-lwz", () => navigateTo(this._config.popup_hash));
    bind("pill-loc", () => {
      if (this._hass?.states?.[e.location]) openMoreInfo(this, e.location);
      else navigateTo(this._config.popup_hash);
    });
    bind("pill-bsec", () => openMoreInfo(this, e.bsec_accuracy));
    bind("pill-lwz", () => navigateTo(this._config.popup_hash));
    bind("tile-temp", () => openMoreInfo(this, e.temperature));
    bind("tile-hum", () => openMoreInfo(this, e.humidity));
    bind("tile-press", () => openMoreInfo(this, e.pressure));
    bind("tile-bvoc", () => openMoreInfo(this, e.bvoc));
    bind("tile-dew", () => openMoreInfo(this, numState(this._hass, e.dew_point) !== null ? e.dew_point : e.humidity));
    bind("tile-comfort", () => openMoreInfo(this, strState(this._hass, e.comfort, "") !== "" ? e.comfort : e.temperature));
    bind("chip-source", () => openMoreInfo(this, this._hass?.states?.[e.aq_source] ? e.aq_source : e.iaq));
    bind("chip-master", () => navigateTo(this._config.popup_hash));
    bind("chip-boost-today", () => navigateTo(this._config.popup_hash));
    bind("btn-stats", () => navigateRelativeView(this._config.stats_path));
    bind("btn-diag", () => navigateRelativeView(this._config.diag_path));
    bind("btn-auto", () => {
      if (this._hass?.states?.[e.auto_vent]) {
        this._hass.callService("input_boolean", "toggle", { entity_id: e.auto_vent });
      } else {
        navigateTo(this._config.popup_hash);
      }
    });
    bind("btn-boost", () => {
      const active = boolState(this._hass, e.boost_active) || this._hass?.states?.[e.boost_timer]?.state === "active";
      if (active && this._hass?.states?.[e.boost_stop_script]) {
        this._hass.callService("script", "turn_on", { entity_id: e.boost_stop_script });
      } else if (!active && this._hass?.states?.[e.boost_script]) {
        this._hass.callService("script", "turn_on", { entity_id: e.boost_script });
      } else {
        navigateTo(this._config.popup_hash);
      }
    });
  }

  _update() {
    if (!this._hass) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const co2 = numState(h, e.co2);
    const co2Text = strState(h, e.co2_quality, "");
    const co2Rate = numState(h, e.co2_rate);
    const iaq = numState(h, e.iaq);
    const vocText = strState(h, e.voc_quality, "");
    const bvoc = numState(h, e.bvoc);
    const temp = numState(h, e.temperature);
    const hum = numState(h, e.humidity);
    const press = numState(h, e.pressure);
    const bsecRaw = strState(h, e.bsec_accuracy, "—");

    const co2Zone = evaluateCo2Zone(co2);
    const iaqZone = evaluateIaqZone(iaq);
    const bsec = evaluateBsecAccuracy(bsecRaw);
    const worst = iaqZone.severity > co2Zone.severity ? iaqZone : co2Zone;

    // Overall ambient styling
    const card = $("card");
    if (card) {
      card.style.setProperty("--ambient-glow", worst.glow);
      card.style.setProperty("--stage-border", worst.border);
    }
    if ($("card-title")) $("card-title").textContent = this._config.title;
    if ($("status-dot")) {
      $("status-dot").style.background = worst.color;
      $("status-dot").style.boxShadow = `0 0 12px ${worst.color}`;
    }
    if ($("card-sub")) $("card-sub").textContent = `${worst.label} · ${worst.hint}`;

    if ($("loc-txt")) {
      const loc = strState(h, e.location, "Czujnik mobilny");
      $("loc-txt").textContent = loc;
    }
    if ($("bsec-txt")) {
      $("bsec-txt").textContent = bsec.label;
      $("bsec-txt").style.color = bsec.color;
    }

    // CO2 radial gauge (400 - 2000 ppm)
    const co2Ratio = co2 === null ? 0 : Math.max(0, Math.min(1, (co2 - 400) / 1600));
    $("arc-co2").setAttribute("stroke-dasharray", `${(co2Ratio * 254.5).toFixed(1)} 339.3`);
    $("arc-co2").setAttribute("stroke", co2Zone.color);
    $("val-co2").textContent = co2 === null ? "—" : String(Math.round(co2));
    $("sub-co2-label").textContent = co2Text && co2Text !== "—" ? `${co2Text} · ${co2Zone.label}` : co2Zone.label;
    $("sub-co2-label").style.color = co2Zone.color;
    const startThr = numState(h, e.co2_start_thr) ?? 1000;
    const stopThr = numState(h, e.co2_stop_thr) ?? 850;
    const eta = calcCo2Eta(co2, co2Rate, startThr, 1400, stopThr);
    $("sub-co2-rate").textContent =
      co2Rate === null
        ? "Tempo: zainstaluj pakiet HA"
        : `Tempo: ${co2Rate >= 0 ? "+" : ""}${Math.round(co2Rate)} ppm/h${eta ? ` · ${eta.text}` : ""}`;

    // IAQ radial gauge (0 - 300 display range)
    const iaqRatio = iaq === null ? 0 : Math.max(0, Math.min(1, iaq / 300));
    $("arc-iaq").setAttribute("stroke-dasharray", `${(iaqRatio * 254.5).toFixed(1)} 339.3`);
    $("arc-iaq").setAttribute("stroke", iaqZone.color);
    $("val-iaq").textContent = iaq === null ? "—" : String(Math.round(iaq));
    $("sub-iaq-label").textContent = vocText && vocText !== "—" ? `${vocText} · ${iaqZone.label}` : iaqZone.label;
    $("sub-iaq-label").style.color = iaqZone.color;
    $("sub-iaq-meta").textContent = `bVOC: ${fmt(bvoc, 2, " ppm")}${bsec.ready ? "" : ` · ${bsec.label}`}`;

    // Puck LED
    const puckLed = $("puck-led");
    if (puckLed) puckLed.setAttribute("fill", worst.color);

    // LWZ 8 CS Premium Bridge
    const lwzTel = resolveLwzTelemetry(h, this._config.lwz_prefix, {}, this._lwzCache);
    const li = lwzTel.ids;
    const lwzSupFlow = numState(h, li.vent_flow_rate);
    const lwzExtFlow = numState(h, li.extract_flow_rate);
    const lwzExtT = numState(h, li.extract_air_temperature);
    const lwzExtRH = numState(h, li.extract_air_humidity);
    const fanDay = numState(h, li.fan_level_day);
    const fanNight = numState(h, li.fan_level_night);
    const fanLvl = fanDay ?? fanNight;
    const ventActive =
      boolState(h, li.ventilation) ||
      (lwzSupFlow !== null && lwzSupFlow > 0) ||
      (lwzExtFlow !== null && lwzExtFlow > 0) ||
      (fanLvl !== null && fanLvl > 0);
    const filterWarn = boolState(h, li.filter_vent) || boolState(h, li.filter_extract);
    const boostOn = boolState(h, e.boost_active) || h.states[e.boost_timer]?.state === "active";

    const flowTop = $("flow-top");
    const flowBot = $("flow-bot");
    if (flowTop) {
      flowTop.classList.toggle("active", ventActive);
      flowTop.setAttribute("stroke", boostOn ? "#fbbf24" : worst.color);
    }
    if (flowBot) {
      flowBot.classList.toggle("active", ventActive);
      flowBot.setAttribute("stroke", boostOn ? "#38bdf8" : "#38bdf8");
    }
    const rotor = $("lwz-rotor");
    if (rotor) {
      rotor.classList.toggle("stopped", !ventActive);
      const spin = boostOn || fanLvl >= 3 ? "0.75s" : fanLvl === 2 ? "1.35s" : fanLvl === 1 ? "2.4s" : "2.0s";
      rotor.style.setProperty("--spin", spin);
    }
    if ($("svg-lwz-stage")) {
      const stageLabel =
        fanDay !== null && (fanNight === null || Math.round(fanDay) === Math.round(fanNight))
          ? `Bieg: ${Math.round(fanDay)}`
          : fanDay === null && fanNight !== null
            ? `Bieg: ${Math.round(fanNight)}`
            : fanDay !== null && fanNight !== null
              ? `Bieg D/N: ${Math.round(fanDay)}/${Math.round(fanNight)}`
              : "Bieg: —";
      $("svg-lwz-stage").textContent = stageLabel;
    }
    if ($("lwz-flow-txt")) {
      const flowTxt =
        lwzSupFlow !== null || lwzExtFlow !== null
          ? `Naw/Wyw: ${fmt(lwzSupFlow, 0)}/${fmt(lwzExtFlow, 0)} m³/h`
          : "Stiebel LWZ 8 CS";
      $("lwz-flow-txt").textContent = flowTxt;
    }
    if ($("lwz-filter-badge")) {
      $("lwz-filter-badge").textContent = filterWarn ? "⚠ Filtry!" : "Filtry OK";
      $("lwz-filter-badge").style.color = filterWarn ? "#fbbf24" : "#34d399";
      $("lwz-filter-badge").style.borderColor = filterWarn ? "rgba(251,191,36,0.5)" : "rgba(52,211,153,0.35)";
    }
    if ($("lwz-boost-badge")) {
      $("lwz-boost-badge").classList.toggle("hidden", !boostOn);
    }

    // 6 Micro-climate tiles
    $("m-temp").textContent = fmt(temp, 1, " °C");
    $("m-temp-sub").textContent =
      lwzExtT !== null && temp !== null
        ? `LWZ: ${lwzExtT.toFixed(1)} °C (Δ ${(temp - lwzExtT) >= 0 ? "+" : ""}${(temp - lwzExtT).toFixed(1)})`
        : lwzExtT !== null
          ? `Wywiew LWZ: ${lwzExtT.toFixed(1)} °C`
          : "SCD41 główny";

    const ahEnt = numState(h, e.abs_humidity);
    const ah = ahEnt !== null ? ahEnt : calcAbsoluteHumidityGm3(temp, hum);
    const lwzAh = calcAbsoluteHumidityGm3(lwzExtT, lwzExtRH);
    $("m-hum").textContent = fmt(hum, 1, " %");
    if (ah !== null && lwzAh !== null) {
      const dah = ah - lwzAh;
      $("m-hum-sub").textContent = `AH ${ah.toFixed(1)} g/m³ · ΔLWZ ${dah >= 0 ? "+" : ""}${dah.toFixed(1)}`;
    } else if (ah !== null && lwzExtRH !== null && hum !== null) {
      $("m-hum-sub").textContent = `AH ${ah.toFixed(1)} g/m³ · LWZ ${lwzExtRH.toFixed(0)}%`;
    } else if (ah !== null) {
      $("m-hum-sub").textContent = `AH ${ah.toFixed(1)} g/m³`;
    } else {
      $("m-hum-sub").textContent = lwzExtRH !== null ? `Wywiew LWZ: ${lwzExtRH.toFixed(0)} %` : "SCD41 główny";
    }

    const pressTrendVal = numState(h, e.press_trend_3h);
    const pressTrend = evaluatePressureTrend(pressTrendVal);
    $("m-press").textContent = fmt(press, 1, " hPa");
    if ($("m-press-sub")) {
      $("m-press-sub").textContent = pressTrend.short;
      $("m-press-sub").style.color = pressTrend.color;
    }
    $("m-bvoc").textContent = fmt(bvoc, 2, " ppm");
    $("m-bvoc-sub").textContent = vocText && vocText !== "—" ? `VOC: ${vocText}` : "Bosch BSEC2";

    const dewEnt = numState(h, e.dew_point);
    const dew = dewEnt !== null ? dewEnt : calcDewPointC(temp, hum);
    $("m-dew").textContent = fmt(dew, 1, " °C");
    $("m-dew-sub").textContent = dew !== null && temp !== null ? `Zapas: ${(temp - dew).toFixed(1)} °C` : "Wzór Magnusa";

    const comfortInfo = evaluateThermalComfort(temp, hum, dew);
    const comfortEnt = strState(h, e.comfort, "");
    $("m-comfort").textContent = comfortEnt && comfortEnt !== "—" ? comfortEnt : comfortInfo.label;
    $("m-comfort").style.color = comfortInfo.color;
    $("m-comfort-sub").textContent = comfortInfo.hint;

    // Smart strip chips (Source / Master AQ / Boost today)
    const srcInfo = classifyAirQualitySource(co2, iaq, bvoc, bsec.ready);
    const srcEntTxt = strState(h, e.aq_source, "");
    if ($("val-chip-source")) {
      $("val-chip-source").textContent = srcEntTxt && srcEntTxt !== "—" ? srcEntTxt : srcInfo.label;
      $("val-chip-source").style.color = srcInfo.color;
    }
    if ($("val-chip-master")) {
      const mState = h.states[e.master_co2];
      const mVal = numState(h, e.master_co2);
      const mZone = mState?.attributes?.aktywna_strefa;
      const mSrc = mState?.attributes?.zrodlo_nazwa;
      if (mVal !== null) {
        const zShort = mZone ? String(mZone).replace(" (fallback)", "") : "Cały dom";
        $("val-chip-master").textContent = `${zShort} · ${Math.round(mVal)} ppm${mSrc ? ` (${mSrc})` : ""}`;
        $("val-chip-master").style.color = evaluateCo2Zone(mVal).color;
      } else {
        $("val-chip-master").textContent = "Wgraj pakiet HA (v2.5.0)";
        $("val-chip-master").style.color = "#94a3b8";
      }
    }
    if ($("val-chip-boost-today")) {
      const cycles = numState(h, e.boost_cycles_today);
      const hours = numState(h, e.boost_time_today);
      const maxCycles = numState(h, e.boost_max_cycles);
      const cooldownOn = h.states[e.boost_cooldown_timer]?.state === "active";
      if (cycles !== null || hours !== null) {
        const mins = hours !== null ? Math.round(hours * 60) : 0;
        const cNum = cycles !== null ? Math.round(cycles) : 0;
        const cTxt = maxCycles !== null ? `${cNum}/${Math.round(maxCycles)}×` : `${cNum}×`;
        const tTxt = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} min`;
        const capHit = cycles !== null && maxCycles !== null && cycles >= maxCycles;
        const tail = capHit ? " · Limit EEPROM" : cooldownOn ? " · Cooldown" : " na biegu 3";
        $("val-chip-boost-today").textContent = `${cTxt} · ${tTxt}${tail}`;
        $("val-chip-boost-today").style.color = capHit ? "#fb923c" : cooldownOn ? "#7dd3fc" : cNum > 0 ? "#fde68a" : "#94a3b8";
      } else {
        $("val-chip-boost-today").textContent = "Brak danych (history_stats)";
        $("val-chip-boost-today").style.color = "#94a3b8";
      }
    }

    // Dock states
    const autoOn = boolState(h, e.auto_vent);
    const btnAuto = $("btn-auto");
    if (btnAuto) {
      btnAuto.classList.toggle("on", autoOn);
      btnAuto.textContent = autoOn ? "🤖 Auto LWZ: WŁ" : "🤖 Auto LWZ: WYŁ";
    }
    const btnBoost = $("btn-boost");
    if (btnBoost) {
      btnBoost.classList.toggle("boost-on", boostOn);
      btnBoost.textContent = boostOn ? "⏹ Zatrzymaj Boost" : "💨 Boost LWZ 30 min";
    }
  }
}

/* Visual Editor for aurora-aeronode-hub-card */
class AuroraAeronodeHubCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:10px;padding:8px 0;">
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Tytuł karty</span>
          <input id="title" type="text" value="${this._config.title || "AeroNode S3 · Jakość Powietrza"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Prefix encji AeroNode S3</span>
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "aeronode_s3_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Prefix encji Stiebel LWZ</span>
          <input id="lwz_prefix" type="text" value="${this._config.lwz_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Hash pop-upu rekuperacji</span>
          <input id="popup_hash" type="text" value="${this._config.popup_hash || "#aeronode-rekuperacja"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Ścieżka zakładki Statystyki</span>
          <input id="stats_path" type="text" value="${this._config.stats_path || "aeronode-statystyki"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Ścieżka zakładki Diagnostyka</span>
          <input id="diag_path" type="text" value="${this._config.diag_path || "aeronode-diagnostyka"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
      </div>
    `;
    ["title", "entity_prefix", "lwz_prefix", "popup_hash", "stats_path", "diag_path"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * CARD: custom:aurora-aeronode-analytics-card
 * Multi-period CO2 / IAQ / Micro-climate Analytics via HA Recorder
 * ============================================================================ */
class AuroraAeronodeAnalyticsCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._period = "week";
    this._lastFetch = 0;
    this._lastHourlyFetch = 0;
    this._hourly7d = null;
    this._lastNightSig = "";
    this._rendered = false;
    this._entities = defaultAeronodeEntities();
    this._lwzCache = {};
    this._lastVentText = "—";
    this._lastVentColor = "#94a3b8";
  }

  static getConfigElement() {
    return document.createElement("aurora-aeronode-analytics-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Statystyki Jakości Powietrza (AeroNode S3)",
      entity_prefix: "aeronode_s3_",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      default_period: "week",
    };
  }

  setConfig(config) {
    this._config = {
      title: "Statystyki Jakości Powietrza (AeroNode S3)",
      entity_prefix: "aeronode_s3_",
      lwz_prefix: "kotlownia_stiebel_eltron_lwz_x04_sol_",
      popup_hash: "#aeronode-rekuperacja",
      default_period: "week",
      entities: {},
      ...config,
    };
    this._period = this._config.default_period || "week";
    this._entities = {
      ...defaultAeronodeEntities(this._config.entity_prefix),
      ...(this._config.entities || {}),
    };
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._refreshPeriod();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateLiveInsights();
    if (first || Date.now() - this._lastFetch > 300000) {
      this._refreshPeriod();
    }
  }

  getCardSize() {
    return 11;
  }

  _esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _renderSkeleton() {
    this._rendered = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        ha-card {
          background:
            radial-gradient(560px 260px at 14% 0%, rgba(52,211,153,0.12), transparent 65%),
            radial-gradient(480px 260px at 88% 0%, rgba(56,189,248,0.10), transparent 65%),
            linear-gradient(165deg, #080d18 0%, #0d1526 100%) !important;
          border: 1px solid rgba(255,255,255,0.09) !important;
          border-radius: 26px !important;
          box-shadow: 0 20px 55px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.09) !important;
          padding: 18px;
          color: #f8fafc;
        }
        .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
        .title { font-size: 16px; font-weight: 800; margin: 0; color: #fff; }
        .sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }
        .tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 14px; background: rgba(15,23,42,0.9); border: 1px solid rgba(255,255,255,0.1); }
        .tab {
          cursor: pointer; border: 1px solid transparent; background: transparent; color: #cbd5e1;
          font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 10px; transition: all 0.2s;
        }
        .tab.active { background: rgba(52,211,153,0.20); border-color: rgba(52,211,153,0.45); color: #6ee7b7; }
        .kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 16px; }
        .tile {
          background: linear-gradient(155deg, rgba(255,255,255,0.05), rgba(15,23,42,0.72));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 12px;
        }
        .tile.clickable { cursor: pointer; transition: border-color 0.2s; }
        .tile.clickable:hover { border-color: rgba(129,140,248,0.45); }
        .k-lbl { font-size: 11.5px; color: #94a3b8; font-weight: 600; }
        .k-val { font-size: 18px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
        .k-sub { font-size: 11px; color: #94a3b8; margin-top: 3px; font-variant-numeric: tabular-nums; }
        .zone-bar { display: flex; height: 7px; border-radius: 999px; overflow: hidden; background: rgba(255,255,255,0.08); margin-top: 7px; }
        .charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; margin-bottom: 14px; }
        .chart-box {
          background: linear-gradient(155deg, rgba(255,255,255,0.04), rgba(15,23,42,0.68));
          border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 14px;
        }
        .chart-box.full { margin-bottom: 14px; }
        .c-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; margin-bottom: 2px; }
        .c-title { font-size: 13px; font-weight: 700; color: #fff; margin: 0; }
        .c-badge { font-size: 11px; font-weight: 700; color: #7dd3fc; font-variant-numeric: tabular-nums; }
        .c-sub { font-size: 11px; color: #94a3b8; margin-bottom: 8px; }
        .svg-scroll { width: 100%; overflow-x: auto; }
        svg { width: 100%; min-width: 340px; height: auto; display: block; }
        .insights { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
        .ins-chip {
          background: rgba(15,23,42,0.82); border: 1px solid rgba(255,255,255,0.09);
          border-radius: 14px; padding: 10px 12px; font-size: 12px; min-width: 0;
        }
        .ins-chip strong { display: block; margin-top: 3px; font-size: 12.5px; line-height: 1.35; }
        .zone-panel {
          margin-top: 12px; padding: 13px 14px; border-radius: 16px;
          background: rgba(15,23,42,0.72); border: 1px solid rgba(56,189,248,0.22);
        }
        .zone-panel.hidden { display: none; }
        .zp-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 12px; margin-bottom: 10px; font-size: 12px; }
        .zp-head strong { color: #f8fafc; }
        .zp-meta { color: #94a3b8; font-size: 11px; }
        .zp-row { display: grid; grid-template-columns: 115px 1fr 130px; gap: 10px; align-items: center; margin-bottom: 7px; font-size: 11.5px; }
        .zp-row:last-child { margin-bottom: 0; }
        .zp-track { height: 8px; border-radius: 999px; background: rgba(255,255,255,0.07); overflow: hidden; }
        .zp-fill { height: 100%; border-radius: 999px; transition: width 0.4s ease; }
        .zp-val { text-align: right; color: #cbd5e1; font-variant-numeric: tabular-nums; white-space: nowrap; }
        @media (max-width: 900px) {
          .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .insights { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 560px) {
          .kpis { grid-template-columns: 1fr 1fr; }
          .insights { grid-template-columns: 1fr; }
          .zp-row { grid-template-columns: 95px 1fr 95px; gap: 6px; font-size: 11px; }
        }
      </style>

      <ha-card>
        <div class="head">
          <div>
            <h2 class="title" id="an-title"></h2>
            <div class="sub">Analityka CO₂, IAQ, profil dobowy 24h, jakość nocy, dryf SCD41 i strefy Master AQ (Recorder HA)</div>
          </div>
          <div class="tabs">
            <button class="tab" data-p="day">Dzień (24h)</button>
            <button class="tab" data-p="week">Tydzień (7d)</button>
            <button class="tab" data-p="month">Miesiąc (30d)</button>
            <button class="tab" data-p="year">Rok (12m)</button>
          </div>
        </div>

        <div class="kpis">
          <div class="tile">
            <div class="k-lbl">CO₂ Min / Śr / Max</div>
            <div class="k-val" id="an-co2" style="color:#34d399">—</div>
            <div class="k-sub" id="an-co2-sub">Średnia: —</div>
          </div>
          <div class="tile">
            <div class="k-lbl">IAQ Min / Śr / Max</div>
            <div class="k-val" id="an-iaq" style="color:#2dd4bf">—</div>
            <div class="k-sub" id="an-iaq-sub">Maks. bVOC: —</div>
          </div>
          <div class="tile">
            <div class="k-lbl">Strefy CO₂ (%)</div>
            <div class="k-val" id="an-zones" style="color:#6ee7b7;font-size:15px;">—</div>
            <div class="zone-bar">
              <div id="zb-ok" style="width:0%;background:#34d399;"></div>
              <div id="zb-mid" style="width:0%;background:#fbbf24;"></div>
              <div id="zb-hi" style="width:0%;background:#f87171;"></div>
            </div>
            <div class="k-sub" id="an-zones-sub">&lt;1000 / 1000–1399 / ≥1400 ppm</div>
          </div>
          <div class="tile clickable" id="tile-night-score" title="Kliknij, aby otworzyć ustawienia okna nocnego">
            <div class="k-lbl">Jakość nocy (Night Score)</div>
            <div class="k-val" id="an-night" style="color:#a5b4fc">—</div>
            <div class="k-sub" id="an-night-sub">Okno: —</div>
          </div>
          <div class="tile">
            <div class="k-lbl">Temp. &amp; Wilg. (AH)</div>
            <div class="k-val" id="an-temp" style="color:#fb923c">—</div>
            <div class="k-sub" id="an-temp-sub">Śr. RH: —</div>
          </div>
          <div class="tile">
            <div class="k-lbl">Ciśnienie &amp; Trend 3h</div>
            <div class="k-val" id="an-press" style="color:#a5b4fc">—</div>
            <div class="k-sub" id="an-press-sub">Amplituda: —</div>
          </div>
        </div>

        <div class="charts">
          <div class="chart-box">
            <h3 class="c-title" id="an-c1-title">Pasma CO₂ (Min / Śr / Max)</h3>
            <div class="c-sub">Pasma SCD41 (ppm) • Linie progowe: 1000 ppm (bursztyn) i 1400 ppm (czerwień)</div>
            <div class="svg-scroll"><svg id="svg-an-co2" viewBox="0 0 520 200"></svg></div>
          </div>
          <div class="chart-box">
            <h3 class="c-title" id="an-c2-title">Indeks IAQ (BSEC2) i Wilgotność (%)</h3>
            <div class="c-sub">Pasma IAQ (0–50 / 51–100 / 101–150 / &gt;150) • Przerywana linia: RH (%)</div>
            <div class="svg-scroll"><svg id="svg-an-iaq" viewBox="0 0 520 200"></svg></div>
          </div>
        </div>

        <div class="chart-box full">
          <div class="c-head">
            <h3 class="c-title">Profil dobowy 24h (00:00–23:00 · ostatnie 7 dni)</h3>
            <span class="c-badge" id="an-diurnal-badge">Oczekiwanie na dane…</span>
          </div>
          <div class="c-sub" id="an-diurnal-sub">Średni poziom CO₂ wg godziny doby (słupki) • Punkty: śr. IAQ • Zacienienie: aktywne okno nocne</div>
          <div class="svg-scroll"><svg id="svg-an-diurnal" viewBox="0 0 760 190"></svg></div>
        </div>

        <div class="insights">
          <div class="ins-chip"><span style="color:#94a3b8">Ocena wentylacji &amp; Źródło</span><strong id="ins-vent">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Boost LWZ dziś &amp; Skuteczność (EEPROM)</span><strong id="ins-boost">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">AeroNode vs Wywiew LWZ (AH g/m³)</span><strong id="ins-lwz-cmp">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Okno nocne &amp; Sen</span><strong id="ins-night">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Strażnik dryfu SCD41 (bez ASC)</span><strong id="ins-drift">—</strong></div>
          <div class="ins-chip"><span style="color:#94a3b8">Kondycja czujników &amp; Barometr</span><strong id="ins-health">—</strong></div>
        </div>

        <div class="zone-panel hidden" id="zone-ranking"></div>
      </ha-card>
    `;

    this.shadowRoot.getElementById("an-title").textContent = this._config.title;
    this.shadowRoot.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._period = btn.dataset.p;
        this._updateTabs();
        this._refreshPeriod();
      });
    });
    const nightTile = this.shadowRoot.getElementById("tile-night-score");
    if (nightTile) {
      nightTile.addEventListener("click", () => navigateTo(this._config.popup_hash || "#aeronode-rekuperacja"));
    }
    this._updateTabs();
  }

  _updateTabs() {
    this.shadowRoot.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.p === this._period);
    });
  }

  _renderNightAndDiurnal() {
    if (!this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    const e = this._entities;
    const nw = parseNightWindow(this._hass, e.night_start, e.night_end);
    this._lastNightSig = `${nw.startMin}-${nw.endMin}`;

    const hData = this._hourly7d || {};
    const co2H = hData[e.co2] || [];
    const iaqH = hData[e.iaq] || [];
    const tH = hData[e.temperature] || [];
    const rhH = hData[e.humidity] || [];

    // Night Air Score KPI + Insight
    const night = computeNightAirScore(co2H, tH, rhH, nw);
    if (night.lastNight) {
      const ln = night.lastNight;
      const col = ln.score >= 80 ? "#34d399" : ln.score >= 60 ? "#fbbf24" : "#f87171";
      $("an-night").textContent = `${ln.score} / 100`;
      $("an-night").style.color = col;
      $("an-night-sub").textContent = `${nw.label} · śr. 7n: ${night.avgScore ?? "—"} · max ${Math.round(ln.maxCo2)} ppm`;
      const trInfo = ln.avgT !== null && ln.avgRH !== null ? ` · ${ln.avgT.toFixed(1)}°C / ${Math.round(ln.avgRH)}%` : "";
      $("ins-night").textContent = `Ostatnia noc (${nw.label}): ${ln.score}/100 (${ln.pctOk}% <1000 ppm)${trInfo}`;
      $("ins-night").style.color = col;
    } else {
      $("an-night").textContent = "—";
      $("an-night").style.color = "#94a3b8";
      $("an-night-sub").textContent = `Okno: ${nw.label} (brak danych 7d)`;
      $("ins-night").textContent = `Okno ${nw.label} — oczekiwanie na dane nocne z Recordera`;
      $("ins-night").style.color = "#94a3b8";
    }

    // Drift Guard
    const drift = evaluateCo2Drift(co2H);
    $("ins-drift").textContent = drift.label;
    $("ins-drift").style.color = drift.color;

    // 24h Diurnal Profile SVG
    const profile = computeDiurnalProfile(co2H, iaqH);
    const sub = $("an-diurnal-sub");
    if (sub) {
      sub.textContent = `Średni poziom CO₂ wg godziny doby (słupki) • Punkty: śr. IAQ • Zacienienie: okno nocne ${nw.label}`;
    }
    const badge = $("an-diurnal-badge");
    if (profile.worstHour && profile.bestHour) {
      badge.textContent = `Szczyt: ${String(profile.worstHour.hour).padStart(2, "0")}:00 (${Math.round(profile.worstHour.co2Mean)} ppm) · Najświeżej: ${String(profile.bestHour.hour).padStart(2, "0")}:00 (${Math.round(profile.bestHour.co2Mean)} ppm)`;
      badge.style.color = evaluateCo2Zone(profile.worstHour.co2Mean).color;
    } else {
      badge.textContent = "Brak godzinowych danych 7d";
      badge.style.color = "#94a3b8";
    }
    this._drawDiurnalChart(profile, nw);
  }

  _updateLiveInsights() {
    if (!this._hass) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const co2 = numState(h, e.co2);
    const iaq = numState(h, e.iaq);
    const bvoc = numState(h, e.bvoc);
    const temp = numState(h, e.temperature);
    const hum = numState(h, e.humidity);
    const dewEnt = numState(h, e.dew_point);
    const dew = dewEnt !== null ? dewEnt : calcDewPointC(temp, hum);
    const ahEnt = numState(h, e.abs_humidity);
    const ah = ahEnt !== null ? ahEnt : calcAbsoluteHumidityGm3(temp, hum);

    const bsec = evaluateBsecAccuracy(strState(h, e.bsec_accuracy, "—"));
    const srcInfo = classifyAirQualitySource(co2, iaq, bvoc, bsec.ready);
    const ventBase = this._lastVentText !== "—" ? this._lastVentText : "Brak statystyk okresu";
    $("ins-vent").textContent = `${ventBase} · Źródło: ${srcInfo.shortLabel}`;
    $("ins-vent").style.color = this._lastVentText !== "—" ? this._lastVentColor : srcInfo.color;

    // Boost today & last report
    const cycles = numState(h, e.boost_cycles_today);
    const hours = numState(h, e.boost_time_today);
    const maxCycles = numState(h, e.boost_max_cycles);
    const cooldownOn = h.states[e.boost_cooldown_timer]?.state === "active";
    const report = strState(h, e.boost_last_report, "");
    const eff = numState(h, e.boost_last_eff);
    if (cycles !== null || hours !== null || (report && report !== "—")) {
      const mins = hours !== null ? Math.round(hours * 60) : 0;
      const tTxt = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} min`;
      const cNum = cycles !== null ? Math.round(cycles) : 0;
      const cTxt = maxCycles !== null ? `${cNum}/${Math.round(maxCycles)}×` : `${cNum}×`;
      const capHit = cycles !== null && maxCycles !== null && cycles >= maxCycles;
      const guardTxt = capHit ? " · Limit EEPROM" : cooldownOn ? " · Cooldown" : "";
      const tail = report && report !== "—" ? ` · ${report}` : eff !== null ? ` · ${eff.toFixed(1)} ppm/min` : "";
      $("ins-boost").textContent = `Dziś: ${cTxt} / ${tTxt}${guardTxt}${tail}`;
      $("ins-boost").style.color = capHit ? "#fb923c" : cooldownOn ? "#7dd3fc" : cNum > 0 ? "#fde68a" : "#7dd3fc";
    } else {
      $("ins-boost").textContent = "Wgraj pakiet HA v2.5.1 (history_stats)";
      $("ins-boost").style.color = "#94a3b8";
    }

    // AeroNode vs Extract LWZ (ΔT, ΔRH, AH g/m³)
    const lwzTel = resolveLwzTelemetry(h, this._config.lwz_prefix, {}, this._lwzCache);
    const lwzT = numState(h, lwzTel.ids.extract_air_temperature);
    const lwzRH = numState(h, lwzTel.ids.extract_air_humidity);
    const lwzAh = calcAbsoluteHumidityGm3(lwzT, lwzRH);
    if (temp !== null && lwzT !== null) {
      const dt = temp - lwzT;
      const drh = hum !== null && lwzRH !== null ? hum - lwzRH : null;
      const ahTxt = ah !== null && lwzAh !== null ? ` · ΔAH ${(ah - lwzAh) >= 0 ? "+" : ""}${(ah - lwzAh).toFixed(1)} g/m³` : ah !== null ? ` · AH ${ah.toFixed(1)} g/m³` : "";
      $("ins-lwz-cmp").textContent = `ΔT ${dt >= 0 ? "+" : ""}${dt.toFixed(1)} °C${drh !== null ? ` · ΔRH ${drh >= 0 ? "+" : ""}${drh.toFixed(0)} pp` : ""}${ahTxt}`;
      $("ins-lwz-cmp").style.color = Math.abs(dt) >= 2 ? "#fbbf24" : "#7dd3fc";
    } else if (ah !== null) {
      const dpTxt = dew !== null ? ` · DP ${dew.toFixed(1)} °C` : "";
      $("ins-lwz-cmp").textContent = `AH ${ah.toFixed(1)} g/m³${dpTxt} (brak wywiewu LWZ)`;
      $("ins-lwz-cmp").style.color = "#94a3b8";
    } else {
      $("ins-lwz-cmp").textContent = "Brak odczytu wywiewu LWZ";
      $("ins-lwz-cmp").style.color = "#94a3b8";
    }

    // Health + Barometer 3h
    const tempBme = numState(h, e.temp_bme);
    const rssi = numState(h, e.wifi_signal);
    const pTrend = evaluatePressureTrend(numState(h, e.press_trend_3h));
    const heaterDelta = temp !== null && tempBme !== null ? ` · Δgrz ${(tempBme - temp) >= 0 ? "+" : ""}${(tempBme - temp).toFixed(1)}°` : "";
    const wifiTxt = rssi !== null ? ` · ${Math.round(rssi)} dBm` : "";
    const baroTxt = numState(h, e.press_trend_3h) !== null ? ` · ${pTrend.arrow} ${numState(h, e.press_trend_3h).toFixed(1)} hPa/3h` : "";
    $("ins-health").textContent = `BSEC2: ${bsec.label}${heaterDelta}${wifiTxt}${baroTxt}`;
    $("ins-health").style.color = bsec.color;

    // Reactive re-render of Night Air Score & diurnal shading if user edited night window hours
    const nw = parseNightWindow(h, e.night_start, e.night_end);
    const sig = `${nw.startMin}-${nw.endMin}`;
    if (sig !== this._lastNightSig) {
      this._renderNightAndDiurnal();
    }

    // Zone ranking panel
    const zp = $("zone-ranking");
    const mObj = h.states[e.master_co2];
    const details = mObj?.attributes?.szczegoly_stref;
    if (zp && details && typeof details === "object") {
      const activeZone = mObj.attributes.aktywna_strefa || "Cały dom";
      const strategy = mObj.attributes.strategia || "Najgorszy wynik (MAX)";
      const srcName = mObj.attributes.zrodlo_nazwa || "—";
      const zoneNames = ["Strefa dzienna", "Strefa pracy", "Strefa snu"];
      const rowsHtml = zoneNames
        .map((zn) => {
          const info = details[zn];
          const has = info && Number(info.count) > 0 && Number.isFinite(Number(info.max));
          const val = has ? (String(strategy).includes("AVG") ? Number(info.avg) : Number(info.max)) : null;
          const pct = val !== null ? Math.max(4, Math.min(100, ((val - 400) / 1400) * 100)) : 0;
          const col = val !== null ? evaluateCo2Zone(val).color : "#475569";
          const isActive = String(activeZone).startsWith(zn);
          return `
            <div class="zp-row">
              <span style="color:${isActive ? "#6ee7b7" : "#cbd5e1"};font-weight:${isActive ? "800" : "600"};">${isActive ? "● " : ""}${this._esc(zn)}</span>
              <div class="zp-track"><div class="zp-fill" style="width:${pct.toFixed(1)}%;background:${col};"></div></div>
              <span class="zp-val">${has ? `${Math.round(val)} ppm (${info.count} czuj.)` : "brak czujnika"}</span>
            </div>`;
        })
        .join("");
      zp.innerHTML = `
        <div class="zp-head">
          <strong>Ranking stref Master AQ — sterowanie LWZ</strong>
          <span class="zp-meta">Aktywna: ${this._esc(activeZone)} · ${this._esc(strategy)} · Źródło: ${this._esc(srcName)}</span>
        </div>
        ${rowsHtml}`;
      zp.classList.remove("hidden");
    } else if (zp) {
      zp.classList.add("hidden");
    }
  }

  async _refreshPeriod() {
    if (!this._hass || !this._hass.callWS) return;
    this._lastFetch = Date.now();
    const e = this._entities;
    const now = new Date();
    const cfg = {
      day:   { ms: 24 * 3600e3,       wsPeriod: "hour",  title: "Pasma CO₂ — Ostatnie 24h" },
      week:  { ms: 7 * 24 * 3600e3,   wsPeriod: "day",   title: "Pasma CO₂ — Ostatnie 7 dni" },
      month: { ms: 30 * 24 * 3600e3,  wsPeriod: "day",   title: "Pasma CO₂ — Ostatnie 30 dni" },
      year:  { ms: 365 * 24 * 3600e3, wsPeriod: "month", title: "Pasma CO₂ — Ostatnie 12 miesięcy" },
    }[this._period] || { ms: 7 * 24 * 3600e3, wsPeriod: "day", title: "Pasma CO₂ — Ostatnie 7 dni" };

    this.shadowRoot.getElementById("an-c1-title").textContent = cfg.title;
    const statIds = [e.co2, e.iaq, e.bvoc, e.temperature, e.humidity, e.pressure].filter(
      (id) => id && this._hass.states[id]
    );
    const needHourly7d = !this._hourly7d || Date.now() - this._lastHourlyFetch > 300000;
    const hourlyIds = [e.co2, e.iaq, e.temperature, e.humidity].filter(
      (id) => id && this._hass.states[id]
    );

    let data = {};
    if (statIds.length) {
      try {
        const tasks = [
          this._hass.callWS({
            type: "recorder/statistics_during_period",
            start_time: new Date(now.getTime() - cfg.ms).toISOString(),
            end_time: now.toISOString(),
            statistic_ids: statIds,
            period: cfg.wsPeriod,
            types: ["mean", "min", "max"],
          }),
        ];
        if (needHourly7d && hourlyIds.length) {
          tasks.push(
            this._hass.callWS({
              type: "recorder/statistics_during_period",
              start_time: new Date(now.getTime() - 7 * 24 * 3600e3).toISOString(),
              end_time: now.toISOString(),
              statistic_ids: hourlyIds,
              period: "hour",
              types: ["mean", "min", "max"],
            })
          );
        }
        const res = await Promise.all(tasks);
        data = res[0] || {};
        if (needHourly7d && res[1]) {
          this._hourly7d = res[1];
          this._lastHourlyFetch = Date.now();
        }
      } catch (err) {
        console.warn("aurora-aeronode-analytics-card: fetch error", err);
      }
    }

    const $ = (id) => this.shadowRoot.getElementById(id);
    const co2Arr = data[e.co2] || [];
    const iaqArr = data[e.iaq] || [];
    const bvocArr = data[e.bvoc] || [];
    const tArr = data[e.temperature] || [];
    const hArr = data[e.humidity] || [];
    const pArr = data[e.pressure] || [];

    const vals = (arr, k) => arr.map((x) => x[k]).filter((v) => typeof v === "number" && Number.isFinite(v));
    const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null);

    // CO2 KPI
    const co2Mins = vals(co2Arr, "min");
    const co2Means = vals(co2Arr, "mean");
    const co2Maxs = vals(co2Arr, "max");
    const cMin = co2Mins.length ? Math.min(...co2Mins) : null;
    const cMean = avg(co2Means);
    const cMax = co2Maxs.length ? Math.max(...co2Maxs) : null;
    $("an-co2").textContent = cMin !== null && cMax !== null ? `${Math.round(cMin)} / ${Math.round(cMax)}` : "—";
    $("an-co2").style.color = evaluateCo2Zone(cMax).color;
    $("an-co2-sub").textContent = `Średnia: ${cMean !== null ? `${Math.round(cMean)} ppm` : "—"}`;

    // IAQ KPI
    const iaqMins = vals(iaqArr, "min");
    const iaqMeans = vals(iaqArr, "mean");
    const iaqMaxs = vals(iaqArr, "max");
    const iMin = iaqMins.length ? Math.min(...iaqMins) : null;
    const iMean = avg(iaqMeans);
    const iMax = iaqMaxs.length ? Math.max(...iaqMaxs) : null;
    const bvocMaxs = vals(bvocArr, "max");
    $("an-iaq").textContent = iMin !== null && iMax !== null ? `${Math.round(iMin)} / ${Math.round(iMax)}` : "—";
    $("an-iaq").style.color = evaluateIaqZone(iMean ?? iMax).color;
    $("an-iaq-sub").textContent = `Śr.: ${iMean !== null ? Math.round(iMean) : "—"} · Maks. bVOC: ${bvocMaxs.length ? `${Math.max(...bvocMaxs).toFixed(2)} ppm` : "—"}`;

    // CO2 Zones (%)
    const zonePts = co2Arr.map((r) => (typeof r.mean === "number" ? r.mean : r.max)).filter((v) => typeof v === "number");
    if (zonePts.length) {
      const ok = zonePts.filter((v) => v < 1000).length;
      const mid = zonePts.filter((v) => v >= 1000 && v < 1400).length;
      const hi = zonePts.filter((v) => v >= 1400).length;
      const pOk = Math.round((ok / zonePts.length) * 100);
      const pMid = Math.round((mid / zonePts.length) * 100);
      const pHi = Math.max(0, 100 - pOk - pMid);
      $("an-zones").textContent = `${pOk}% / ${pMid}% / ${pHi}%`;
      $("zb-ok").style.width = `${pOk}%`;
      $("zb-mid").style.width = `${pMid}%`;
      $("zb-hi").style.width = `${pHi}%`;
      this._lastVentText =
        pHi > 15
          ? `Słaba (${pHi}% ≥1400 ppm)`
          : pOk >= 80
            ? `Bardzo dobra (${pOk}% <1000)`
            : `Umiarkowana (${pOk}% <1000)`;
      this._lastVentColor = pHi > 15 ? "#f87171" : pOk >= 80 ? "#34d399" : "#fbbf24";
    } else {
      $("an-zones").textContent = "—";
      $("zb-ok").style.width = "0%";
      $("zb-mid").style.width = "0%";
      $("zb-hi").style.width = "0%";
      this._lastVentText = "—";
      this._lastVentColor = "#94a3b8";
    }

    // Temp & Humidity (AH) KPI
    const tMins = vals(tArr, "min");
    const tMaxs = vals(tArr, "max");
    const hMean = avg(vals(hArr, "mean"));
    const tMean = avg(vals(tArr, "mean"));
    const dMean = calcDewPointC(tMean, hMean);
    const ahMean = calcAbsoluteHumidityGm3(tMean, hMean);
    $("an-temp").textContent = tMins.length && tMaxs.length ? `${Math.min(...tMins).toFixed(1)}° / ${Math.max(...tMaxs).toFixed(1)}°` : "—";
    $("an-temp-sub").textContent = `RH ${hMean !== null ? `${hMean.toFixed(0)}%` : "—"}${ahMean !== null ? ` · ${ahMean.toFixed(1)} g/m³` : ""}${dMean !== null ? ` · DP ${dMean.toFixed(1)}°` : ""}`;

    // Pressure & 3h trend KPI
    const pMins = vals(pArr, "min");
    const pMaxs = vals(pArr, "max");
    const pTrend = evaluatePressureTrend(numState(this._hass, e.press_trend_3h));
    if (pMins.length && pMaxs.length) {
      const pMn = Math.min(...pMins);
      const pMx = Math.max(...pMaxs);
      const tr = numState(this._hass, e.press_trend_3h) !== null ? ` · ${pTrend.arrow} ${numState(this._hass, e.press_trend_3h).toFixed(1)}/3h` : "";
      $("an-press").textContent = `${Math.round(pMn)} / ${Math.round(pMx)}`;
      $("an-press-sub").textContent = `Amp. ${(pMx - pMn).toFixed(1)} hPa${tr}`;
    } else {
      $("an-press").textContent = "—";
      $("an-press-sub").textContent = numState(this._hass, e.press_trend_3h) !== null ? pTrend.short : "Amplituda: —";
    }

    this._drawCo2Chart(co2Arr.slice(-16), cfg.wsPeriod);
    this._drawIaqHumChart(iaqArr.slice(-16), hArr.slice(-16), cfg.wsPeriod);
    this._renderNightAndDiurnal();
    this._updateLiveInsights();
  }

  _fmtBucketLabel(ts, wsPeriod) {
    const dt = new Date(ts);
    if (wsPeriod === "hour") return `${dt.getHours()}h`;
    if (wsPeriod === "month") return dt.toLocaleDateString("pl-PL", { month: "short" });
    return `${dt.getDate()}.${dt.getMonth() + 1}`;
  }

  _drawCo2Chart(rows, wsPeriod) {
    const svg = this.shadowRoot.getElementById("svg-an-co2");
    if (!rows.length) {
      svg.innerHTML = `<text x="260" y="102" text-anchor="middle" font-size="12" fill="#94a3b8">Brak historii CO₂ w Recorderze dla tego okresu.</text>`;
      return;
    }
    const W = 520, H = 200, padL = 40, padR = 16, padT = 18, padB = 26;
    const cW = W - padL - padR, cH = H - padT - padB;
    const allV = rows.flatMap((r) => [r.min, r.mean, r.max]).filter((v) => typeof v === "number");
    const minV = Math.min(400, Math.floor((Math.min(...allV) - 50) / 100) * 100);
    const maxV = Math.max(1600, Math.ceil((Math.max(...allV) + 100) / 200) * 200);
    const span = Math.max(400, maxV - minV);
    const yOf = (v) => padT + cH - ((v - minV) / span) * cH;
    const step = cW / rows.length;
    const barW = Math.min(16, Math.max(6, step * 0.42));

    let out = "";
    for (let g = 0; g <= 4; g++) {
      const val = maxV - (span / 4) * g;
      const y = yOf(val);
      out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="${padL - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#64748b">${Math.round(val)}</text>`;
    }

    // Threshold lines: 1000 and 1400 ppm
    [
      { v: 1000, c: "#fbbf24" },
      { v: 1400, c: "#f87171" },
    ].forEach((th) => {
      if (th.v >= minV && th.v <= maxV) {
        const y = yOf(th.v);
        out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${th.c}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8"/>`;
      }
    });

    const meanPts = [];
    rows.forEach((r, i) => {
      const cx = padL + step * i + step / 2;
      const col = evaluateCo2Zone(typeof r.max === "number" ? r.max : r.mean).color;
      if (typeof r.min === "number" && typeof r.max === "number") {
        const yTop = yOf(r.max), yBot = yOf(r.min);
        out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(4, yBot - yTop).toFixed(1)}" rx="${(barW / 2).toFixed(1)}" fill="${col}" fill-opacity="0.30" stroke="${col}" stroke-opacity="0.72"/>`;
      }
      if (typeof r.mean === "number") meanPts.push({ x: cx, y: yOf(r.mean) });
      if (rows.length <= 12 || i % 2 === 0 || i === rows.length - 1) {
        out += `<text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="#94a3b8">${this._fmtBucketLabel(r.start, wsPeriod)}</text>`;
      }
    });

    if (meanPts.length > 1) {
      const d = meanPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>`;
    }
    svg.innerHTML = out;
  }

  _drawIaqHumChart(iaqRows, hRows, wsPeriod) {
    const svg = this.shadowRoot.getElementById("svg-an-iaq");
    if (!iaqRows.length && !hRows.length) {
      svg.innerHTML = `<text x="260" y="102" text-anchor="middle" font-size="12" fill="#94a3b8">Brak historii IAQ / wilgotności w Recorderze.</text>`;
      return;
    }
    const W = 520, H = 200, padL = 34, padR = 32, padT = 18, padB = 26;
    const cW = W - padL - padR, cH = H - padT - padB;
    const n = Math.max(iaqRows.length, hRows.length);
    const iaqVals = iaqRows.flatMap((r) => [r.min, r.mean, r.max]).filter((v) => typeof v === "number");
    const maxIaq = Math.max(200, Math.ceil((Math.max(...iaqVals, 160) + 20) / 50) * 50);
    const yIaq = (v) => padT + cH - (Math.max(0, v) / maxIaq) * cH;
    const yRh = (v) => padT + cH - (Math.max(0, Math.min(100, v)) / 100) * cH;
    const step = cW / n;
    const barW = Math.min(16, Math.max(6, step * 0.42));

    let out = "";
    for (let g = 0; g <= 4; g++) {
      const val = maxIaq - (maxIaq / 4) * g;
      const y = yIaq(val);
      out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="${padL - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#64748b">${Math.round(val)}</text>`;
      out += `<text x="${W - padR + 4}" y="${(y + 3.5).toFixed(1)}" font-size="9.5" fill="#38bdf8" opacity="0.8">${Math.round(100 - g * 25)}%</text>`;
    }

    // IAQ thresholds: 50 / 100 / 150
    [
      { v: 50, c: "#2dd4bf" },
      { v: 100, c: "#fbbf24" },
      { v: 150, c: "#f87171" },
    ].forEach((th) => {
      if (th.v <= maxIaq) {
        const y = yIaq(th.v);
        out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${th.c}" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.72"/>`;
      }
    });

    const meanPts = [];
    const rhPts = [];
    for (let i = 0; i < n; i++) {
      const cx = padL + step * i + step / 2;
      const r = iaqRows[i];
      if (r) {
        const col = evaluateIaqZone(typeof r.mean === "number" ? r.mean : r.max).color;
        if (typeof r.min === "number" && typeof r.max === "number") {
          const yTop = yIaq(r.max), yBot = yIaq(r.min);
          out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(4, yBot - yTop).toFixed(1)}" rx="${(barW / 2).toFixed(1)}" fill="${col}" fill-opacity="0.32" stroke="${col}" stroke-opacity="0.75"/>`;
        }
        if (typeof r.mean === "number") meanPts.push({ x: cx, y: yIaq(r.mean) });
      }
      const hr = hRows[i];
      if (hr && typeof hr.mean === "number") {
        rhPts.push({ x: cx, y: yRh(hr.mean) });
      }
      const ts = (r && r.start) || (hr && hr.start);
      if (ts && (n <= 12 || i % 2 === 0 || i === n - 1)) {
        out += `<text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="#94a3b8">${this._fmtBucketLabel(ts, wsPeriod)}</text>`;
      }
    }

    if (meanPts.length > 1) {
      const d = meanPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`;
    }
    if (rhPts.length > 1) {
      const d = rhPts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      out += `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>`;
    }
    svg.innerHTML = out;
  }

  _drawDiurnalChart(profile, nightWindow) {
    const svg = this.shadowRoot.getElementById("svg-an-diurnal");
    if (!svg) return;
    if (!profile || !profile.sampleCount) {
      svg.innerHTML = `<text x="380" y="98" text-anchor="middle" font-size="12" fill="#94a3b8">Brak godzinowych danych z ostatnich 7 dni w Recorderze.</text>`;
      return;
    }
    const W = 760, H = 190, padL = 42, padR = 36, padT = 18, padB = 26;
    const cW = W - padL - padR, cH = H - padT - padB;
    const step = cW / 24;
    const barW = Math.max(10, step * 0.62);

    const co2Vals = profile.hours.map((h) => h.co2Mean).filter((v) => v !== null);
    const maxV = Math.max(1500, Math.ceil((Math.max(...co2Vals, 1200) + 100) / 200) * 200);
    const minV = 350;
    const span = maxV - minV;
    const yCo2 = (v) => padT + cH - ((Math.max(minV, v) - minV) / span) * cH;

    const iaqVals = profile.hours.map((h) => h.iaqMean).filter((v) => v !== null);
    const maxIaq = Math.max(200, Math.ceil((Math.max(...iaqVals, 120) + 20) / 50) * 50);
    const yIaq = (v) => padT + cH - (Math.max(0, Math.min(maxIaq, v)) / maxIaq) * cH;

    let out = "";
    // Night window shaded bands
    if (nightWindow) {
      const xOfMin = (m) => padL + (m / 1440) * cW;
      if (nightWindow.crossesMidnight) {
        const x1 = xOfMin(nightWindow.startMin);
        const x2 = xOfMin(nightWindow.endMin);
        out += `<rect x="${padL}" y="${padT}" width="${(x2 - padL).toFixed(1)}" height="${cH}" fill="rgba(129,140,248,0.11)"/>`;
        out += `<rect x="${x1.toFixed(1)}" y="${padT}" width="${(padL + cW - x1).toFixed(1)}" height="${cH}" fill="rgba(129,140,248,0.11)"/>`;
      } else {
        const x1 = xOfMin(nightWindow.startMin);
        const x2 = xOfMin(nightWindow.endMin);
        out += `<rect x="${x1.toFixed(1)}" y="${padT}" width="${Math.max(2, x2 - x1).toFixed(1)}" height="${cH}" fill="rgba(129,140,248,0.11)"/>`;
      }
    }

    // Horizontal grid
    for (let g = 0; g <= 4; g++) {
      const val = maxV - (span / 4) * g;
      const y = yCo2(val);
      out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.06)"/>`;
      out += `<text x="${padL - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#64748b">${Math.round(val)}</text>`;
      out += `<text x="${W - padR + 5}" y="${(y + 3.5).toFixed(1)}" font-size="9.5" fill="#2dd4bf" opacity="0.72">${Math.round(maxIaq - (maxIaq / 4) * g)}</text>`;
    }

    // Thresholds
    [{ v: 1000, c: "#fbbf24" }, { v: 1400, c: "#f87171" }].forEach((th) => {
      if (th.v <= maxV) {
        const y = yCo2(th.v);
        out += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${th.c}" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>`;
      }
    });

    profile.hours.forEach((b) => {
      const cx = padL + step * b.hour + step / 2;
      if (b.co2Mean !== null) {
        const col = evaluateCo2Zone(b.co2Mean).color;
        const yTop = yCo2(b.co2Mean);
        const hBar = Math.max(3, padT + cH - yTop);
        const isPeak = profile.worstHour && profile.worstHour.hour === b.hour;
        out += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${hBar.toFixed(1)}" rx="4" fill="${col}" fill-opacity="${isPeak ? "0.78" : "0.38"}" stroke="${col}" stroke-width="${isPeak ? "1.4" : "0.8"}" stroke-opacity="0.88"/>`;
      }
      if (b.iaqMean !== null) {
        const yi = yIaq(b.iaqMean);
        const ic = evaluateIaqZone(b.iaqMean).color;
        out += `<circle cx="${cx.toFixed(1)}" cy="${yi.toFixed(1)}" r="3.2" fill="${ic}" stroke="#080d18" stroke-width="1"/>`;
      }
      if (b.hour % 2 === 0 || b.hour === 23) {
        out += `<text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="#94a3b8">${String(b.hour).padStart(2, "0")}</text>`;
      }
    });
    svg.innerHTML = out;
  }
}

/* Visual Editor for aurora-aeronode-analytics-card */
class AuroraAeronodeAnalyticsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  _render() {
    this.innerHTML = `
      <div style="display:grid;gap:10px;padding:8px 0;">
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Tytuł karty</span>
          <input id="title" type="text" value="${this._config.title || "Statystyki Jakości Powietrza (AeroNode S3)"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Prefix encji AeroNode S3</span>
          <input id="entity_prefix" type="text" value="${this._config.entity_prefix || "aeronode_s3_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Prefix encji Stiebel LWZ</span>
          <input id="lwz_prefix" type="text" value="${this._config.lwz_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_"}" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font-family:monospace;" />
        </label>
        <label style="display:grid;gap:4px;font-size:12px;">
          <span>Domyślny okres</span>
          <select id="default_period" style="padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);">
            <option value="day" ${this._config.default_period === "day" ? "selected" : ""}>Dzień (24h)</option>
            <option value="week" ${(!this._config.default_period || this._config.default_period === "week") ? "selected" : ""}>Tydzień (7d)</option>
            <option value="month" ${this._config.default_period === "month" ? "selected" : ""}>Miesiąc (30d)</option>
            <option value="year" ${this._config.default_period === "year" ? "selected" : ""}>Rok (12m)</option>
          </select>
        </label>
      </div>
    `;
    ["title", "entity_prefix", "lwz_prefix", "default_period"].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener("change", (ev) => {
        this._config = { ...this._config, [key]: ev.target.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
    });
  }
}

/* ============================================================================
 * REGISTER CUSTOM ELEMENTS & HOME ASSISTANT CARD PICKER
 * ============================================================================ */
if (!customElements.get("aurora-lwz-hub-card")) {
  customElements.define("aurora-lwz-hub-card", AuroraLwzHubCard);
}
if (!customElements.get("aurora-lwz-hub-card-editor")) {
  customElements.define("aurora-lwz-hub-card-editor", AuroraLwzHubCardEditor);
}
if (!customElements.get("aurora-lwz-analytics-card")) {
  customElements.define("aurora-lwz-analytics-card", AuroraLwzAnalyticsCard);
}
if (!customElements.get("aurora-lwz-analytics-card-editor")) {
  customElements.define("aurora-lwz-analytics-card-editor", AuroraLwzAnalyticsCardEditor);
}
if (!customElements.get("aurora-weather-hub-card")) {
  customElements.define("aurora-weather-hub-card", AuroraWeatherHubCard);
}
if (!customElements.get("aurora-weather-hub-card-editor")) {
  customElements.define("aurora-weather-hub-card-editor", AuroraWeatherHubCardEditor);
}
if (!customElements.get("aurora-weather-analytics-card")) {
  customElements.define("aurora-weather-analytics-card", AuroraWeatherAnalyticsCard);
}
if (!customElements.get("aurora-weather-analytics-card-editor")) {
  customElements.define("aurora-weather-analytics-card-editor", AuroraWeatherAnalyticsCardEditor);
}
if (!customElements.get("aurora-solax-hub-card")) {
  customElements.define("aurora-solax-hub-card", AuroraSolaxHubCard);
}
if (!customElements.get("aurora-solax-hub-card-editor")) {
  customElements.define("aurora-solax-hub-card-editor", AuroraSolaxHubCardEditor);
}
if (!customElements.get("aurora-blinds-hub-card")) {
  customElements.define("aurora-blinds-hub-card", AuroraBlindsHubCard);
}
if (!customElements.get("aurora-blinds-hub-card-editor")) {
  customElements.define("aurora-blinds-hub-card-editor", AuroraBlindsHubCardEditor);
}
if (!customElements.get("aurora-lights-hub-card")) {
  customElements.define("aurora-lights-hub-card", AuroraLightsHubCard);
}
if (!customElements.get("aurora-lights-hub-card-editor")) {
  customElements.define("aurora-lights-hub-card-editor", AuroraLightsHubCardEditor);
}
if (!customElements.get("aurora-miele-hub-card")) {
  customElements.define("aurora-miele-hub-card", AuroraMieleHubCard);
}
if (!customElements.get("aurora-miele-hub-card-editor")) {
  customElements.define("aurora-miele-hub-card-editor", AuroraMieleHubCardEditor);
}
if (!customElements.get("aurora-dreame-hub-card")) {
  customElements.define("aurora-dreame-hub-card", AuroraDreameHubCard);
}
if (!customElements.get("aurora-dreame-hub-card-editor")) {
  customElements.define("aurora-dreame-hub-card-editor", AuroraDreameHubCardEditor);
}
if (!customElements.get("aurora-home-hub-card")) {
  customElements.define("aurora-home-hub-card", AuroraHomeHubCard);
}
if (!customElements.get("aurora-home-hub-card-editor")) {
  customElements.define("aurora-home-hub-card-editor", AuroraHomeHubCardEditor);
}
if (!customElements.get("aurora-aeronode-hub-card")) {
  customElements.define("aurora-aeronode-hub-card", AuroraAeronodeHubCard);
}
if (!customElements.get("aurora-aeronode-hub-card-editor")) {
  customElements.define("aurora-aeronode-hub-card-editor", AuroraAeronodeHubCardEditor);
}
if (!customElements.get("aurora-aeronode-analytics-card")) {
  customElements.define("aurora-aeronode-analytics-card", AuroraAeronodeAnalyticsCard);
}
if (!customElements.get("aurora-aeronode-analytics-card-editor")) {
  customElements.define("aurora-aeronode-analytics-card-editor", AuroraAeronodeAnalyticsCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push(
  {
    type: "aurora-lwz-hub-card",
    name: "Aurora LWZ Thermal Hub",
    description: "Ultranowoczesny schemat przepływów Aurora + ikony 2.5D dla Stiebel Eltron LWZ.",
    preview: true,
  },
  {
    type: "aurora-lwz-analytics-card",
    name: "Aurora LWZ Analytics (COP / SCOP)",
    description: "Statystyki wielookresowe (dzień/tydzień/miesiąc/rok) i sprawność COP wg temperatur zewnętrznych.",
    preview: true,
  },
  {
    type: "aurora-aeronode-hub-card",
    name: "Aurora AeroNode S3 Hub (CO₂ / IAQ + LWZ)",
    description: "Mobilny czujnik jakości powietrza SCD41 + BME688 BSEC2 bez OLED: pierścienie CO₂/IAQ, 2.5D mostek rekuperacji Stiebel LWZ 8 CS Premium i akcje 1-klik.",
    preview: true,
  },
  {
    type: "aurora-aeronode-analytics-card",
    name: "Aurora AeroNode S3 Analytics (Statystyki)",
    description: "Wielookresowe statystyki CO₂, IAQ, stref komfortu, punktu rosy i ciśnienia (24h/7d/30d/12m) z Recordera HA.",
    preview: true,
  },
  {
    type: "aurora-weather-hub-card",
    name: "Aurora Weather Hub (Sencor SWS 12500)",
    description: "Stacja pogodowa Spatial Obsidian z centralną grafiką 2.5D nad różą wiatrów i korelacją PV.",
    preview: true,
  },
  {
    type: "aurora-weather-analytics-card",
    name: "Aurora Weather Analytics (Statystyki Pogody)",
    description: "Statystyki wielookresowe (24h/7d/30d/12m), ekstrema, porywy, opady i korelacja PV.",
    preview: true,
  },
  {
    type: "aurora-solax-hub-card",
    name: "Aurora SolaX Energy Hub (X3 + TP30)",
    description: "Realistyczne urządzenia 2.5D (PV, SolaX X3, TP30, Dom, Sieć) + zużycie energii przez pompę ciepła.",
    preview: true,
  },
  {
    type: "aurora-blinds-hub-card",
    name: "Aurora Blinds Hub (Żaluzje 2.5D)",
    description: "Żaluzje fasadowe i rolety z podglądem 2.5D lamel, presetami kąta 1-klik, strefami i ochroną wiatrową.",
    preview: true,
  },
  {
    type: "aurora-lights-hub-card",
    name: "Aurora Lights Hub (Hue / Govee / Twinkly)",
    description: "Centrum oświetlenia z automatycznym wykrywaniem nowych lamp, poświatą RGB/CCT, kołem barw 360° i harmonogramami grup 24/7 w HA.",
    preview: true,
  },
  {
    type: "aurora-miele-hub-card",
    name: "Aurora Miele AGD Hub (2.5D)",
    description: "Zmywarka AutoDos, Pralka TwinDos, Piekarnik Parowy, Płyta 6-polowa + Okap, Chłodziarka HydroBreeze i doradca PV.",
    preview: true,
  },
  {
    type: "aurora-dreame-hub-card",
    name: "Aurora Dreame S10 Hub (2.5D)",
    description: "Robot sprzątający Dreame 2.5D: sterowanie, postęp, serwis z bezpiecznym resetem, 4 pokoje, AI i DND.",
    preview: true,
  },
  {
    type: "aurora-home-hub-card",
    name: "Aurora Home Command Center (Dom)",
    description: "Kokpit startowy Dom (Fuzja 1+3): okrągły medalion ze zdjęciem domu, biegnące/zakończone procesy, 6 skrzydeł i dolny dok.",
    preview: true,
  }
);






