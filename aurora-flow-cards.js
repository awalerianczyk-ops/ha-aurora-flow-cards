/**
 * Aurora Flow Cards for Home Assistant (v1.3.0)
 * Modular Spatial Obsidian + Multi-Layer Aurora Ribbons cards & custom icons
 * Designed for Stiebel Eltron LWZ, Sencor SWS 12500 Weather Station & SolaX X3 + TP30 PV.
 *
 * Registered components:
 *  - custom:aurora-lwz-hub-card           (Animated thermal & ventilation flow hub)
 *  - custom:aurora-lwz-analytics-card     (Multi-period COP/SCOP & outdoor-temp analytics via HA Recorder)
 *  - custom:aurora-weather-hub-card       (Sencor SWS 12500 hub with centered 2.5D weather icon + PV correlation)
 *  - custom:aurora-weather-analytics-card (Multi-period weather stats, extremes & insights via HA Recorder)
 *  - custom:aurora-solax-hub-card         (SolaX X3 + TP30 realistic 2.5D hardware hub + LWZ heat pump energy)
 *  - window.customIcons.aurora            (Custom SVG icon pack: aurora:lwz-unit, aurora:solax-pv, etc.)
 */

const CARD_VERSION = "1.3.0";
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

/* ============================================================================
 * SHARED HELPERS
 * ============================================================================ */
