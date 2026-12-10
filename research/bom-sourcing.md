# Component sourcing and cost screening

**Status:** preliminary BOM, not an ordering BOM or production quote. Research collected 10 December 2026 from catalog pages and indexed snapshots, some crawled weeks/months earlier. Availability can change; JLCPCB assembly stock is not interchangeable with LCSC retail or DigiKey inventory. Nothing has been reserved, purchased or placed on a PCB. Exact footprints remain unverified.

The [machine-readable candidate BOM](bom-candidates.csv) contains 28 line groups, 21 with exact candidate MPNs (including repeated part uses) and 12 with usable USD reference price tiers. Unpriced rows remain blank rather than zero. Counts describe the research sheet, not the final component count. Grouped TBD rows are not individual assembly parts.

## Key parts and sourcing decisions

- **Module connectors:** Prefer the genuine Hirose DF40HC(3.0)-100DS-0.4V(51), LCSC C424649, as the CM4/RK mechanical candidate; the 3 mm mated height provides additional clearance. The JLC Assembly listing [C9900187397](https://jlcpcb.com/partdetail/C9900187397) must be separately verified; do not equate it with LCSC stock. The [Amphenol 10164227-1001A1RLF](https://www.lcsc.com/product-detail/board-to-board-and-backplane-connector_amphenol-icc-10164227-1001a1rlf_C6782225.html) is an alternate candidate, not an automatically approved replacement; check mating height, footprint, pin-1 and orientation. Both catalog listings show 0.3 A/contact. Check mating durability for frequent swaps.
- **PD input:** STUSB4500QTR (C2678061), 15 V/3 A contract gated. Exact TPS259474LRPWR eFuse is a provisional latch-off circuit breaker with adjustable OVLO and reverse blocking; use the [TI selection table and reference circuit](https://www.ti.com/lit/ds/symlink/tps25947.pdf). JLC mapping not confirmed. The variant is not the fixed 13.8 V clamp. Validate UVLO/OVLO, inrush, transient timer, fault recovery and PD path, not just the part family.
- **Regulator:** TPS56637RPAR C841386. [JLC catalog](https://jlcpcb.com/partdetail/TexasInstruments-TPS56637RPAR/C841386) exists, but [LCSC snapshot](https://www.lcsc.com/product-image/C841386.html) shows zero units. [DigiKey](https://www.digikey.com/en/products/detail/texas-instruments/TPS56637RPAR/10715537) and [Mouser](https://www.mouser.com/en/ProductDetail/Texas-Instruments/TPS56637RPAR?qs=9r4v7xj2LnkQ0Y9HL0qmSA%3D%3D) show stock in retrieved listings. Confirm JLC procurement; supplier alternatives are not drop-in design changes. The [buck design input](buck-design.md) records reference passives and calculations to start an isolated schematic.
- **USB mux:** switch preference back to TS3USB221ERSER (C129313). [TI datasheet rev E, section 5.5](https://www.ti.com/lit/ds/symlink/ts3usb221e.pdf) gives maximum ±2 µA Ioff at VCC=0 V and I/O 0–5.25 V. This is more directly applicable than [TS3USB3000](https://www.ti.com/product/TS3USB3000)'s specified condition with both VCC and VBUS at zero. The latter remains an alternate; its stock from LCSC is not sufficient evidence of suitability. The selected switch costs less in the retrieved reference tiers. Still verify board-level leakage with recovery cable attached, ESD diode rails, disabled OE, and all supply transitions.
- **Debug bridge:** CH340C plus two SN74AXC1T45DBVR. AXC rails are limited to 3.6 V; therefore use a separate 3.3 V regulator powered by the debug cable and configure CH340C for 3.3 V operation according to its datasheet. Do not run a 5 V UART into AXC. The carrier and debug rails are not tied together.
- **Remaining design gates:** native Ethernet MagJack, USB-A connectors, SD power, PD TVS/fuse, hub clock, hardware interlock, switches, GPIO and final passives are not finalized. Do not claim the BOM is complete or manufacture from it.

## Connector current qualification (critical)

The [Hirose DF40 series](https://www.hirose.com/en/product/series/DF40) lists 0.3 A/contact. With six verified 5 V contacts, ideal equal sharing at that nominal rating totals only 1.8 A. At 2.5 A the ideal average is 0.417 A/contact; at 3 A it is 0.5 A/contact. Real sharing is unequal; parallel contacts cannot simply be assumed to carry the ideal average. The [CM5 datasheet DS-8 Appendix B.1.2 and B.3](https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-8-cm5-datasheet.pdf#page=36) says its connector brand changed and was tested for higher currents, and recommends a 2.5 A module supply design. That does not qualify a particular third-party mating pair at 3 A.

Keep the **3 A module allocation as a power-system headroom target only**, not a permitted contact load or protection setting. Prioritize CM4 and RK3566. Obtain module-specific worst-case current and manufacturer/reference-board evidence for the actual plug/receptacle pair and operating temperature; check PCB current sharing, voltage drop, hot-plug/inrush, mating wear and thermal rise. Size the current-limited module branch for a verified limit with tolerance/derating. If the required load exceeds the qualified connection, revise the connector choice or scope; do not add power to reserved pins, bypass protection, or advertise CM5 support. No powered-module prototype until this gate is resolved.

## 200-board cost screening

For each priced line use the observed supplier tier whose minimum is no larger than nominal demand (200 × qty per board). The price source is not always JLC, so the sum is **mixed-supplier indicative parts cost only**. Does not account for attrition, order multiples, minimum basket quantities, import, assembly, component setup, or a finalized BOM. Optional INA226 included in this scenario. No price tier is inferred where no quote was visible.

| Priced candidate | Qty/board | Reference USD each | USD/board |
| --- | ---: | ---: | ---: |
| DF40HC(3.0)-100DS-0.4V(51) (Carrier receptacle) | 2 | 1.2544 | 2.5088 |
| STUSB4500QTR (PD sink) | 1 | 1.7815 | 1.7815 |
| TPS259474LRPWR (Reverse-blocking input eFuse) | 1 | 1.1641 | 1.1641 |
| TPS56637RPAR (Buck regulator) | 1 | 1.6560 | 1.6560 |
| GRM32ER71H106KA12L (Buck input capacitors) | 2 | 0.2414 | 0.4828 |
| TPS259474LRPWR (Module branch current protection) | 1 | 1.1641 | 1.1641 |
| INA226AIDGSR (Current monitor) | 1 | 0.5387 | 0.5387 |
| USB2514B-I/M2 (USB hub) | 1 | 1.5899 | 1.5899 |
| TS3USB221ERSER (USB switch) | 1 | 0.2591 | 0.2591 |
| CH340C (USB-UART) | 1 | 0.3997 | 0.3997 |
| SN74AXC1T45DBVR (UART translators) | 2 | 0.2771 | 0.5542 |
| DM3AT-SF-PEJM5 (microSD socket) | 1 | 0.9058 | 0.9058 |
| **Partial subtotal** | | | **$13.0047** |

At the $15 assembled-board target, the priced subset alone leaves **$2.00** per board for all other unpriced parts, fabrication and assembly. This is a warning that the original target may not be achievable with the full-feature design. It is not a hard minimum or a PCBA quote; the component choices and pricing may change. The $39 retail target is unchanged as a hypothesis. Next: quantify all remaining parts and fabrication, seek simpler circuits/parts where equivalent, evaluate optional monitor or Ethernet population, and get actual quotes at 2/5/10/20/50/200 units. Do not remove debugging features without reviewing the product value proposition.

## Footprint and part verification

Use the manufacturer package drawing first, then JLC EasyEDA footprint, and independent pad numbering and orientation checks in tsCircuit. For each exact candidate, verify symbol/pin mapping including power and NC, pad shape and pitch, courtyard, assembly constraints, thermal layout, rotation and STEP clearance. Catalog presence alone does not mean the symbol/footprint was downloaded or checked. Reserve no stock until design review and a purchase request PR are approved.
