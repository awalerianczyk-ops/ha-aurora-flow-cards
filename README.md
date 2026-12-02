# Aurora Flow Cards for Home Assistant

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=awalerianczyk-ops&repository=ha-aurora-flow-cards&category=plugin)

Nowoczesny pakiet frontendowy (HACS) z wielowarstwowymi animacjami przepływów **Aurora**, ikonami 2.5D oraz rozbudowaną analityką **COP/SCOP** — zaprojektowany dla pomp ciepła **Stiebel Eltron LWZ** (`stiebel_eltron_isg`).

## Zawartość paczki (`aurora-flow-cards.js`)
1. **`custom:aurora-lwz-hub-card`** — główna karta schematu termiczno-wentylacyjnego (CO HK1/HK2, CWU, rekuperacja, sprężarka w `Hz`, grzałka elektryczna, defrost, SG Ready, idealnie wyśrodkowane wirniki, klikalne węzły `more-info` + przycisk otwierający pop-up `#pompa-sterowanie`).
2. **`custom:aurora-lwz-analytics-card`** — niezależna karta statystyk i sprawności (**Dzień / Tydzień / Miesiąc / Rok**) oraz wykresu **COP w funkcji temperatury zewnętrznej (`-15°C .. +15°C`)** zasilana bezpośrednio z natywnego **Recordera Home Assistant** (bez InfluxDB/Grafany).
3. **`custom:aurora-weather-hub-card`** *(nowość v1.1.0)* — stacja pogodowa **Sencor SWS 12500** z **9 animowanymi grafikami stanu pogody 2.5D** (auto-detekcja: słonecznie, częściowe zachmurzenie, pochmurno, deszcz, burza, śnieg, mgła, wichura, noc), kompasem 360°, wyśrodkowanym anemometrem, skalą UV i deszczomierzem 2.5D.
4. **Pakiet ikon `aurora:*`** — własne ikony wektorowe do użycia w dowolnych kartach HA (`aurora:lwz-unit`, `aurora:floor-heating`, `aurora:recuperator`, `aurora:cwu-tank`, `aurora:solax-pv`, `aurora:battery`, `aurora:sprinkler`, `aurora:drip-line`).

---

## Instalacja w Home Assistant

### Opcja A: Instalacja ręczna (najszybsza na start — 2 minuty)
1. Skopiuj plik `aurora-flow-cards.js` do katalogu `/config/www/aurora-flow-cards.js` w swoim Home Assistant.
2. W Home Assistant przejdź do: **Ustawienia → Panele → (menu 3 kropki w prawym górnym rogu) → Zasoby**.
3. Kliknij **Dodaj zasób**:
   * **URL:** `/local/aurora-flow-cards.js`
   * **Typ zasobu:** `Moduł JavaScript`
4. Odśwież przeglądarkę (`Ctrl+F5`).

### Opcja B: Przez HACS (Repozytorium niestandardowe)
1. Wypchnij ten folder na GitHuba.
2. W **HACS → (menu 3 kropki) → Repozytoria niestandardowe** dodaj URL repozytorium jako typ **Dashboard / Lovelace**.
3. Zainstaluj i odśwież przeglądarkę.

---

## Konfiguracja YAML

### 1. Karta główna (`custom:aurora-lwz-hub-card`)
Zastępuje bezpośrednio Sekcję 1 (`picture-elements`) w Twoim dashboardzie:

```yaml
type: custom:aurora-lwz-hub-card
title: Stiebel Eltron LWZ 8 CS Premium
entity_prefix: kotlownia_stiebel_eltron_lwz_x04_sol_
popup_hash: "#pompa-sterowanie"
max_compressor_hz: 90
grid_options:
  columns: full
```

### 2. Karta statystyk i sprawności (`custom:aurora-lwz-analytics-card`)
Możesz ją umieścić pod schematem albo w zakładce **Diagnostyka**:

```yaml
type: custom:aurora-lwz-analytics-card
title: Centrum Statystyk i Sprawności LWZ
entity_prefix: kotlownia_stiebel_eltron_lwz_x04_sol_
default_period: week
grid_options:
  columns: full
```

### 3. Nadpisywanie pojedynczych encji (opcjonalne)
Każdą encję można też nadpisać ręcznie w sekcji `entities:`:

```yaml
type: custom:aurora-lwz-hub-card
entity_prefix: kotlownia_stiebel_eltron_lwz_x04_sol_
entities:
  outdoor_temperature: sensor.moj_wlasny_czujnik_zewnetrzny
```

Pełny gotowy plik dashboardu z zachowaniem Twoich wszystkich obecnych zakładek (`Pompa Neon Hub`, `Ustawienia i Krzywe`, `Diagnostyka` i pop-upa Bubble Card `#pompa-sterowanie`) znajdziesz w [`examples/pompa-neon-aurora-dashboard.yaml`](examples/pompa-neon-aurora-dashboard.yaml).