function defaultLwzEntities(prefix = "kotlownia_stiebel_eltron_lwz_x04_sol_") {
  const p = prefix || "";
  return {
    compressor: `binary_sensor.${p}compressor`,
    compressor_frequency: `sensor.${p}compressor_frequency`,
    pump_hk1: `binary_sensor.${p}pump_hk1`,
    evaporator_defrost: `binary_sensor.${p}evaporator_defrost`,
    electric_heating: `binary_sensor.${p}electric_heating`,
    outdoor_temperature: `sensor.${p}outdoor_temperature`,
    hot_gas_temperature: `sensor.${p}hot_gas_temperature`,
    high_pressure: `sensor.${p}high_pressure`,
    low_pressure: `sensor.${p}low_pressure`,
    flow_temperature: `sensor.${p}flow_temperature`,
    return_temperature: `sensor.${p}return_temperature`,
    volume_stream: `sensor.${p}volume_stream`,
    heater_pressure: `sensor.${p}heater_pressure`,
    room_hk1: `sensor.${p}actual_room_temperature_hk_1`,
    target_hk1: `sensor.${p}target_temperature_hk_1`,
    room_hk2: `sensor.${p}actual_room_temperature_hk_2`,
    target_hk2: `sensor.${p}target_temperature_hk_2`,
    water_temperature: `sensor.${p}actual_temperature_water`,
    water_target: `sensor.${p}target_temperature_water`,
    extract_air_temperature: `sensor.${p}extract_air_temperature`,
    extract_air_humidity: `sensor.${p}extract_air_humidity`,
    extract_air_dew_point: `sensor.${p}extract_air_dew_point`,
    vent_fan_speed: `sensor.${p}ventilation_air_actual_fan_speed`,
    vent_flow_rate: `sensor.${p}ventilation_air_target_flow_rate`,
    extract_fan_speed: `sensor.${p}extract_air_actual_fan_speed`,
    extract_flow_rate: `sensor.${p}extract_air_target_flow_rate`,
    fan_level_day: `number.${p}fan_level_day`,
    filter_vent: `binary_sensor.${p}filter_ventilation_air`,
    filter_extract: `binary_sensor.${p}filter_extract_air`,
    error_status: `binary_sensor.${p}error_status`,
    operation_mode: `select.${p}operation_mode`,
    sg_ready_active: `switch.${p}sg_ready_active`,
    sg_ready_state: `sensor.${p}sg_ready_state`,
    // Analytics counters
    produced_heating: `sensor.${p}produced_heating`,
    consumed_heating: `sensor.${p}consumed_heating`,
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
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateValues();
  }

  getCardSize() {
    return 7;
  }

  _renderSkeleton() {
    this._rendered = true;
    const e = this._entities;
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
            <g class="clickable" data-entity="${e.outdoor_temperature}" transform="translate(362, 6)">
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
            <g class="clickable" data-entity="${e.compressor_frequency}" transform="translate(412, 124)">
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
            <g class="clickable" data-entity="${e.flow_temperature}" transform="translate(18, 102)">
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
            <g class="clickable" data-entity="${e.extract_air_temperature}" transform="translate(798, 102)">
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
            <g class="clickable" data-entity="${e.water_temperature}" transform="translate(362, 362)">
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
      </ha-card>
    `;

    // Wire click events
    const ctrlBtn = this.shadowRoot.getElementById("btn-ctrl");
    if (ctrlBtn) {
      ctrlBtn.addEventListener("click", () => navigateTo(this._config.popup_hash));
    }
    this.shadowRoot.querySelectorAll(".clickable").forEach((g) => {
      g.addEventListener("click", () => openMoreInfo(this, g.dataset.entity));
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
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const hz = numState(h, e.compressor_frequency, 0);
    const comp = boolState(h, e.compressor) || hz > 0;
    const hk1 = boolState(h, e.pump_hk1);
    const defrost = boolState(h, e.evaporator_defrost);
    const booster = boolState(h, e.electric_heating);
    const cwuActive = comp && !hk1 && !defrost;
    const coActive = comp && hk1 && !defrost;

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
    $("v-hz").textContent = comp ? `SPRĘŻARKA ${Math.round(hz)} Hz` : "SPRĘŻARKA • POSTÓJ";
    $("v-power").textContent = `Moc: ${fmt(powerKw, 1, " kW")} (${fmt(vol, 1, " l/m")})`;

    const compFan = $("comp-fan");
    compFan.classList.toggle("fan-stop", !comp);
    compFan.style.setProperty("--spin", `${Math.max(0.55, 2.2 - (hz / maxHz) * 1.55).toFixed(2)}s`);

    $("v-flow").textContent = fmt(flowT, 1, " °C");
    $("v-ret").textContent = `Powrót: ${fmt(retT, 1, "°C")}${dt !== null ? ` (ΔT ${dt.toFixed(1)}°C)` : ""}`;
    $("v-hk1").textContent = `${fmt(numState(h, e.room_hk1), 1, "°")} / ${fmt(numState(h, e.target_hk1), 1, "°C")}`;
    $("v-hk2").textContent = `${fmt(numState(h, e.room_hk2), 1, "°")} / ${fmt(numState(h, e.target_hk2), 1, "°C")}`;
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
    const supRpm = numState(h, e.vent_fan_speed);
    const extFlow = numState(h, e.extract_flow_rate);
    const extRpm = numState(h, e.extract_fan_speed);
    const fanLvl = numState(h, e.fan_level_day);
    const ventActive = (supRpm !== null && supRpm > 0) || (supFlow !== null && supFlow > 0) || (fanLvl !== null && fanLvl > 0);

    $("v-ext-t").textContent = fmt(numState(h, e.extract_air_temperature), 1, " °C");
    $("v-ext-rh").textContent = `Wywiew • ${fmt(numState(h, e.extract_air_humidity), 0, "% RH")}`;
    $("v-sup-flow").textContent = `${fmt(supFlow, 0, " m³/h")}${supRpm !== null ? ` (${Math.round(supRpm)} rpm)` : ""}`;
    $("v-ext-flow").textContent = `${fmt(extFlow, 0, " m³/h")}${extRpm !== null ? ` (${Math.round(extRpm)} rpm)` : ""}`;
    $("v-dew").textContent = `Punkt rosy: ${fmt(numState(h, e.extract_air_dew_point), 1, " °C")}`;
    $("v-fan-lvl").textContent = `Bieg dzień: ${fanLvl !== null ? Math.round(fanLvl) : "—"}`;

    const filterWarn = boolState(h, e.filter_vent) || boolState(h, e.filter_extract);
    $("v-filter").textContent = filterWarn ? "⚠ Wymień filtry!" : "Filtry: OK";
    $("v-filter").style.fill = filterWarn ? "#fbbf24" : "#34d399";

    const rekFan = $("rek-fan");
    rekFan.classList.toggle("fan-stop", !ventActive);
    const fanSpin = fanLvl >= 3 ? "0.9s" : fanLvl === 1 ? "2.8s" : "1.6s";
    rekFan.style.setProperty("--spin", fanSpin);
    const ventArc = fanLvl !== null ? Math.min(138, Math.round((fanLvl / 3) * 138)) : 92;
    $("vent-ring").setAttribute("stroke-dasharray", `${ventArc} 138`);

    // Ambient theme priority: booster -> defrost -> cwu -> co -> standby
    let theme = {
      glow: "rgba(52, 211, 153, 0.12)", border: "rgba(255, 255, 255, 0.14)", shadow: "rgba(0,0,0,0.4)",
      color: "#34d399", light: "#6ee7b7", label: "Postój • Rekuperacja",
    };
    if (booster) {
      theme = { glow: "rgba(239,68,68,0.22)", border: "rgba(239,68,68,0.65)", shadow: "rgba(239,68,68,0.26)", color: "#ef4444", light: "#fca5a5", label: "Grzanie + Grzałka" };
    } else if (defrost) {
      theme = { glow: "rgba(34,211,238,0.20)", border: "rgba(34,211,238,0.60)", shadow: "rgba(34,211,238,0.25)", color: "#22d3ee", light: "#67e8f9", label: "Odszranianie" };
    } else if (cwuActive) {
      theme = { glow: "rgba(59,130,246,0.20)", border: "rgba(59,130,246,0.55)", shadow: "rgba(59,130,246,0.24)", color: "#3b82f6", light: "#93c5fd", label: "Grzanie CWU" };
    } else if (coActive) {
      theme = { glow: "rgba(251,146,60,0.18)", border: "rgba(251,146,60,0.48)", shadow: "rgba(251,146,60,0.2)", color: "#fb923c", light: "#fdba74", label: "Grzanie CO (HK1)" };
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
    $("floor-coil").setAttribute("stroke", hk1 ? "#f97316" : "#475569");
    $("floor-heat").style.display = coActive ? "block" : "none";

    // Aurora flows
    this._setFlow(["out-bed", "out-r1", "out-c1"], comp);
    this._setFlow(["co-bed", "co-r1", "co-r2", "co-c1", "ret-bed", "ret-r1", "ret-c1"], hk1 && comp);
    this._setFlow(["cwu-bed", "cwu-r1", "cwu-c1"], cwuActive);
    this._setFlow(["rek1-bed", "rek1-r1", "rek1-c1", "rek2-bed", "rek2-r1"], ventActive);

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
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._refreshAll(true);
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateLiveKpis();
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
    const e = this._entities;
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

  async _fetchStats(statisticIds, startDate, endDate, period) {
    if (!this._hass || !this._hass.callWS) return {};
    try {
      return await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: startDate.toISOString(),
        end_time: endDate.toISOString(),
        statistic_ids: statisticIds.filter(Boolean),
        period,
      });
    } catch (err) {
      console.warn("aurora-lwz-analytics-card: statistics fetch error", err);
      return {};
    }
  }

  _deltas(series) {
    if (!Array.isArray(series) || series.length === 0) return [];
    const out = [];
    for (let i = 0; i < series.length; i++) {
      const cur = series[i];
      let d = 0;
      if (typeof cur.change === "number") d = cur.change;
      else if (i > 0 && typeof cur.sum === "number" && typeof series[i - 1].sum === "number") d = cur.sum - series[i - 1].sum;
      else if (i > 0 && typeof cur.state === "number" && typeof series[i - 1].state === "number") d = cur.state - series[i - 1].state;
      out.push({ start: cur.start, val: Math.max(0, d) });
    }
    return out;
  }

  async _refreshPeriod(force) {
    if (!this._hass) return;
    const e = this._entities;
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
      e.produced_heating_total,
      e.consumed_heating_total,
      e.produced_water_total,
      e.consumed_water_total,
      e.produced_recovery_total,
      e.booster_heating_total,
    ];

    const data = await this._fetchStats(ids, start, now, cfg.wsPeriod);
    const pCo = this._deltas(data[e.produced_heating_total]);
    const cCo = this._deltas(data[e.consumed_heating_total]);
    const pCwu = this._deltas(data[e.produced_water_total]);
    const cCwu = this._deltas(data[e.consumed_water_total]);
    const pRec = this._deltas(data[e.produced_recovery_total]);
    const pBst = this._deltas(data[e.booster_heating_total]);

    const sum = (arr) => arr.reduce((a, b) => a + b.val, 0);
    const totPCo = sum(pCo), totCCo = sum(cCo);
    const totPCwu = sum(pCwu), totCCwu = sum(cCwu);
    const totRec = sum(pRec), totBst = sum(pBst);
    const totProd = totPCo + totPCwu;
    const totCons = totCCo + totCCwu;

    const $ = (id) => this.shadowRoot.getElementById(id);
    const copCo = totCCo > 0.1 ? totPCo / totCCo : numState(this._hass, e.efficiency_heating_24h);
    const copCwu = totCCwu > 0.1 ? totPCwu / totCCwu : numState(this._hass, e.efficiency_dhw_24h);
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
      if (!mapByStart.has(pt.start)) mapByStart.set(pt.start, { start: pt.start, co: 0, cwu: 0, cCo: 0, cCwu: 0 });
      mapByStart.get(pt.start)[field] += pt.val;
    });
    addTo(pCo, "co"); addTo(pCwu, "cwu"); addTo(cCo, "cCo"); addTo(cCwu, "cCwu");

    const rows = Array.from(mapByStart.values()).sort((a, b) => a.start - b.start).slice(-14);
    this._drawPeriodSvg(rows, cfg.wsPeriod);
    $("status-note").textContent =
      rows.length > 0
        ? `Załadowano ${rows.length} punktów ze statystyk długoterminowych Home Assistant.`
        : "Brak wystarczającej historii w Recorderze dla wybranego okresu (dane pojawią się po zebraniu statystyk).";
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
    const e = this._entities;
    const now = new Date();
    const start = new Date(now.getTime() - 30 * 24 * 3600e3);
    const data = await this._fetchStats(
      [e.outdoor_temperature, e.produced_heating_total, e.consumed_heating_total, e.compressor_frequency],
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

    const tMap = new Map((data[e.outdoor_temperature] || []).map((x) => [x.start, x.mean]));
    const hzMap = new Map((data[e.compressor_frequency] || []).map((x) => [x.start, x.mean]));
    const pMap = new Map(this._deltas(data[e.produced_heating_total]).map((x) => [x.start, x.val]));
    const cMap = new Map(this._deltas(data[e.consumed_heating_total]).map((x) => [x.start, x.val]));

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

class AuroraWeatherHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._lastScene = null;
  }

  static getConfigElement() {
    return document.createElement("aurora-weather-hub-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Stacja Sencor SWS 12500",
      entity_prefix: "weather_station_sws_12500_",
      pv_power_entity: "",
      pv_peak_kw: 10,
      gust_alert_threshold: 40,
      show_header: true,
    };
  }

  setConfig(config) {
    this._config = {
      title: "Stacja Sencor SWS 12500",
      entity_prefix: "weather_station_sws_12500_",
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
  }

  getCardSize() {
    return 8;
  }

  _estimateCloudCover(solar) {
    const sunObj = this._hass && this._hass.states["sun.sun"];
    const elev = sunObj && sunObj.attributes && typeof sunObj.attributes.elevation === "number"
      ? sunObj.attributes.elevation : 35;
    const isNight = (sunObj && sunObj.state === "below_horizon") || (elev <= 1 && (solar === null || solar < 15));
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
    const pvEnt = this._config.pv_power_entity;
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
    if (rain > 3.5 && gust >= 35) return { id: "storm", label: "Burza / Ulewa", color: "#818cf8", glow: "rgba(99,102,241,0.22)", border: "rgba(129,140,248,0.52)", sky };
    if (rain > 0 && temp !== null && temp <= 1.0) return { id: "snow", label: "Opady śniegu", color: "#67e8f9", glow: "rgba(34,211,238,0.22)", border: "rgba(103,232,249,0.48)", sky };
    if (rain > 0) return { id: "rain", label: rain > 3.5 ? "Ulewa" : "Opady deszczu", color: "#60a5fa", glow: "rgba(59,130,246,0.22)", border: "rgba(96,165,250,0.48)", sky };
    if (gust >= (Number(this._config.gust_alert_threshold) || 40)) return { id: "wind", label: "Wichura / Silny wiatr", color: "#2dd4bf", glow: "rgba(20,184,166,0.22)", border: "rgba(239,68,68,0.55)", sky };
    if (hum !== null && dew !== null && temp !== null && hum >= 93 && temp - dew <= 1.2) return { id: "fog", label: "Mgła / Zamglenie", color: "#cbd5e1", glow: "rgba(148,163,184,0.18)", border: "rgba(203,213,225,0.36)", sky };
    if (sky.isNight) return { id: "night", label: "Pogodna noc", color: "#818cf8", glow: "rgba(99,102,241,0.18)", border: "rgba(129,140,248,0.4)", sky };
    if (sky.cloudPct !== null && sky.cloudPct <= 25) return { id: "sunny", label: "Słonecznie / Bezchmurnie", color: "#fbbf24", glow: "rgba(245,158,11,0.19)", border: "rgba(251,191,36,0.44)", sky };
    if (sky.cloudPct !== null && sky.cloudPct <= 68) return { id: "partly", label: "Częściowe zachmurzenie", color: "#38bdf8", glow: "rgba(56,189,248,0.16)", border: "rgba(56,189,248,0.38)", sky };
    return { id: "cloudy", label: "Pochmurno", color: "#94a3b8", glow: "rgba(148,163,184,0.14)", border: "rgba(148,163,184,0.32)", sky };
  }

  _renderSkeleton() {
    this._rendered = true;
    const e = this._entities;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        @keyframes auroraGlide { 0% { stroke-dashoffset: 240; } 100% { stroke-dashoffset: 0; } }
        @keyframes spinCenter { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ambientBreath { 0%, 100% { opacity: 0.45; transform: scale(0.97); } 50% { opacity: 0.92; transform: scale(1.04); } }
        @keyframes cloudFloat { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(4px); } }
        @keyframes cloudFloatRev { 0%, 100% { transform: translateX(4px); } 50% { transform: translateX(-4px); } }
        @keyframes rainFall { 0% { transform: translate(3px, -10px); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translate(-7px, 24px); opacity: 0; } }
        @keyframes snowFall { 0% { transform: translate(-3px, -8px); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translate(3px, 24px); opacity: 0; } }
        @keyframes lightningFlash { 0%, 62%, 68%, 74%, 100% { opacity: 0.12; } 64%, 71% { opacity: 1; } }
        @keyframes fogSlide { 0%, 100% { transform: translateX(-7px); opacity: 0.45; } 50% { transform: translateX(7px); opacity: 0.92; } }
        @keyframes windDash { 0% { stroke-dashoffset: 90; } 100% { stroke-dashoffset: 0; } }
        @keyframes starTwinkle { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @keyframes waveFlow { 0% { transform: translateX(0); } 100% { transform: translateX(-44px); } }

        ha-card {
          background:
            radial-gradient(56% 52% at 50% 42%, var(--ambient-glow, rgba(56,189,248,0.16)), transparent 70%),
            radial-gradient(42% 45% at 85% 22%, rgba(245,158,11,0.10), transparent 65%),
            linear-gradient(165deg, #060911 0%, #0a101d 52%, #05080f 100%) !important;
          border: 1px solid var(--stage-border, rgba(56,189,248,0.38)) !important;
          border-radius: 26px !important;
          box-shadow: 0 24px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12) !important;
          padding: 18px;
          color: #f8fafc;
          overflow: hidden;
          transition: border-color 0.5s ease;
        }
        .header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
        .h-left { display: flex; align-items: center; gap: 12px; }
        .scene-box {
          width: 64px; height: 64px; border-radius: 18px; flex-shrink: 0;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12);
          display: flex; align-items: center; justify-content: center; padding: 2px;
        }
        .title { font-size: 16px; font-weight: 700; margin: 0; color: #fff; }
        .badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 3px; }
        .pill { font-size: 11px; font-weight: 600; padding: 2px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06); color: #e2e8f0; }
        .pill-alert { background: rgba(239,68,68,0.22); border-color: rgba(239,68,68,0.55); color: #fca5a5; }
        .h-right { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; }
        .chip { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09); border-radius: 12px; padding: 6px 10px; color: #cbd5e1; cursor: pointer; }
        .chip strong { color: #fff; }

        .svg-wrap { width: 100%; overflow-x: auto; }
        svg.main { width: 100%; min-width: 660px; height: auto; display: block; user-select: none; }
        .clickable { cursor: pointer; }
        .clickable:hover rect.card-bg { stroke: rgba(255,255,255,0.38); }

        .rotor-0 { transform-origin: 0px 0px; animation: spinCenter var(--spin, 2s) linear infinite; }
        .rot-slow { transform-origin: 0px 0px; animation: spinCenter 18s linear infinite; }
        .rotor-stop { animation-play-state: paused !important; }
        .compass-needle { transform-origin: 0px 0px; transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }

        .conduit-outer { fill: none; stroke: rgba(255,255,255,0.055); stroke-linecap: round; }
        .aurora-bed { fill: none; stroke-linecap: round; transition: opacity 0.4s ease; }
        .aurora-r1 { fill: none; stroke-linecap: round; stroke-dasharray: 62 178; animation: auroraGlide var(--dur, 2s) linear infinite; transition: opacity 0.4s ease; }
        .aurora-core { fill: none; stroke: #ffffff; stroke-linecap: round; stroke-dasharray: 18 222; opacity: 0.85; animation: auroraGlide var(--dur, 2s) linear infinite; transition: opacity 0.4s ease; }
        .flow-off { opacity: 0 !important; animation-play-state: paused !important; }

        .breath, .s-breath { transform-box: fill-box; transform-origin: center; animation: ambientBreath 3.2s ease-in-out infinite; }
        .c-float { animation: cloudFloat 4.8s ease-in-out infinite; }
        .c-float-r { animation: cloudFloatRev 5.6s ease-in-out infinite; }
        .r-drop { animation: rainFall 1.05s linear infinite; }
        .s-flake { animation: snowFall 2.4s ease-in-out infinite; }
        .bolt { animation: lightningFlash 3.4s infinite; }
        .bolt-glow { animation: lightningFlash 3.4s infinite; }
        .fog-bar { animation: fogSlide 4.2s ease-in-out infinite; }
        .wind-line { stroke-dasharray: 42 48; animation: windDash 1.4s linear infinite; }
        .star { animation: starTwinkle 2.4s ease-in-out infinite; }
        .wave-anim { animation: waveFlow 2.6s linear infinite; }
        .hidden { display: none; }

        .t-title { font-size: 13px; font-weight: 700; fill: #f8fafc; }
        .t-hero { font-size: 27px; font-weight: 800; fill: #ffffff; font-variant-numeric: tabular-nums; }
        .t-big { font-size: 19px; font-weight: 800; fill: #ffffff; font-variant-numeric: tabular-nums; }
        .t-val { font-size: 12px; font-weight: 600; fill: #e2e8f0; font-variant-numeric: tabular-nums; }
        .t-sub { font-size: 12px; font-weight: 500; fill: #94a3b8; font-variant-numeric: tabular-nums; }
      </style>

      <!-- Shared defs for inline weather scene SVGs -->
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
        ${this._config.show_header !== false ? `
        <div class="header">
          <div class="h-left">
            <div>
              <h2 class="title">${this._config.title}</h2>
              <div class="badges">
                <span class="pill" id="cond-pill">Ładowanie pogody...</span>
                <span class="pill pill-alert hidden" id="gust-pill">⚠ Porywy wiatru</span>
              </div>
            </div>
          </div>
          <div class="h-right">
            <div class="chip clickable" data-entity="${e.indoor_temperature}" id="chip-in">🏠 Dom: <strong>—</strong></div>
            <div class="chip clickable" data-entity="${e.outside_battery}" id="chip-bat">🔋 Stacja: <strong>—</strong></div>
          </div>
        </div>` : ""}

        <div class="svg-wrap">
          <svg class="main" viewBox="0 0 1060 500">
            <defs>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              <filter id="glowWide" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
              <linearGradient id="glassCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b" stop-opacity="0.74"/><stop offset="100%" stop-color="#0b1120" stop-opacity="0.90"/></linearGradient>
              <linearGradient id="glassBorder" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.04"/></linearGradient>
              <linearGradient id="gTemp" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
              <linearGradient id="gSun" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#fb923c"/></linearGradient>
              <linearGradient id="gPress" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
              <linearGradient id="gRain" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#22d3ee"/></linearGradient>
              <linearGradient id="rainTank" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.88"/><stop offset="100%" stop-color="#2563eb" stop-opacity="0.82"/></linearGradient>
              <clipPath id="rainClip"><rect x="10" y="14" width="38" height="72" rx="12"/></clipPath>
            </defs>

            <!-- AURORA CONDUITS CONNECTING 4 ZONES TO WIND ROSE -->
            <path d="M 310 140 C 365 140, 378 245, 424 272" class="conduit-outer" stroke-width="14"/>
            <path d="M 310 140 C 365 140, 378 245, 424 272" class="aurora-bed" stroke="url(#gTemp)" stroke-width="10" opacity="0.26" filter="url(#glow)"/>
            <path d="M 310 140 C 365 140, 378 245, 424 272" class="aurora-r1" stroke="url(#gTemp)" stroke-width="5.5" filter="url(#glow)" style="--dur:2.2s"/>

            <path d="M 750 140 C 695 140, 682 245, 636 272" class="conduit-outer" stroke-width="14"/>
            <path id="w-sun-bed" d="M 750 140 C 695 140, 682 245, 636 272" class="aurora-bed" stroke="url(#gSun)" stroke-width="10" opacity="0.28" filter="url(#glow)"/>
            <path id="w-sun-r1" d="M 750 140 C 695 140, 682 245, 636 272" class="aurora-r1" stroke="url(#gSun)" stroke-width="5.5" filter="url(#glow)" style="--dur:1.8s"/>

            <path d="M 310 380 C 365 380, 378 355, 412 345" class="conduit-outer" stroke-width="14"/>
            <path d="M 310 380 C 365 380, 378 355, 412 345" class="aurora-bed" stroke="url(#gPress)" stroke-width="10" opacity="0.24" filter="url(#glow)"/>
            <path d="M 310 380 C 365 380, 378 355, 412 345" class="aurora-r1" stroke="url(#gPress)" stroke-width="5" filter="url(#glow)" style="--dur:2.4s"/>

            <path d="M 750 380 C 695 380, 682 355, 648 345" class="conduit-outer" stroke-width="14"/>
            <path id="w-rain-bed" d="M 750 380 C 695 380, 682 355, 648 345" class="aurora-bed flow-off" stroke="url(#gRain)" stroke-width="11" opacity="0.32" filter="url(#glow)"/>
            <path id="w-rain-r1" d="M 750 380 C 695 380, 682 355, 648 345" class="aurora-r1 flow-off" stroke="url(#gRain)" stroke-width="5.5" filter="url(#glow)" style="--dur:1.3s"/>
            <path id="w-rain-c1" d="M 750 380 C 695 380, 682 355, 648 345" class="aurora-core flow-off" stroke-width="2" style="--dur:1.3s"/>

            <!-- TOP-CENTER HERO: PROMINENT ANIMATED 2.5D WEATHER CONDITION GRAPHIC ABOVE WIND ROSE -->
            <g class="clickable" data-entity="${e.outside_temperature}" transform="translate(410, 6)">
              <rect class="card-bg" width="240" height="156" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <circle id="scene-aura" cx="120" cy="66" r="56" fill="#fbbf24" fill-opacity="0.16" filter="url(#glowWide)" class="breath"/>
              <foreignObject x="54" y="4" width="132" height="122">
                <div xmlns="http://www.w3.org/1999/xhtml" id="scene-box" style="width:132px;height:122px;display:flex;align-items:center;justify-content:center;"></div>
              </foreignObject>
              <text id="scene-label" x="120" y="142" text-anchor="middle" class="t-title" style="fill:#fde047">Ładowanie...</text>
            </g>

            <!-- CENTER-BOTTOM: 360° WIND COMPASS + ZERO-WOBBLE ANEMOMETER -->
            <g class="clickable" data-entity="${e.wind_speed}" transform="translate(530, 334)">
              <circle id="center-aura" cx="0" cy="0" r="144" fill="#38bdf8" fill-opacity="0.14" filter="url(#glowWide)" class="breath"/>
              <circle cx="0" cy="0" r="134" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.8"/>
              <circle cx="0" cy="0" r="115" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.2" stroke-dasharray="3 7"/>
              <text x="0" y="-118" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">N</text>
              <text x="120" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#94a3b8">E</text>
              <text x="0" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#94a3b8">S</text>
              <text x="-120" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#94a3b8">W</text>
              <g id="wind-needle" class="compass-needle">
                <polygon id="needle-tip" points="0,-109 -7,-91 7,-91" fill="#2dd4bf" filter="url(#glow)"/>
              </g>
              <circle cx="0" cy="0" r="88" fill="#050a14" fill-opacity="0.92" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
              <circle id="wind-arc" cx="0" cy="0" r="88" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-dasharray="0 553" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)"/>
              <g transform="translate(0, -45)">
                <circle cx="0" cy="0" r="19" fill="rgba(45,212,191,0.08)" stroke="rgba(45,212,191,0.3)" stroke-width="1.2"/>
                <g id="anem" class="rotor-0 rotor-stop">
                  <g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-13" stroke="#99f6e4" stroke-width="1.8"/><circle cx="0" cy="-14" r="3.4" fill="#2dd4bf"/></g>
                  <g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-13" stroke="#99f6e4" stroke-width="1.8"/><circle cx="0" cy="-14" r="3.4" fill="#2dd4bf"/></g>
                  <g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-13" stroke="#99f6e4" stroke-width="1.8"/><circle cx="0" cy="-14" r="3.4" fill="#2dd4bf"/></g>
                  <circle cx="0" cy="0" r="3.4" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
                </g>
              </g>
              <text id="v-hero-t" x="0" y="10" text-anchor="middle" class="t-hero">—°C</text>
              <text id="v-hero-w" x="0" y="35" text-anchor="middle" class="t-val" style="fill:#5eead4">Wiatr: —</text>
              <text id="v-hero-g" x="0" y="55" text-anchor="middle" class="t-sub">Porywy: —</text>
            </g>

            <!-- TOP-LEFT: OUTDOOR CLIMATE -->
            <g class="clickable" data-entity="${e.outside_temperature}" transform="translate(18, 36)">
              <rect class="card-bg" width="292" height="198" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(46, 52)">
                <circle cx="0" cy="0" r="24" fill="#050a14" stroke="rgba(255,255,255,0.08)" stroke-width="3.5"/>
                <circle id="hum-arc" cx="0" cy="0" r="24" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="0 151" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)"/>
                <text id="v-hum-c" x="0" y="5" text-anchor="middle" font-size="13" font-weight="800" fill="#7dd3fc">—%</text>
              </g>
              <text x="90" y="38" class="t-title">Klimat Zewnętrzny</text>
              <text id="v-out-t" x="90" y="64" class="t-big">— °C</text>
              <text id="v-app-t" x="90" y="84" class="t-sub">Odczuwalna: —</text>
              <line x1="20" y1="104" x2="272" y2="104" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="130" class="t-sub">Chłód wiatru</text><text id="v-chill" x="272" y="130" text-anchor="end" class="t-val" style="fill:#7dd3fc">—</text>
              <text x="20" y="155" class="t-sub">Punkt rosy</text><text id="v-dew" x="272" y="155" text-anchor="end" class="t-val" style="fill:#93c5fd">—</text>
              <text x="20" y="180" class="t-sub">Wilgotność zewn.</text><text id="v-hum-t" x="272" y="180" text-anchor="end" class="t-val" style="fill:#38bdf8">—</text>
            </g>

            <!-- TOP-RIGHT: SUN & UV -->
            <g class="clickable" data-entity="${e.solar_irradiance}" transform="translate(750, 36)">
              <rect class="card-bg" width="292" height="198" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(46, 52)">
                <circle id="sun-orb" cx="0" cy="0" r="24" fill="#f59e0b" fill-opacity="0.2" filter="url(#glow)" class="s-breath"/>
                <circle cx="0" cy="0" r="13" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>
              </g>
              <text x="90" y="38" class="t-title">Słońce i Indeks UV</text>
              <text id="v-solar" x="90" y="64" class="t-big" style="fill:#fde047">— W/m²</text>
              <text id="v-uv-l" x="90" y="84" class="t-sub">Indeks UV: —</text>
              <line x1="20" y1="104" x2="272" y2="104" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="128" class="t-sub">Skala UV (0 — 11+)</text><text id="v-uv-n" x="272" y="128" text-anchor="end" class="t-val" style="fill:#fbbf24">—</text>
              <rect x="20" y="140" width="252" height="10" rx="5" fill="url(#gTemp)" opacity="0.85"/>
              <circle id="uv-dot" cx="20" cy="145" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" filter="url(#glow)"/>
              <text x="20" y="178" class="t-sub">Nasłonecznienie</text><text id="v-sol-txt" x="272" y="178" text-anchor="end" class="t-val" style="fill:#4ade80">—</text>
            </g>

            <!-- BOTTOM-LEFT: PRESSURE -->
            <g class="clickable" data-entity="${e.barometric_pressure}" transform="translate(18, 272)">
              <rect class="card-bg" width="292" height="198" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(48, 54)">
                <circle cx="0" cy="0" r="24" fill="#050a14" stroke="rgba(255,255,255,0.08)" stroke-width="3.5"/>
                <circle id="baro-arc" cx="0" cy="0" r="24" fill="none" stroke="#818cf8" stroke-width="3.5" stroke-dasharray="0 151" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)"/>
                <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#a5b4fc">hPa</text>
              </g>
              <text x="90" y="38" class="t-title">Ciśnienie Atmosferyczne</text>
              <text id="v-baro" x="90" y="64" class="t-big" style="fill:#a5b4fc">— hPa</text>
              <text id="v-baro-st" x="90" y="84" class="t-sub">Zakres: 970 — 1050 hPa</text>
              <line x1="20" y1="108" x2="272" y2="108" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="138" class="t-sub">Kierunek wiatru</text><text id="v-dir-t" x="272" y="138" text-anchor="end" class="t-val">—</text>
              <text x="20" y="166" class="t-sub">Porywy wiatru</text><text id="v-gust-t" x="272" y="166" text-anchor="end" class="t-val">—</text>
            </g>

            <!-- BOTTOM-RIGHT: RAIN GAUGE -->
            <g class="clickable" data-entity="${e.daily_precipitation}" transform="translate(750, 272)">
              <rect class="card-bg" width="292" height="198" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(14, 14)">
                <g id="rain-lines" class="hidden" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round">
                  <line x1="16" y1="6" x2="12" y2="18" class="r-drop"/>
                  <line x1="28" y1="2" x2="24" y2="14" class="r-drop" style="animation-delay:0.35s"/>
                  <line x1="40" y1="8" x2="36" y2="20" class="r-drop" style="animation-delay:0.7s"/>
                </g>
                <g clip-path="url(#rainClip)">
                  <rect id="rain-fill" x="10" y="76" width="38" height="12" fill="url(#rainTank)"/>
                  <path d="M0 72 Q11 68 22 72 T44 72 T66 72 T88 72 L88 90 L0 90 Z" fill="#ffffff" fill-opacity="0.16" class="wave-anim"/>
                </g>
                <rect x="10" y="14" width="38" height="72" rx="12" fill="none" stroke="#60a5fa" stroke-opacity="0.65" stroke-width="1.8"/>
              </g>
              <text x="76" y="38" class="t-title">Opady i Deszczomierz</text>
              <text id="v-rain" x="76" y="64" class="t-big" style="fill:#7dd3fc">— mm/h</text>
              <text id="v-rain-d" x="76" y="84" class="t-sub">Dziś: —</text>
              <line x1="20" y1="106" x2="272" y2="106" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="132" class="t-sub">Godzina / Tydzień</text><text id="v-rain-hw" x="272" y="132" text-anchor="end" class="t-val">—</text>
              <text x="20" y="156" class="t-sub">Miesiąc / Rok</text><text id="v-rain-my" x="272" y="156" text-anchor="end" class="t-val">—</text>
              <text x="20" y="180" class="t-sub">Status opadów</text><text id="v-rain-st" x="272" y="180" text-anchor="end" class="t-val" style="fill:#34d399">Sucho</text>
            </g>
          </svg>
        </div>
      </ha-card>
    `;

    this.shadowRoot.querySelectorAll(".clickable").forEach((el) => {
      el.addEventListener("click", () => openMoreInfo(this, el.dataset.entity));
    });
  }

  _updateValues() {
    if (!this._hass) return;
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
    const rainH = numState(h, e.hourly_precipitation, 0);
    const rainD = numState(h, e.daily_precipitation, 0);
    const rainW = numState(h, e.weekly_precipitation, 0);
    const rainM = numState(h, e.monthly_precipitation, 0);
    const rainY = numState(h, e.yearly_precipitation, 0);
    const gustLimit = Number(this._config.gust_alert_threshold) || 40;
    const isStorm = gust >= gustLimit;

    // Auto-detected animated weather scene (correlated with PV + SWS irradiance)
    const scene = this._detectScene(temp, hum, dew, solar, rain, gust);
    const card = $("card");
    card.style.setProperty("--ambient-glow", scene.glow);
    card.style.setProperty("--stage-border", scene.border);
    $("center-aura").setAttribute("fill", scene.color);
    if ($("scene-aura")) $("scene-aura").setAttribute("fill", scene.color);
    if ($("scene-label")) {
      $("scene-label").textContent = scene.label;
      $("scene-label").style.fill = scene.color;
    }

    if ($("scene-box") && this._lastScene !== scene.id) {
      this._lastScene = scene.id;
      $("scene-box").innerHTML = WEATHER_SCENE_SVGS[scene.id] || WEATHER_SCENE_SVGS.partly;
    }
    if ($("cond-pill")) {
      const cloudBadge = scene.sky && scene.sky.cloudPct !== null ? ` · Zachm. ~${scene.sky.cloudPct}% (${scene.sky.source})` : "";
      $("cond-pill").textContent = `${scene.label}${cloudBadge}`;
      $("cond-pill").style.color = scene.color;
      $("cond-pill").style.borderColor = scene.border;
      $("gust-pill").classList.toggle("hidden", !isStorm);
      const inT = numState(h, e.indoor_temperature);
      const inH = numState(h, e.indoor_humidity);
      $("chip-in").innerHTML = `🏠 Dom: <strong>${fmt(inT, 1, "°C")}</strong> · ${fmt(inH, 0, "%")}`;
      $("chip-bat").innerHTML = `🔋 Konsola: <strong>${strState(h, e.console_battery)}</strong> · Zewn.: <strong>${strState(h, e.outside_battery)}</strong>`;
    }

    // Center compass & anemometer
    $("wind-needle").style.transform = `rotate(${dir}deg)`;
    $("needle-tip").setAttribute("fill", isStorm ? "#f87171" : "#2dd4bf");
    $("wind-arc").setAttribute("stroke-dasharray", `${Math.min(553, Math.round((wind / 75) * 553))} 553`);
    $("wind-arc").setAttribute("stroke", isStorm ? "#ef4444" : "#2dd4bf");
    const anem = $("anem");
    anem.classList.toggle("rotor-stop", wind < 0.5);
    anem.style.setProperty("--spin", `${Math.max(0.35, 3.0 - Math.min(1, wind / 70) * 2.6).toFixed(2)}s`);

    const tCol = temp === null ? "#ffffff" : temp <= 0 ? "#60a5fa" : temp < 12 ? "#22d3ee" : temp < 24 ? "#4ade80" : "#f87171";
    $("v-hero-t").textContent = fmt(temp, 1, "°C");
    $("v-hero-t").style.fill = tCol;
    $("v-hero-w").textContent = `Wiatr: ${strState(h, e.wind_speed)} ${bearing ? `(${bearing})` : ""}`;
    $("v-hero-g").textContent = `Porywy: ${strState(h, e.wind_gust)} • ${Math.round(dir)}°`;

    // Outdoor
    $("v-out-t").textContent = fmt(temp, 1, " °C");
    $("v-out-t").style.fill = tCol;
    $("v-app-t").textContent = `Odczuwalna: ${fmt(app, 1, " °C")}`;
    $("v-chill").textContent = fmt(chill, 1, " °C");
    $("v-dew").textContent = fmt(dew, 1, " °C");
    $("v-hum-c").textContent = fmt(hum, 0, "%");
    $("v-hum-t").textContent = fmt(hum, 0, "% RH");
    $("hum-arc").setAttribute("stroke-dasharray", `${hum !== null ? Math.round((hum / 100) * 151) : 0} 151`);

    // Sun & UV + PV Cloud Correlation
    $("v-solar").textContent = `${fmt(solar, 0, " W/m²")}`;
    const uvTxt = uv < 3 ? "Niski" : uv < 6 ? "Umiark." : uv < 8 ? "Wysoki" : "B. wysoki";
    $("v-uv-l").textContent = `Indeks UV: ${fmt(uv, 1)} (${uvTxt})`;
    $("v-uv-n").textContent = `${fmt(uv, 1)} / 11`;
    $("uv-dot").setAttribute("cx", (20 + Math.min(1, uv / 11) * 252).toFixed(1));
    if (scene.sky && !scene.sky.isNight && scene.sky.cloudPct !== null) {
      const pvStr = scene.sky.pvKw !== null ? ` · PV ${scene.sky.pvKw.toFixed(1)}kW` : "";
      $("v-sol-txt").textContent = `Zachm. ~${scene.sky.cloudPct}%${pvStr}`;
    } else {
      $("v-sol-txt").textContent = "Noc / Brak";
    }
    $("sun-orb").setAttribute("fill-opacity", solar > 50 ? "0.28" : "0.05");
    ["w-sun-bed", "w-sun-r1"].forEach((id) => $(id).classList.toggle("flow-off", solar <= 40));

    // Barometer
    $("v-baro").textContent = fmt(baro, 0, " hPa");
    const bPct = baro !== null ? Math.max(0.05, Math.min(1, (baro - 970) / 80)) : 0;
    $("baro-arc").setAttribute("stroke-dasharray", `${Math.round(bPct * 151)} 151`);
    $("v-dir-t").textContent = `${Math.round(dir)}° ${bearing ? `(${bearing})` : ""}`;
    $("v-gust-t").textContent = strState(h, e.wind_gust);

    // Rain
    $("v-rain").textContent = `${fmt(rain, 1, " mm/h")}`;
    $("v-rain-d").textContent = `Dziś: ${fmt(rainD, 1, " mm")}`;
    $("v-rain-hw").textContent = `${fmt(rainH, 1, " mm")} · ${fmt(rainW, 1, " mm")}`;
    $("v-rain-my").textContent = `${fmt(rainM, 1, " mm")} · ${fmt(rainY, 0, " mm")}`;
    $("v-rain-st").textContent = rain > 0 ? "Pada deszcz!" : "Sucho";
    $("v-rain-st").style.fill = rain > 0 ? "#60a5fa" : "#34d399";
    $("rain-lines").classList.toggle("hidden", rain <= 0);
    const fillH = Math.min(68, Math.max(8, Math.round((rainD / 30) * 68)));
    $("rain-fill").setAttribute("y", 86 - fillH);
    $("rain-fill").setAttribute("height", fillH);
    ["w-rain-bed", "w-rain-r1", "w-rain-c1"].forEach((id) => $(id).classList.toggle("flow-off", rain <= 0));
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
  const lwz = cfg.lwz_prefix || "kotlownia_stiebel_eltron_lwz_x04_sol_";
  return {
    pv_total: `sensor.system_solax_developer_mppttotal_input_power_device_${inv}`,
    mppt1: `sensor.system_solax_developer_mppt_map_mppt1_power_device_${inv}`,
    mppt2: `sensor.system_solax_developer_mppt_map_mppt2_power_device_${inv}`,
    ac_power: "sensor.system_solax_developer_system_ac_power_solax",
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
    daily_import: `sensor.system_solax_developer_plant_${plant}_daily_imported`,
    daily_export: `sensor.system_solax_developer_plant_${plant}_daily_exported`,
    // Heat pump energy correlation (Stiebel Eltron LWZ)
    hp_consumed_co: lwz ? `sensor.${lwz}consumed_heating` : "",
    hp_consumed_cwu: lwz ? `sensor.${lwz}consumed_water_heating` : "",
    hp_compressor: lwz ? `binary_sensor.${lwz}compressor` : "",
    hp_freq: lwz ? `sensor.${lwz}compressor_frequency` : "",
  };
}

class AuroraSolaxHubCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
    this._rendered = false;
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
      show_header: true,
      ...config,
    };
    this._entities = {
      ...defaultSolaxEntities(this._config),
      ...(this._config.entities || {}),
    };
    this._rendered = false;
    this._renderSkeleton();
    if (this._hass) this._updateValues();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) this._renderSkeleton();
    this._updateValues();
  }

  getCardSize() {
    return 8;
  }

  _setFlow(ids, on) {
    ids.forEach((id) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.classList.toggle("flow-off", !on);
    });
  }

  _renderSkeleton() {
    this._rendered = true;
    const e = this._entities;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif); }
        @keyframes auroraGlide { 0% { stroke-dashoffset: 240; } 100% { stroke-dashoffset: 0; } }
        @keyframes auroraGlideRev { 0% { stroke-dashoffset: -240; } 100% { stroke-dashoffset: 0; } }
        @keyframes ambientBreath { 0%, 100% { opacity: 0.45; transform: scale(0.97); } 50% { opacity: 0.92; transform: scale(1.04); } }
        @keyframes shimmerSweep { 0% { transform: translateX(-80px) skewX(-24deg); opacity: 0; } 22% { opacity: 0.3; } 46% { opacity: 0; } 100% { transform: translateX(170px) skewX(-24deg); opacity: 0; } }
        @keyframes waveFlow { 0% { transform: translateX(0); } 100% { transform: translateX(-40px); } }
        @keyframes pulseLed { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }

        ha-card {
          background:
            radial-gradient(56% 52% at 50% 42%, var(--ambient-glow, rgba(250,204,21,0.16)), transparent 70%),
            radial-gradient(42% 45% at 50% 90%, rgba(34,197,94,0.10), transparent 65%),
            radial-gradient(42% 45% at 86% 45%, rgba(59,130,246,0.09), transparent 65%),
            linear-gradient(165deg, #060911 0%, #0a101d 52%, #05080f 100%) !important;
          border: 1px solid var(--stage-border, rgba(250,204,21,0.42)) !important;
          border-radius: 26px !important;
          box-shadow: 0 24px 64px rgba(0,0,0,0.55), 0 0 32px var(--stage-shadow, rgba(250,204,21,0.15)), inset 0 1px 0 rgba(255,255,255,0.12) !important;
          padding: 18px;
          color: #f8fafc;
          overflow: hidden;
          transition: border-color 0.5s ease;
        }
        .header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
        .h-left { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .title { font-size: 16px; font-weight: 700; margin: 0; color: #fff; }
        .pill { font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06); color: #e2e8f0; }
        .pill-hp { background: rgba(249,115,22,0.18); border-color: rgba(251,146,60,0.45); color: #fdba74; cursor: pointer; }
        .pill-alert { background: rgba(239,68,68,0.22); border-color: rgba(239,68,68,0.55); color: #fca5a5; }
        .btn-ctrl { cursor: pointer; font-size: 12px; font-weight: 600; color: #f8fafc; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); border-radius: 12px; padding: 6px 12px; }
        .btn-ctrl:hover { background: rgba(255,255,255,0.16); }

        .svg-wrap { width: 100%; overflow-x: auto; }
        svg { width: 100%; min-width: 680px; height: auto; display: block; user-select: none; }
        .clickable { cursor: pointer; }
        .clickable:hover rect.card-bg { stroke: rgba(255,255,255,0.38); }

        .conduit-outer { fill: none; stroke: rgba(255,255,255,0.055); stroke-linecap: round; }
        .conduit-spec { fill: none; stroke: rgba(255,255,255,0.11); stroke-width: 1; stroke-linecap: round; }
        .aurora-bed { fill: none; stroke-linecap: round; transition: opacity 0.4s ease; }
        .aurora-r1 { fill: none; stroke-linecap: round; stroke-dasharray: 62 178; animation: auroraGlide var(--dur, 1.5s) linear infinite; transition: opacity 0.4s ease; }
        .aurora-r1-rev { fill: none; stroke-linecap: round; stroke-dasharray: 62 178; animation: auroraGlideRev var(--dur, 1.5s) linear infinite; transition: opacity 0.4s ease; }
        .aurora-core { fill: none; stroke: #ffffff; stroke-linecap: round; stroke-dasharray: 18 222; opacity: 0.88; animation: auroraGlide var(--dur, 1.5s) linear infinite; transition: opacity 0.4s ease; }
        .aurora-core-rev { fill: none; stroke: #ffffff; stroke-linecap: round; stroke-dasharray: 18 222; opacity: 0.88; animation: auroraGlideRev var(--dur, 1.5s) linear infinite; transition: opacity 0.4s ease; }
        .flow-off { opacity: 0 !important; animation-play-state: paused !important; }
        .breath { transform-box: fill-box; transform-origin: center; animation: ambientBreath 3s ease-in-out infinite; }
        .shimmer { animation: shimmerSweep 4.8s ease-in-out infinite; }
        .wave-anim { animation: waveFlow 2.4s linear infinite; }
        .led-pulse { animation: pulseLed 1.8s ease-in-out infinite; }
        .hidden { display: none; }

        .t-title { font-size: 13px; font-weight: 700; fill: #f8fafc; }
        .t-big { font-size: 19px; font-weight: 800; fill: #ffffff; font-variant-numeric: tabular-nums; }
        .t-val { font-size: 12px; font-weight: 600; fill: #e2e8f0; font-variant-numeric: tabular-nums; }
        .t-sub { font-size: 12px; font-weight: 500; fill: #94a3b8; font-variant-numeric: tabular-nums; }
      </style>

      <ha-card id="card">
        ${this._config.show_header !== false ? `
        <div class="header">
          <div class="h-left">
            <h2 class="title">${this._config.title}</h2>
            <span class="pill" id="st-pill">Ładowanie...</span>
            <span class="pill pill-hp clickable" data-entity="${e.hp_consumed_co}" id="hp-pill">🔥 Pompa ciepła: —</span>
            <span class="pill pill-alert hidden" id="v-pill">⚠ Napięcie ≥ 250V</span>
          </div>
          ${this._config.popup_hash ? `<button class="btn-ctrl" id="btn-diag">⚙ Diagnostyka / Live</button>` : ""}
        </div>` : ""}

        <div class="svg-wrap">
          <svg viewBox="0 0 1060 510">
            <defs>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              <filter id="glowWide" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
              <linearGradient id="glassCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b" stop-opacity="0.72"/><stop offset="100%" stop-color="#0b1120" stop-opacity="0.90"/></linearGradient>
              <linearGradient id="glassBorder" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.04"/></linearGradient>
              <linearGradient id="solaxChassis" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
              <linearGradient id="solaxVisor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#020617"/></linearGradient>
              <linearGradient id="tp30Body" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="70%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>
              <linearGradient id="pvCell" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="45%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
              <linearGradient id="houseWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
              <linearGradient id="houseSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
              <linearGradient id="houseRoof" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
              <linearGradient id="winGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>

              <linearGradient id="gPv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
              <linearGradient id="gHome" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
              <linearGradient id="gBatChg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#86efac"/><stop offset="100%" stop-color="#22c55e"/></linearGradient>
              <linearGradient id="gBatDis" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
              <linearGradient id="gGridExp" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#10b981"/></linearGradient>
              <linearGradient id="gGridImp" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#ef4444"/></linearGradient>
              <linearGradient id="batBarGrad" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#4ade80"/></linearGradient>

              <clipPath id="pvSheenClip"><polygon points="10,16 74,6 84,56 16,66"/></clipPath>
              <clipPath id="invSheenClip"><rect x="14" y="6" width="144" height="176" rx="18"/></clipPath>
              <clipPath id="batBarClip"><rect x="33" y="24" width="12" height="54" rx="4"/></clipPath>
            </defs>

            <!-- BIDIRECTIONAL AURORA CONDUITS -->
            <path d="M 530 112 L 530 152" class="conduit-outer" stroke-width="16"/>
            <path id="f-pv-bed" d="M 530 112 L 530 152" class="aurora-bed flow-off" stroke="url(#gPv)" stroke-width="13" opacity="0.34" filter="url(#glow)"/>
            <path id="f-pv-r1" d="M 530 112 L 530 152" class="aurora-r1 flow-off" stroke="url(#gPv)" stroke-width="7" filter="url(#glow)" style="--dur:1.2s"/>
            <path id="f-pv-c1" d="M 530 112 L 530 152" class="aurora-core flow-off" stroke-width="2.2" style="--dur:1.2s"/>

            <path d="M 412 254 L 278 254" class="conduit-outer" stroke-width="16"/>
            <path d="M 412 247 L 278 247" class="conduit-spec"/>
            <path id="f-hm-bed" d="M 412 254 L 278 254" class="aurora-bed flow-off" stroke="url(#gHome)" stroke-width="12" opacity="0.28" filter="url(#glow)"/>
            <path id="f-hm-r1" d="M 412 254 L 278 254" class="aurora-r1 flow-off" stroke="url(#gHome)" stroke-width="6.5" filter="url(#glow)" style="--dur:1.5s"/>
            <path id="f-hm-c1" d="M 412 254 L 278 254" class="aurora-core flow-off" stroke-width="2" style="--dur:1.5s"/>

            <path d="M 648 254 L 782 254" class="conduit-outer" stroke-width="16"/>
            <path d="M 648 247 L 782 247" class="conduit-spec"/>
            <path id="f-ge-bed" d="M 648 254 L 782 254" class="aurora-bed flow-off" stroke="url(#gGridExp)" stroke-width="12" opacity="0.3" filter="url(#glow)"/>
            <path id="f-ge-r1" d="M 648 254 L 782 254" class="aurora-r1 flow-off" stroke="url(#gGridExp)" stroke-width="6.5" filter="url(#glow)" style="--dur:1.3s"/>
            <path id="f-ge-c1" d="M 648 254 L 782 254" class="aurora-core flow-off" stroke-width="2" style="--dur:1.3s"/>

            <path id="f-gi-bed" d="M 648 254 L 782 254" class="aurora-bed flow-off" stroke="url(#gGridImp)" stroke-width="12" opacity="0.32" filter="url(#glow)"/>
            <path id="f-gi-r1" d="M 648 254 L 782 254" class="aurora-r1-rev flow-off" stroke="url(#gGridImp)" stroke-width="6.5" filter="url(#glow)" style="--dur:1.3s"/>
            <path id="f-gi-c1" d="M 648 254 L 782 254" class="aurora-core-rev flow-off" stroke-width="2" style="--dur:1.3s"/>

            <path d="M 530 356 L 530 392" class="conduit-outer" stroke-width="16"/>
            <path id="f-bc-bed" d="M 530 356 L 530 392" class="aurora-bed flow-off" stroke="url(#gBatChg)" stroke-width="13" opacity="0.32" filter="url(#glow)"/>
            <path id="f-bc-r1" d="M 530 356 L 530 392" class="aurora-r1 flow-off" stroke="url(#gBatChg)" stroke-width="7" filter="url(#glow)" style="--dur:1.3s"/>
            <path id="f-bc-c1" d="M 530 356 L 530 392" class="aurora-core flow-off" stroke-width="2.2" style="--dur:1.3s"/>

            <path id="f-bd-bed" d="M 530 356 L 530 392" class="aurora-bed flow-off" stroke="url(#gBatDis)" stroke-width="13" opacity="0.34" filter="url(#glow)"/>
            <path id="f-bd-r1" d="M 530 356 L 530 392" class="aurora-r1-rev flow-off" stroke="url(#gBatDis)" stroke-width="7" filter="url(#glow)" style="--dur:1.3s"/>
            <path id="f-bd-c1" d="M 530 356 L 530 392" class="aurora-core-rev flow-off" stroke-width="2.2" style="--dur:1.3s"/>

            <!-- 1. TOP NODE: 2.5D MONOCRYSTALLINE SOLAR ARRAY -->
            <g class="clickable" data-entity="${e.pv_total}" transform="translate(300, 6)">
              <rect class="card-bg" width="460" height="106" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(14, 14)">
                <circle id="pv-sun" cx="76" cy="14" r="22" fill="#facc15" fill-opacity="0.22" filter="url(#glow)" class="breath"/>
                <circle cx="76" cy="14" r="8" fill="#fef08a" filter="url(#glow)"/>
                <path d="M22 66 L16 74 M72 58 L76 68" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                <polygon points="8,14 76,4 87,58 14,68" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1"/>
                <polygon points="11,17 73,8 83,55 17,64" fill="url(#pvCell)"/>
                <g stroke="#60a5fa" stroke-opacity="0.55" stroke-width="1">
                  <line x1="27" y1="15" x2="34" y2="62"/><line x1="43" y1="12" x2="50" y2="60"/><line x1="59" y1="10" x2="67" y2="57"/>
                  <line x1="13" y1="33" x2="77" y2="24"/><line x1="15" y1="49" x2="80" y2="40"/>
                </g>
                <g clip-path="url(#pvSheenClip)"><rect x="0" y="0" width="24" height="80" fill="#ffffff" fill-opacity="0.26" class="shimmer"/></g>
              </g>
              <text x="114" y="34" class="t-title">Panele PV (DC)</text>
              <text id="v-pv" x="114" y="61" class="t-big" style="fill:#fde047">— W</text>
              <text id="v-pv-sub" x="114" y="83" class="t-sub">Dziś: — kWh</text>
              <line x1="296" y1="18" x2="296" y2="88" stroke="rgba(255,255,255,0.1)"/>
              <text x="312" y="32" class="t-sub">String 1</text><text id="v-s1" x="442" y="32" text-anchor="end" class="t-val" style="fill:#fde047">—</text>
              <rect x="312" y="40" width="130" height="6" rx="3" fill="rgba(255,255,255,0.08)"/>
              <rect id="bar-s1" x="312" y="40" width="0" height="6" rx="3" fill="#facc15"/>
              <text x="312" y="70" class="t-sub">String 2</text><text id="v-s2" x="442" y="70" text-anchor="end" class="t-val" style="fill:#fb923c">—</text>
              <rect x="312" y="78" width="130" height="6" rx="3" fill="rgba(255,255,255,0.08)"/>
              <rect id="bar-s2" x="312" y="78" width="0" height="6" rx="3" fill="#fb923c"/>
            </g>

            <!-- 2. CENTER HERO: 2.5D SOLAX X3 HYBRID G4 INVERTER -->
            <g class="clickable" data-entity="${e.inv_status}" transform="translate(412, 152)">
              <ellipse id="center-aura" cx="118" cy="102" rx="138" ry="110" fill="#facc15" fill-opacity="0.16" filter="url(#glowWide)" class="breath"/>
              <rect class="card-bg" width="236" height="204" rx="28" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.6"/>
              <g transform="translate(32, 10)">
                <rect x="6" y="22" width="10" height="142" rx="3" fill="#334155"/>
                <rect x="156" y="22" width="10" height="142" rx="3" fill="#1e293b"/>
                <rect x="34" y="178" width="10" height="8" rx="2" fill="#475569"/>
                <rect x="52" y="178" width="10" height="8" rx="2" fill="#475569"/>
                <rect x="110" y="178" width="12" height="8" rx="2" fill="#334155"/>
                <rect x="128" y="178" width="10" height="8" rx="2" fill="#334155"/>
                <rect x="14" y="6" width="144" height="174" rx="18" fill="url(#solaxChassis)" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.2"/>
                <path d="M 24 20 Q 86 12 148 20 L 148 144 Q 86 154 24 144 Z" fill="url(#solaxVisor)" stroke="#475569" stroke-width="1"/>
                <g clip-path="url(#invSheenClip)"><rect x="0" y="0" width="34" height="180" fill="#ffffff" fill-opacity="0.22" class="shimmer"/></g>
                <text x="86" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#e2e8f0" letter-spacing="1.5">SOLAX X3</text>
                <rect id="inv-led" x="48" y="44" width="76" height="4" rx="2" fill="#facc15" filter="url(#glow)" class="led-pulse"/>
                <g transform="translate(86, 98)">
                  <circle cx="0" cy="0" r="34" fill="#020617" stroke="rgba(255,255,255,0.1)" stroke-width="4"/>
                  <circle id="inv-ring" cx="0" cy="0" r="34" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="0 214" stroke-linecap="round" transform="rotate(-90)" filter="url(#glow)"/>
                  <text id="v-eff" x="0" y="-1" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">—%</text>
                  <text id="v-inv-t" x="0" y="15" text-anchor="middle" font-size="10" fill="#94a3b8">— °C</text>
                </g>
                <text id="v-inv-st" x="86" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">HYBRID G4</text>
              </g>
            </g>

            <!-- 3. LEFT NODE: 2.5D SMART HOME + 3 PHASES + HEAT PUMP CONSUMPTION -->
            <g class="clickable" data-entity="${e.ac_power}" transform="translate(16, 142)">
              <rect class="card-bg" width="262" height="224" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(14, 16)">
                <ellipse cx="42" cy="70" rx="38" ry="7" fill="#020617" fill-opacity="0.65"/>
                <polygon points="56,34 80,26 80,68 56,72" fill="url(#houseSide)"/>
                <polygon points="12,34 56,34 56,72 12,72" fill="url(#houseWall)"/>
                <polygon points="4,36 34,12 64,36" fill="url(#houseRoof)" stroke="#64748b" stroke-width="1.2"/>
                <polygon points="34,12 60,6 86,27 64,36" fill="#1e293b" stroke="#475569" stroke-width="1"/>
                <rect id="win-1" x="18" y="42" width="14" height="14" rx="2" fill="url(#winGlow)" filter="url(#glow)"/>
                <rect x="38" y="42" width="12" height="26" rx="2" fill="#38bdf8" fill-opacity="0.85" filter="url(#glow)"/>
                <polygon points="62,42 74,38 74,56 62,59" fill="url(#winGlow)" fill-opacity="0.75"/>
              </g>
              <text x="108" y="40" class="t-title">Dom (Odbiory AC)</text>
              <text id="v-hm" x="108" y="66" class="t-big">— W</text>
              <text id="v-hm-hp-st" x="108" y="86" class="t-sub">PC: —</text>
              <line x1="20" y1="108" x2="242" y2="108" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="132" class="t-sub">Faza L1</text><text id="v-l1" x="242" y="132" text-anchor="end" class="t-val" style="fill:#fbbf24">—</text>
              <text x="20" y="154" class="t-sub">Faza L2</text><text id="v-l2" x="242" y="154" text-anchor="end" class="t-val" style="fill:#38bdf8">—</text>
              <text x="20" y="176" class="t-sub">Faza L3</text><text id="v-l3" x="242" y="176" text-anchor="end" class="t-val" style="fill:#a855f7">—</text>
              <line x1="20" y1="190" x2="242" y2="190" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="210" class="t-val" style="fill:#fdba74">🔥 Pompa ciepła dziś</text>
              <text id="v-hp-kwh" x="242" y="210" text-anchor="end" class="t-val" style="fill:#fdba74">— kWh</text>
            </g>

            <!-- 4. RIGHT NODE: STEEL LATTICE HV PYLON + 3-PHASE VOLTAGE -->
            <g class="clickable" data-entity="${e.grid_power}" transform="translate(782, 142)">
              <rect class="card-bg" width="262" height="224" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(14, 14)">
                <circle id="grid-aura" cx="40" cy="40" r="30" fill="#22c55e" fill-opacity="0.16" filter="url(#glow)" class="breath"/>
                <path d="M 4 28 Q 10 34 16 28 M 64 28 Q 70 34 76 28 M 0 46 Q 8 53 14 46 M 66 46 Q 72 53 80 46" stroke="#64748b" stroke-width="1.2" fill="none"/>
                <g id="grid-ico" stroke="#4ade80" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M 40 6 L 22 76 M 40 6 L 58 76 M 16 26 H 64 M 26 20 L 16 26 M 54 20 L 64 26 M 12 44 H 68 M 24 37 L 12 44 M 56 37 L 68 44"/>
                  <path d="M 33 26 L 49 44 M 47 26 L 31 44 M 30 44 L 53 62 M 50 44 L 27 62 M 26 62 L 57 76 M 54 62 L 23 76" stroke-width="1.3" opacity="0.85"/>
                  <line x1="16" y1="26" x2="16" y2="32" stroke="#e2e8f0" stroke-width="2.4"/><line x1="64" y1="26" x2="64" y2="32" stroke="#e2e8f0" stroke-width="2.4"/>
                  <line x1="12" y1="44" x2="12" y2="50" stroke="#e2e8f0" stroke-width="2.4"/><line x1="68" y1="44" x2="68" y2="50" stroke="#e2e8f0" stroke-width="2.4"/>
                </g>
              </g>
              <text x="104" y="40" class="t-title">Sieć Energetyczna</text>
              <text id="v-grid" x="104" y="66" class="t-big">— W</text>
              <text id="v-grid-st" x="104" y="86" class="t-sub">—</text>
              <line x1="20" y1="108" x2="242" y2="108" stroke="rgba(255,255,255,0.08)"/>
              <text x="20" y="134" class="t-sub">Napięcia L1 / L2 / L3</text>
              <text id="v-volts" x="20" y="158" class="t-val" style="fill:#7dd3fc">—</text>
              <text x="20" y="186" class="t-sub">Limit zabezpieczenia</text><text x="242" y="186" text-anchor="end" class="t-sub">253.0 V</text>
              <text x="20" y="210" class="t-sub">Dziś Imp / Eksp</text><text id="v-grid-day" x="242" y="210" text-anchor="end" class="t-val">—</text>
            </g>

            <!-- 5. BOTTOM NODE: 2.5D SOLAX TRIPLE POWER T30 STACKED BATTERY -->
            <g class="clickable" data-entity="${e.bat_soc}" transform="translate(300, 392)">
              <rect class="card-bg" width="460" height="106" rx="26" fill="url(#glassCard)" stroke="url(#glassBorder)" stroke-width="1.5"/>
              <g transform="translate(18, 12)">
                <polygon points="68,8 80,14 80,82 68,86" fill="#1e293b" stroke="#475569" stroke-width="0.8"/>
                <rect x="10" y="6" width="58" height="18" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
                <circle cx="22" cy="15" r="2.5" fill="#4ade80" filter="url(#glow)" class="led-pulse"/>
                <rect x="10" y="26" width="58" height="18" rx="3" fill="url(#tp30Body)"/>
                <rect x="10" y="46" width="58" height="18" rx="3" fill="url(#tp30Body)"/>
                <rect x="10" y="66" width="58" height="18" rx="3" fill="url(#tp30Body)"/>
                <rect x="31" y="22" width="16" height="58" rx="5" fill="#020617" stroke="#475569" stroke-width="1"/>
                <g clip-path="url(#batBarClip)">
                  <rect id="bat-fill" x="33" y="68" width="12" height="10" fill="url(#batBarGrad)" filter="url(#glow)"/>
                  <path d="M25 34 Q33 30 41 34 T57 34 L57 46 L25 46 Z" fill="#ffffff" fill-opacity="0.24" class="wave-anim"/>
                </g>
              </g>
              <text x="114" y="34" class="t-title">Magazyn SolaX Triple Power T30</text>
              <text id="v-soc" x="114" y="62" class="t-big" style="fill:#4ade80">—%</text>
              <text id="v-bat-sub" x="114" y="84" class="t-sub">Zapas: —</text>
              <line x1="306" y1="18" x2="306" y2="88" stroke="rgba(255,255,255,0.1)"/>
              <text x="324" y="38" class="t-sub">Moc baterii</text>
              <text id="v-bat-w" x="324" y="66" class="t-big">— W</text>
              <text id="v-bat-st" x="324" y="84" class="t-sub">Czuwanie</text>
            </g>
          </svg>
        </div>
      </ha-card>
    `;

    const diagBtn = this.shadowRoot.getElementById("btn-diag");
    if (diagBtn) diagBtn.addEventListener("click", () => navigateTo(this._config.popup_hash));
    this.shadowRoot.querySelectorAll(".clickable").forEach((el) => {
      el.addEventListener("click", () => openMoreInfo(this, el.dataset.entity));
    });
  }

  _updateValues() {
    if (!this._hass) return;
    const h = this._hass;
    const e = this._entities;
    const $ = (id) => this.shadowRoot.getElementById(id);

    const pv = numState(h, e.pv_total, 0);
    const s1 = numState(h, e.mppt1, 0);
    const s2 = numState(h, e.mppt2, 0);
    const hm = numState(h, e.ac_power, 0);
    const grid = numState(h, e.grid_power, 0);
    const batW = numState(h, e.bat_power, 0);
    const soc = numState(h, e.bat_soc, 0);
    const peak = Number(this._config.pv_peak_w) || 10000;

    // PV
    $("v-pv").textContent = `${Math.round(pv).toLocaleString("pl-PL")} W`;
    $("v-pv-sub").textContent = `${Math.round((pv / peak) * 100)}% mocy • Dziś ${fmt(numState(h, e.daily_yield), 1, " kWh")}`;
    $("v-s1").textContent = `${Math.round(s1)} W`;
    $("v-s2").textContent = `${Math.round(s2)} W`;
    $("bar-s1").setAttribute("width", Math.min(130, Math.round((s1 / (peak * 0.55)) * 130)));
    $("bar-s2").setAttribute("width", Math.min(130, Math.round((s2 / (peak * 0.55)) * 130)));
    $("pv-sun").setAttribute("fill-opacity", pv > 150 ? "0.3" : "0.04");
    this._setFlow(["f-pv-bed", "f-pv-r1", "f-pv-c1"], pv > 50);

    // Inverter
    $("v-eff").textContent = fmt(numState(h, e.inv_eff), 1, "%");
    $("v-inv-t").textContent = `${fmt(numState(h, e.inv_temp), 0, "°C")} • ${fmt(numState(h, e.ac_freq), 1, "Hz")}`;
    $("v-inv-st").textContent = strState(h, e.inv_status, "HYBRID G4").toUpperCase().slice(0, 16);
    const invDash = Math.min(214, Math.round((Math.max(pv, hm) / peak) * 214));
    $("inv-ring").setAttribute("stroke-dasharray", `${invDash} 214`);

    // Home + 3 phases + Heat pump energy consumption
    $("v-hm").textContent = `${Math.round(hm).toLocaleString("pl-PL")} W`;
    $("win-1").setAttribute("opacity", Math.min(1, 0.35 + (hm / 6000) * 0.65).toFixed(2));
    $("v-l1").textContent = `${fmt(numState(h, e.ac_p1), 0, " W")}`;
    $("v-l2").textContent = `${fmt(numState(h, e.ac_p2), 0, " W")}`;
    $("v-l3").textContent = `${fmt(numState(h, e.ac_p3), 0, " W")}`;
    this._setFlow(["f-hm-bed", "f-hm-r1", "f-hm-c1"], hm > 50);

    const hpCo = numState(h, e.hp_consumed_co, 0);
    const hpCwu = numState(h, e.hp_consumed_cwu, 0);
    const hpTot = hpCo + hpCwu;
    const hpHz = numState(h, e.hp_freq, 0);
    const hpOn = boolState(h, e.hp_compressor) || hpHz > 0;
    $("v-hp-kwh").textContent = `${hpTot.toFixed(1)} kWh`;
    $("v-hm-hp-st").textContent = hpOn ? `PC aktywna (${Math.round(hpHz)} Hz)` : "PC: Postój";
    $("v-hm-hp-st").style.fill = hpOn ? "#fdba74" : "#94a3b8";
    if ($("hp-pill")) {
      $("hp-pill").textContent = `🔥 Pompa ciepła dziś: ${hpTot.toFixed(1)} kWh${hpOn ? ` (${Math.round(hpHz)} Hz)` : ""}`;
    }

    // Battery TP30
    $("v-soc").textContent = `${Math.round(soc)}%`;
    $("v-bat-sub").textContent = `Zapas: ${fmt(numState(h, e.bat_rem), 1, " kWh")} • ${fmt(numState(h, e.bat_temp), 0, "°C")} • ${fmt(numState(h, e.bat_cycles), 0)} cykli`;
    const fillH = Math.max(6, Math.round((soc / 100) * 54));
    $("bat-fill").setAttribute("y", 78 - fillH);
    $("bat-fill").setAttribute("height", fillH);
    if (batW > 50) {
      $("v-bat-w").textContent = `+${Math.round(batW)} W`;
      $("v-bat-w").style.fill = "#4ade80";
      $("v-bat-st").textContent = "Ładowanie";
      this._setFlow(["f-bc-bed", "f-bc-r1", "f-bc-c1"], true);
      this._setFlow(["f-bd-bed", "f-bd-r1", "f-bd-c1"], false);
    } else if (batW < -50) {
      $("v-bat-w").textContent = `${Math.round(batW)} W`;
      $("v-bat-w").style.fill = "#22d3ee";
      $("v-bat-st").textContent = "Rozładowywanie";
      this._setFlow(["f-bc-bed", "f-bc-r1", "f-bc-c1"], false);
      this._setFlow(["f-bd-bed", "f-bd-r1", "f-bd-c1"], true);
    } else {
      $("v-bat-w").textContent = "0 W";
      $("v-bat-w").style.fill = "#94a3b8";
      $("v-bat-st").textContent = "Postój";
      this._setFlow(["f-bc-bed", "f-bc-r1", "f-bc-c1", "f-bd-bed", "f-bd-r1", "f-bd-c1"], false);
    }

    // Grid & Voltages
    const v1 = numState(h, e.ac_v1), v2 = numState(h, e.ac_v2), v3 = numState(h, e.ac_v3);
    const maxV = Math.max(v1 || 0, v2 || 0, v3 || 0);
    const overV = maxV >= 250;
    $("v-volts").textContent = `${fmt(v1, 0, "V")} · ${fmt(v2, 0, "V")} · ${fmt(v3, 0, "V")}`;
    $("v-volts").style.fill = overV ? "#f87171" : "#7dd3fc";
    $("v-grid-day").textContent = `${fmt(numState(h, e.daily_import), 1)} / ${fmt(numState(h, e.daily_export), 1, " kWh")}`;
    if ($("v-pill")) $("v-pill").classList.toggle("hidden", !overV);

    if (grid > 50) {
      $("v-grid").textContent = `+${Math.round(grid)} W`;
      $("v-grid").style.fill = "#4ade80";
      $("v-grid-st").textContent = "Eksport do sieci";
      $("grid-ico").setAttribute("stroke", "#4ade80");
      $("grid-aura").setAttribute("fill", "#22c55e");
      this._setFlow(["f-ge-bed", "f-ge-r1", "f-ge-c1"], true);
      this._setFlow(["f-gi-bed", "f-gi-r1", "f-gi-c1"], false);
    } else if (grid < -50) {
      $("v-grid").textContent = `${Math.round(grid)} W`;
      $("v-grid").style.fill = "#60a5fa";
      $("v-grid-st").textContent = "Pobór z sieci";
      $("grid-ico").setAttribute("stroke", "#60a5fa");
      $("grid-aura").setAttribute("fill", "#3b82f6");
      this._setFlow(["f-ge-bed", "f-ge-r1", "f-ge-c1"], false);
      this._setFlow(["f-gi-bed", "f-gi-r1", "f-gi-c1"], true);
    } else {
      $("v-grid").textContent = "0 W";
      $("v-grid").style.fill = "#94a3b8";
      $("v-grid-st").textContent = "Autokonsumpcja";
      this._setFlow(["f-ge-bed", "f-ge-r1", "f-ge-c1", "f-gi-bed", "f-gi-r1", "f-gi-c1"], false);
    }

    // Ambient lighting
    const card = $("card");
    let theme = { glow: "rgba(59,130,246,0.15)", border: "rgba(96,165,250,0.4)", color: "#3b82f6", label: "🌙 Praca z sieci" };
    if (pv > 500) theme = { glow: "rgba(250,204,21,0.16)", border: "rgba(250,204,21,0.45)", color: "#facc15", label: grid > 50 ? "☀ PV • Eksport" : "☀ PV • Autokonsumpcja" };
    else if (batW < -50) theme = { glow: "rgba(34,211,238,0.16)", border: "rgba(34,211,238,0.45)", color: "#22d3ee", label: "🔋 Zasilanie z baterii" };

    card.style.setProperty("--ambient-glow", theme.glow);
    card.style.setProperty("--stage-border", theme.border);
    $("center-aura").setAttribute("fill", theme.color);
    $("inv-led").setAttribute("fill", theme.color);
    $("inv-ring").setAttribute("stroke", theme.color);
    if ($("st-pill")) {
      $("st-pill").textContent = theme.label;
      $("st-pill").style.color = theme.color;
      $("st-pill").style.borderColor = theme.border;
    }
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
  }
);



