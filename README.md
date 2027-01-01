# Aurora Flow Cards for Home Assistant

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=awalerianczyk-ops&repository=ha-aurora-flow-cards&category=plugin)

Modułowy zestaw nowoczesnych kart Home Assistant w estetyce **Spatial Obsidian + Multi-Layer Aurora Ribbons + realistyczne urządzenia 2.5D SVG** (zero zewnętrznych zależności, czysty ES Module / Web Components).

## Zawartość paczki (`v2.4.2`)

| Karta | Przeznaczenie | Przykładowy YAML |
| --- | --- | --- |
| `custom:aurora-home-hub-card` | **Dom — Centrum Dowodzenia (Fuzja 1+3)** — okrągły medalion ze zdjęciem domu (`/local/dom.jpg`), pasek biegnących/zakończonych procesów i alertów, 6 skrzydeł systemów + dolny dok świateł, TV Sony i pogody | [dom-aurora-dashboard.yaml](examples/dom-aurora-dashboard.yaml) |
| `custom:aurora-lwz-hub-card` | Pompa ciepła + rekuperacja **Stiebel Eltron LWZ (v2.3.0)** — natywne encje `stiebel_eltron_isg` (`is_heating`, `is_heating_water`, `pump_on_hk1`, `compressor_on`, `compressor_speed`, fallback `climate.*`), dynamiczne jednostki nawiewu/wywiewu i pasek dobowego bilansu kWh + COP | [pompa-neon-aurora-dashboard.yaml](examples/pompa-neon-aurora-dashboard.yaml) |
| `custom:aurora-lwz-analytics-card` | Statystyki wielookresowe (`24h / 7d / 30d / 12m`), COP/SCOP i krzywa sprawności wg temp. zewnętrznej (v2.3.0: zapytania Recorder z `types`, godzinowe serie `day_and_total` w widoku 24h i rozkładzie temp., fallback dobowy) | [pompa-neon-aurora-dashboard.yaml](examples/pompa-neon-aurora-dashboard.yaml) |
| `custom:aurora-aeronode-hub-card` | **AeroNode S3 (SCD41 + BME688 BSEC2)** — mobilny czujnik jakości powietrza bez OLED: pierścienie radialne CO₂ i IAQ, tempo zmian `ppm/h`, 2.5D mostek rekuperacji **Stiebel LWZ 8 CS Premium** (`m³/h`, bieg `ST.WENT.POW` lub D/N, filtry, Boost), 6 kafelków mikroklimatu z punktem rosy i komfortem oraz szybkie akcje 1-klik (`v2.4.2`: naprawa `button_action` Boost w Bubble Card, ochrona EEPROM, pauza CAN-bus ISG 800 ms, etykieta `ST.WENT.POW`) | [aeronode-s3-aurora-dashboard.yaml](examples/aeronode-s3-aurora-dashboard.yaml) + [ha-packages-aeronode-s3-aurora.yaml](examples/ha-packages-aeronode-s3-aurora.yaml) |
| `custom:aurora-aeronode-analytics-card` | **Statystyki AeroNode S3 (`24h / 7d / 30d / 12m`)** — KPI CO₂/IAQ/strefy `%`/T/hPa, pasma Min/Śr/Max z Recordera HA z progami (`1000/1400 ppm`, `50/100/150 IAQ`), porównanie z wywiewem LWZ 8 CS Premium i ocena BSEC2 | [aeronode-s3-aurora-dashboard.yaml](examples/aeronode-s3-aurora-dashboard.yaml) |
| `custom:aurora-weather-hub-card` | **Stacja Sencor SWS 12500 — Next-Gen Engine v2.0**: żywe niebo HTML5 Canvas (4 pory dnia z `sun.sun`, astronomiczna faza Księżyca, gwiazdozbiór Oriona, wolumetryczne chmury, deszcz/błyskawice/śnieg/mgła, sylwetka horyzontu), ikony 2.5D SVG, szron/krople na szkle, 3D Spatial Glass tilt, Dynamic Island (rolety Somfy / PV SolaX / opad) oraz 24h oś prognozy ze świecącą krzywą temperatury | [pogoda-sencor-sws12500-dashboard.yaml](examples/pogoda-sencor-sws12500-dashboard.yaml) |
| `custom:aurora-weather-analytics-card` | Statystyki pogody (`24h / 7d / 30d / 12m`), ekstrema, porywy, opady i wykresy z HA Recorder | [pogoda-sencor-sws12500-dashboard.yaml](examples/pogoda-sencor-sws12500-dashboard.yaml) |
| `custom:aurora-solax-hub-card` | **SolaX X3 Hybrid + TP30 — Next-Gen v2.3.0 (3 wizualizacje + żywe niebo pogodowe)**: przełącznik na ekranie głównym (`🎬 Cinema` / `🛸 Cockpit` / `🏠 Dom 2.5D` zapamiętywany w `localStorage`), tło HTML5 Canvas (`sun.sun` + `weather.dom` + `weather_station_sws_12500_*`), 3D Spatial Glass tilt, Dynamic Island, prawdziwy bilans Kirchoffa zużycia domu (`ac_power − grid_power`) i autarkii, 3 fazy L1/L2/L3 + alert `≥ 250V`, korelacja **LWZ dziś** (CO + CWU z cache chwilowego zaniku Modbus i Recorderem) oraz 24h krzywa PV vs Dom | [solax-neon-aurora-dashboard.yaml](examples/solax-neon-aurora-dashboard.yaml) |
| `custom:aurora-blinds-hub-card` | **Żaluzje fasadowe Somfy** — podgląd 2.5D wysokości i kąta lamel, presety kąta 1-klik, akcje strefowe i ochrona wiatrowa Sencor | [rolety-aurora-dashboard.yaml](examples/rolety-aurora-dashboard.yaml) |
| `custom:aurora-lights-hub-card` | **Centrum Oświetlenia (Hue / Govee / Twinkly)** — automatyczne wykrywanie nowych opraw `light.*` (z przypisywaniem stref), ikony 2.5D, wbudowane Koło Barw 360° + CCT, pod-punkty/segmenty oraz harmonogramy grup 24/7 w HA (`Sterowanie` / `⏰ Harmonogramy` / `Sceny i Auto` / `Opisy`) | [oswietlenie-aurora-dashboard.yaml](examples/oswietlenie-aurora-dashboard.yaml) + [ha-packages-oswietlenie-aurora.yaml](examples/ha-packages-oswietlenie-aurora.yaml) |
| `custom:aurora-miele-hub-card` | **Miele AGD + Chłodziarka BioFresh (v2 + Miele App Launcher)** — sceny 2.5D (`112×116px`), poświata Aurora przy pracy, przyciski Start/Pauza/Stop, wybór i uruchamianie programów (`miele.get_programs` / `set_program` / `set_program_oven`), 5-stopniowy wyciąg okapu + doradca PV SolaX | [miele-aurora-dashboard.yaml](examples/miele-aurora-dashboard.yaml) |
| `custom:aurora-dreame-hub-card` | **Dreame S10 (2.5D)** — animowany robot + stacja bazowa, Start/Pauza/Stop/Baza/Znajdź, 3 zakładki (`Sterowanie` / `Serwis` z 2-klikowym resetem / `Pokoje i AI` + DND) obok interaktywnej mapy | [dreame-s10-aurora-dashboard.yaml](examples/dreame-s10-aurora-dashboard.yaml) |

### Wbudowana paczka ikon `aurora:*`
Dostępna w całym Home Assistant:
`aurora:lwz-unit`, `aurora:floor-heating`, `aurora:recuperator`, `aurora:cwu-tank`, `aurora:aeronode`, `aurora:solax-pv`, `aurora:battery`, `aurora:sprinkler`, `aurora:drip-line`, `aurora:blinds`, `aurora:lights`, `aurora:miele`, `aurora:vacuum`.

## Instalacja przez HACS (1 kliknięcie)
1. Kliknij niebieski przycisk **Open HACS Repository** powyżej (lub w HACS dodaj własne repozytorium `https://github.com/awalerianczyk-ops/ha-aurora-flow-cards`, kategoria **Dashboard**).
2. Zainstaluj **Aurora Flow Cards** i odśwież przeglądarkę (`Ctrl+Shift+R`).
3. Skopiuj wybrany gotowy dashboard z folderu [`examples/`](examples/).
