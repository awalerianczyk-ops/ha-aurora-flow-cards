/**
 * Aurora Flow Cards for Home Assistant (v1.0.0)
 * Modular Spatial Obsidian + Multi-Layer Aurora Ribbons cards & custom icons
 * Designed for Stiebel Eltron LWZ (stiebel_eltron_isg) and expandable to Solax PV / Hydrawise.
 *
 * Registered components:
 *  - custom:aurora-lwz-hub-card       (Animated thermal & ventilation flow hub)
 *  - custom:aurora-lwz-analytics-card (Multi-period COP/SCOP & outdoor-temp analytics via HA Recorder)
 *  - window.customIcons.aurora        (Custom SVG icon pack: aurora:lwz-unit, aurora:floor-heating, etc.)
 */

const CARD_VERSION = "1.0.0";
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
  }
);
