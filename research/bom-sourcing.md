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

## Rev A cost review at 100 boards

The carrier BOM specifies the following parts using `tsci search --jlcpcb` catalog results from 11 Dec 2026. The existing 0603 footprints and electrical values apply.

| Ref | Part selected | Catalog price each | Comparison |
| --- | --- | --- | --- |
| R40 | C881159, CR0603F130KP05Z | $0.0020 | C163432 at $0.0038. Both are 130 kΩ, ±1%, 100 mW, 75 V and ±100 ppm/°C. TSCI showed 4,940 units for C881159. |
| R44 | C103265, RTT031271FTP | $0.0011 | C22836 at $0.0019. Both are 1.27 kΩ, ±1%, 100 mW, 75 V and ±100 ppm/°C. TSCI showed 432 units for C103265. |
| C40 | C107088, CC0603KRX7R9BB332 | $0.0055 | The existing assembly draft already used this 3.3 nF, 50 V, X7R, ±10% capacitor. |

These resistor substitutions save about $0.26 per 100 boards at the displayed part prices. Confirm the parts, stock, tiers and feeder fees on the next assembly quote. A $31.00 packaged-cost estimate still rounds to about $31.00.

J14 is the largest remaining mechanical sourcing opportunity. The current assembly draft already prices the XKB C725892 at $0.8958 per unit, so its savings relative to the Samtec header are already reflected in that draft. Get a drawing for the exact C60D30 tail option before using it. The $0.4169 C601988 has an 8.2 mm ejector-header body, wider than the existing 5.6 mm courtyard. [C601988 drawing](https://datasheet.lcsc.com/datasheet/pdf/c11fa74911a141d0aca3b3ab7fc8307f.pdf)

The ElecSuper C5180249 USB clamp matches the ST flow-through pinout and was listed at $0.0279. Its 5.0 V reverse standoff rating is below the 5.25 V rating of the ST part at the USB VBUS clamp. Retain the ST part. [ElecSuper datasheet](https://datasheet.lcsc.com/datasheet/pdf/664ed2c0aa0ab123ea4517f42a00f512.pdf?productCode=C5180249)

## Single-port carrier cost comparison at 100 units

The one-port design removes 33 fitted components from the two-port schematic, omits the J14 header from assembly and fits the R10 receive-only console link. The four-layer outline and USB-C PD input remain part of this configuration.

| Removed item | Price allowance per board | Basis |
| --- | ---: | --- |
| U11, USB2512BI-AEZG tray hub | $2.37 | Prior proposal catalog allowance |
| J14, fitted 40-pin header | $0.8958 | XKB C725892 line in the prior JLCPCB draft |
| J11, second USB-A connector | $0.8046 | C2798029, TSCI catalog |
| U14, second current-limit switch | $0.5426 | C55266, TSCI catalog |
| U20, second USB ESD clamp | $0.1781 | C7519, TSCI catalog reference. The prior draft used alternate ST stock. |

The five line items total $4.79 per board. Deducting them from the prior $31.00 packaged estimate gives an indicative **$26.21 per board**. This comparison holds the other line items constant. It excludes any new R10 cost, any further savings from the removed parts or placements, and any changes to feeder, stock, or order pricing. It mixes catalog and draft-quote prices. Obtain a revised quote against the latest hosted Gerbers and assembly data before treating the estimate as a production cost. At $39 retail, the planning estimate implies about 33% gross margin and a first-100 loss of about $2,021 at the prior selling and launch cost assumptions.

Compare a regulated 5 V version separately. The existing J3 and R55 path is for bench bring-up and bypasses the USB-C PD protection. A 5 V production design could omit the PD and buck sections after specifying an input connector, supply, cable, and 5 V protection. The single-port power budget allocates 4.5 A including margin. Include any bundled supply and protection in that comparison.

## Top-side assembly catalog checks

Seven of the original eight omitted placements use the JLCPCB catalog parts below. The UART translator replacement covers the remaining function. The public part pages list these quantities as overseas stock. Confirm assembly allocation and attrition quantities in the quote.

| Ref | Part | Listed stock | Design check |
| --- | --- | ---: | --- |
| J4, J9 | Samtec TSW-102-07-L-S, C7365746 | 4,191 | Straight 1×2 header at 2.54 mm pitch. Set the existing footprint's finished hole target to the drawing's 1.02 mm recommendation. |
| U9, U10 | TI TPD4E05U06DQAR, C138714 | 29,622 | Exact designed device and package. |
| U16 | Tech Public SN74LVC2G04DBVR, C19829671 | 4,476 | SOT-23-6 dual inverter, 3.3 V operation and matching pin mapping. The listing uses the same part number as the TI device. |
| U17 | Tech Public SN74LVC11APWR-TP, C54561940 | 2,349 | TSSOP-14 triple 3-input AND gate with matching pin assignment and 3.3 V operation. |
| U18 | Tech Public 74LVC1G02GV, C41348122 | 1,886 | SOT-23-5 two-input NOR with matching pin assignment and 3.3 V operation. |

U5 and U25 use TI SN74LVC1T45DBVR (C7843), with 177,148 listed in JLCPCB overseas stock. Each translator has its direction tied to its source-side VCCA. U5 carries CM4 TX to the USB bridge, and U25 carries USB bridge TX to the optional R9 link. Each port goes high impedance when either supply is at ground. Both translators have bypass capacitors on each supply and input pull-ups to hold UART idle high. Confirm JLCPCB allocation for 200 pieces plus attrition at 100 boards. [TI datasheet](https://www.ti.com/lit/ds/symlink/sn74lvc1t45.pdf) · [JLCPCB part](https://jlcpcb.com/partdetail/C7843)

Pilot validation should verify the USB role interlock with the sourced logic gates, including power-up and recovery VBUS behavior.
