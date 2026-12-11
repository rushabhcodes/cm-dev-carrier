# CM Dev Carrier

A compact, headless Compute Module development and test carrier designed with [tsCircuit](https://tscircuit.com/). The board is intended for developing, bringing up and debugging both Raspberry Pi Compute Modules and tsCircuit's own compute modules.

**Status:** The CM4 carrier schematic and mechanical layout are in progress. The standalone buck prototype has its own fabrication package. Carrier routing and hardware validation are pending.

## Motivation and scope

The primary goal is to make it easier for engineers to test modules independently of a finished product: power them safely, flash firmware or an OS, read boot logs, measure power consumption, exercise interfaces and diagnose failures.

This is complementary to [Mustafa's USB-PD CM5 carrier](https://tscircuit.com/MustafaMulla29/usb-pd-cm5-carrier#3d), which focuses on a motherboard that connects and powers multiple USB devices. This development carrier does not distribute high-power USB PD to peripherals.

Following [the December 8 design review](https://community.tscircuit.com/thread/1579909207946297529), prioritize the current CM4-based module ecosystem rather than designing around CM5-only features.

## Module compatibility

| Module | V1 priority | Acceptance |
| --- | --- | --- |
| Raspberry Pi CM4 (eMMC) | Required | Boot, USB recovery/flash, serial console, Ethernet and supported GPIO/USB tests |
| Raspberry Pi CM4 Lite | Required | Boot from microSD and test common interfaces |
| [tsCircuit RK3566 LPDDR4 module](https://tscircuit.com/abse/rk3566-lpddr4-module#3d) | Required target | Verify exact revision, pin mapping, power, boot and supported interfaces with Abse; validate on hardware |
| Raspberry Pi CM5 / CM5 Lite | Secondary target | Support common interfaces only if pinout, power, thermal and physical fit checks pass |
| Future custom CM4-form-factor modules | Future | Validate against a documented carrier interface contract |

CM4 and CM5 share two 100-pin board-to-board connectors and the 55 × 40 mm module outline, but their pin functions are not identical. A mechanically compatible module is not necessarily electrically compatible.

Before connecting any signals, create a 200-contact compatibility matrix with CM4, CM5 and the exact RK3566 module revision, including pin number, signal, direction, voltage, required pull state, and carrier treatment (connected, NC, isolated or optional population). Pay particular attention to power/ground, GPIO voltage selection, boot/reset controls, SD, USB role selection, reserved pins and CM5-specific functions. Do not drive unknown or repurposed pins. Validate connector orientation and mating height against reference CAD and manufacturer drawings.

See the [preliminary 200-contact compatibility audit](research/compatibility.md) and [pin matrix](research/pin-matrix.csv). Native Ethernet is Pi-only for the current RK3566 revision; RK networking uses USB. RK recovery, GPIO reference, UART mux and power controls are blocked on module-specific review.

## V1 feature targets

| Subsystem | Proposed specification |
| --- | --- |
| Module interface | One compute module, dual 100-pin 0.4 mm-pitch connectors, verified mounting and antenna clearance |
| Power | Dedicated USB-C PD sink; candidate 15 V / 3 A input and regulated 5 V rail targeting 5 A, subject to power-budget and thermal verification |
| Debug | Dedicated USB-C-to-UART console plus accessible UART test pads, with compatible logic levels and no power backfeed |
| Recovery | Dedicated USB-C USB 2.0 device port, boot/recovery jumper or switch and documented module-specific flashing procedure |
| USB peripherals | Two USB 2.0 host ports via a hub; independently current-limited 5 V downstream power |
| Ethernet | Gigabit Ethernet RJ45 with compatible magnetics and ESD protection where the module exposes the necessary interface |
| Storage | On-module eMMC; microSD socket for supported Lite/removable-storage variants |
| GPIO | Raspberry Pi-style 40-pin footprint; expose only verified module voltage domains, 5 V header power disconnected by default |
| Diagnostics | Power/status LEDs, labeled test points, permanent Kelvin current-measurement shunt and optional monitor and documented voltage checks |
| Controls | Clearly labeled boot/recovery and power controls; avoid assuming identical CM4/CM5/RK3566 reset semantics |
| Mechanical | Approx. 85 × 65 mm target, four-layer PCB, accessible ports, mounting holes, heatsink/antenna keepouts and optional fan provision |
| Software | Module-specific boot/recovery documentation, headless bring-up and interface smoke tests |

Prioritize debug access, power diagnostics and flashing over the number of connectors. Size, connector choices and the power architecture are design targets, not frozen dimensions or guaranteed capabilities.

### Out of scope

HDMI, MIPI camera/display interfaces, PCIe/NVMe, USB 3.0, high-power USB PD output, PoE, multi-module cluster carriers, custom compute module design and external DDR routing. Revisit only if a validated use case requires them.

See the [V1 electrical architecture](research/electrical-architecture.md) and [5 V power budget](research/power-budget.csv) for power gating, USB mode interlocks, GPIO voltage selection, recovery and review requirements.

## Proposed architecture

```mermaid
flowchart TD
    PD["USB-C PD power input"] --> PROT["Input protection / PD contract gating"]
    PROT --> BUCK["5 V regulator"]
    BUCK --> SENSE["Current measurement / module power"]
    SENSE --> CM["CM4-compatible module"]
    BUCK --> LIMIT["Current-limited peripheral power"]
    LIMIT --> HUB["USB 2.0 hub / host ports"]
    CM <-->|"Shared USB 2.0"| MUX["USB role switch"]
    MUX <--> HUB
    MUX <--> FLASH["USB-C recovery / flashing"]
    CM <-->|UART| DEBUG["USB-C serial console"]
    CM <-->|"Verified signals"| GPIO["GPIO / test points"]
    CM <--> ETH["Ethernet magnetics / RJ45"]
    CM <--> SD["microSD (supported modules)"]
    CTRL["Boot / recovery controls"] --> CM
```

The diagram is conceptual. USB host and recovery must be mutually exclusive where they share the module's USB 2.0 interface. Confirm role control and boot configuration for each module before choosing the switch topology. Do not directly connect two hosts or backfeed VBUS.

### Electrical and layout requirements

- Calculate the module, USB peripheral, fan, GPIO and debug power budget, including startup and transient loads. Verify the regulator, inductor, copper, connectors, protection and thermal limits at the actual load.
- Qualify the USB-C PD contract before enabling the load; insufficient input power must produce a safe, documented behavior. Isolate flash/debug VBUS from the main supply and prevent reverse current. Include input protection, ESD and current limiting.
- Verify GPIO voltage selection, module power sequencing and reset/boot signals from the reference design. Avoid drawing from module-provided rails beyond their limits.
- Route USB 2.0 and Ethernet according to interface and component guidance. Derive trace widths, clearances and pair spacing from the actual manufacturer-approved four-layer stackup. Maintain continuous reference planes and suitable return paths.
- Check connector coplanarity, assembly process, mating height, module insertion/removal, mounting screw keepouts, wireless antenna clearance, cable access and cooling.
- Use labeled, accessible test points for rails, ground, UART, boot and enable signals. Provide a safe way to measure module current without unintentionally leaving its supply open.

See [candidate BOM and cost screening](research/bom-sourcing.md), [CSV](research/bom-candidates.csv), and [standalone buck design input](research/buck-design.md). The 3 A module current is a power-budget allocation only: confirm the actual mating connector current rating before wiring or powering a module.

## Initial component candidates

These are research starting points, not approved BOM entries. Verify exact orderable MPN, datasheet, package, symbol, footprint, JLCPCB/LCSC code, price and stock before committing to any part.

| Function | Candidate / direction |
| --- | --- |
| Board-to-board connectors (2 per PCB) | Reference-design-compatible 100-pin mating connectors; verify exact height and orientation against module CAD |
| USB-C PD sink | STUSB4500 preferred candidate; require programmed 15 V / 3 A contract and independent protection; CH224K is an alternative only if gating behavior is verified |
| 5 V regulator | [TI TPS56637](https://www.ti.com/product/TPS56637) or alternative; confirm worst-case load, layout and thermal performance |
| USB 2.0 hub | Microchip USB2514B or a well-stocked two-port equivalent; verify configuration, clock and power switching |
| USB 2.0 switch | TI TS3USB221ERSER preferred candidate; datasheet Ioff specified with VCC=0; validate complete off-state behavior |
| USB-to-UART | WCH CH340C candidate with two independent fixed-direction, power-off-safe translators; confirm module console pinmux |
| USB port protection | TI TPS2553 or equivalent current-limited switch, suitable ESD protection and VBUS sensing |
| Remaining parts | USB-C connectors, host connectors, Ethernet MagJack, microSD socket, passives, switches, LEDs, current-sense components and fan connector |

Use [JLCSearch](https://jlcsearch.tscircuit.com/) and [JLCPCB's parts library](https://jlcpcb.com/parts) for availability and cost. Prefer well-stocked alternatives and validate inventory for a 200-board run (at least 400 module connectors, plus assembly attrition). Record alternatives and any extended-part/setup costs. Indexed catalog stock and reference prices for selected candidates are documented separately; actual JLC assembly availability and manufacturing quotes remain unconfirmed.

## Market and cost targets

A general-purpose IO board is already inexpensive; the reason to build this carrier is its integrated recovery, serial console, current measurement, diagnostics and verified support for tsCircuit's own modules.

| Existing alternative | Reference price (USD) | Notes |
| --- | ---: | --- |
| [DFRobot PiTray mini](https://www.dfrobot.com/product-2196.html) | $14.50 | Budget CM4 carrier with networking, USB and boot controls |
| [Waveshare CM5-NANO-B](https://www.waveshare.com/product/cm5-nano-b.htm) | $17.99 | Compact CM5 carrier with USB 3, Ethernet and display connectivity |
| [Raspberry Pi CM5 IO Board](https://www.raspberrypi.com/products/compute-module-5-io-board/) | $20 list | Full-featured official development platform; reference price from product brief |

Prices are reference listings reviewed December 10, 2026, excluding compute modules and potentially shipping/taxes. Availability and prices may change.

| Proposed target | USD |
| --- | ---: |
| Retail price (carrier only) | $39.00 |
| Assembled PCB at 200 units | ≤ $15.00 |
| Packaging, testing, inbound logistics allowance | $4.00 |
| Target combined unit cost | ≤ $19.00 |
| Illustrative gross profit per unit | ≥ $20.00 (51.3% at target cost) |

These are hypotheses, not a quote or evidence of demand. The gross margin excludes selling fees, customer shipping, development costs and overhead. Validate willingness to pay for the debugging features before a production order. If the cost or value proposition fails, simplify the design or revisit positioning.

Order 2–5 prototypes initially, subject to approval. Collect comparable fabrication/assembly quotes for 2, 5, 10, 20, 50 and 200 finished boards, with shipping/taxes/fees separated. Use 200 as a volume benchmark, not an order commitment. Submit a real purchase request through [tscircuit/purchase-requests](https://github.com/tscircuit/purchase-requests) when the design and quotes are ready.

## Build the standalone buck PCB

Install Bun and Node.js, then run:

```sh
npm ci
npm run build:buck
```

The project is initialized with `tsci init`. The buck build compiles `buck-bench.circuit.tsx` and generates circuit JSON, a PCB image, and a schematic image in `dist/buck-bench/`. The component files under `imports/` were generated with `tsci import --use-exact-footprint`. See [the buck design notes](research/buck-design.md) for the bench interface and verification gates.

Run `npm run fabrication:export` to rebuild the board, check routed copper, and write `dist/buck-bench-fab.zip`. The ZIP includes the four copper layers, board outline, plated drills, mask, silkscreen, paste, and draft BOM and placement CSVs. The bare-board prototype assumes a standard 1.6 mm four-layer FR-4 stack with 1 oz outer copper. Review the assembly CSVs and part availability before ordering assembly.

## Carrier prototype fabrication

The complete four-layer carrier layout is in `layout/carrier.kicad_pcb`. Its fabrication constraints are in `layout/carrier.kicad_dru`. The tscircuit files remain the schematic and placement source. All 713 named-net and direct schematic connections agree with the KiCad layout.

Run `bash layout/export-fabrication.sh` with KiCad 9 and ZIP installed to write `dist/carrier/carrier-fabrication.zip`. The archive includes Gerbers, separate plated and non-plated drill files, and [fabrication settings](layout/fabrication.md). KiCad reports zero geometry errors and zero unconnected items.

The Ethernet pair length differences are 0.001, 0.011, 0.062, and 0.100 mm in order, including nominal plated connector travel. Those values meet Raspberry Pi’s recommended 0.15 mm target. The first physical boards will be used to validate the power and high-speed interfaces. [CM4 layout guidance](https://datasheets.raspberrypi.com/cm4/cm4-datasheet.pdf)

The default tscircuit entry point is `index.circuit.tsx`. Run `npm run build` to generate the carrier’s twelve-sheet schematic PDF and circuit JSON in `dist/index/`. The carrier source captures both 100-contact CM4 receptacles, their mounting pattern, a dedicated 5 V bench input, the CM4-derived 3.3 V GPIO reference, and a normally open recovery strap. The USB-C recovery sheet adds 5.1 kΩ device pull-downs, a USBLC6-2SC6 ESD clamp, and a TS3USB221E data switch. Q1 senses host VBUS and that VBUS powers the ESD clamp. The switch takes its operating power from the CM4 3.3 V rail. The interlock enables recovery only with a connected recovery cable and asserted RUN_PG. Host mode requires RUN_PG and the recovery cable to be absent. The module USB ID sinks only when host mode is permitted. J9 is fitted with the host-mode shunt open for recovery-first bring-up. Change mode with power removed. Apply the shorting shunt on J4 only with power removed, when setting up CM4 USB recovery. The separate KiCad layout supplies the CAM data.

The serial console has a dedicated USB-C port at J6. Its USB VBUS powers an AP2112K regulator and a 3.3 V CH340C bridge. A TXU0202 carries one UART direction per channel and isolates the outputs when either supply is absent. R10 links CM4 GPIO14 (TX) to bridge RX for receive-only logging. R9 links bridge TX to CM4 GPIO15 (RX). Both links are unpopulated by default. Populate only after verifying the CM4 UART pinmux and power-off behavior.

CM4 Lite storage uses the underside microSD socket J7, the same six SD signal connections as Raspberry Pi’s reference board, and an RT9742 load switch. The 12 kΩ pull-up enables card power for boot. The CM4 can then disable the card using SD_PWR_ON. A TPD6E004 clamps the six signals, and the card and protection circuitry use the CM4-derived 3.3 V supply. SD card detection and SD_VDD_OVERRIDE are left open. The socket faces the left board edge from the underside. Card insertion clearance and signal timing still need validation.

The CM4 Ethernet sheet maps all four PHY pairs to a HanRun HR911130A 1:1 Gigabit MagJack. It uses two ground-referenced ESD arrays, a 100 nF bypass for the jack’s shared PHY center tap, and two active-low LEDs. The jack faces the right board edge and does not expose PoE power pins. Verify EMC performance, placement, 100 Ω differential impedance, and intra-pair length matching before fabrication. [HanRun HR911130A datasheet](https://datasheet.lcsc.com/datasheet/pdf/d9b1e130e54a44fe9872ced55aa393e4.pdf)

The USB2512BI hub U11 uses a 24 MHz crystal and a dedicated 3.3 V regulator. U15 and U21 hold it in reset until its supply is valid and the host interlock allows USB host mode. The two USB-A ports J10 and J11 use independent TPS2553 current-limit switches and fault feedback. Each port uses a 43.2 kΩ 1% limit resistor for a calculated 544–673 mA threshold and a dedicated 150 µF VBUS capacitor. The placement draft uses an 85 × 86 mm outline for the two edge-facing USB-A ports. Verify edge access, the clock network, hub thermal-pad stitching, input voltage drop, and USB power and signal integrity on the selected stackup. [USB2512B datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/00001692C.pdf) · [TPS2553 datasheet](https://www.ti.com/lit/ds/symlink/tps2553.pdf)

The production power input draft uses the dedicated USB-C port J12, STUSB4500 sink controller U22, and latching TPS259474 eFuse U23. The eFuse requires both the sink-enable and PDO3 signals and a valid input voltage. Its nominal rising UVLO and OVLO thresholds are 13.2 V and 16.8 V. TP2 exposes the protected 15 V rail for bring-up. U24 converts this rail to 5 V after U23 completes inrush and asserts power good.

Program and read back the STUSB4500 NVM through J13 at I²C address 0x28 before production bring-up. Use a 5 V USB source to power U22 and external 3.3 V open-drain bus pull-ups on the fixture. Configure PDO1 at 5 V, PDO2 at 9 V, PDO3 at 15 V / 3 A, POWER_OK configuration 2, and POWER_ONLY_ABOVE_5V enabled. The factory 15 V PDO2 leaves the PDO3 gate closed. The factory 20 V PDO3 exceeds the eFuse voltage window. Verify power removal on detach and renegotiation, actual current limiting, VBUS surge behavior, and power-path thermal performance. [STUSB4500 datasheet](https://www.st.com/resource/en/datasheet/stusb4500.pdf) · [TPS25947 datasheet](https://www.ti.com/lit/ds/symlink/tps25947.pdf)

The default USB-C power build fits the R54 link and leaves the R55 link and J3 bench terminal unpopulated. For bench bring-up, remove R54 and fit R55 and J3 with all power disconnected. Fit exactly one link. TP3 exposes the buck output, TP4 exposes its power-good signal, and TP1 measures the selected 5 V rail. Six 0.20 mm branches connect TP1 to the CM4 power contacts. Both inner layers carry ground fills. The feedback divider gives a calculated 4.83–5.16 V steady-state range at U24 before distribution loss and load transients. The eFuse-to-buck and buck-to-selector feeds have explicit routes, with parallel vias at the buck output crossover. Validate connector current sharing, voltage drop, load transients, and temperatures before releasing the power path.

J14 follows the Raspberry Pi 40-pin signal and ground pinout. The GPIO rail and pins 1 and 17 use the CM4’s 3.3 V supply, and pins 2 and 4 are open. Pins 27 and 28 carry the HAT ID bus. Avoid driving signals into an unpowered CM4. GPIO14 and GPIO15 are shared with the USB serial console when its isolation links are fitted.

R56 is a permanent 10 mΩ shunt in the CM4 feed. The host USB ports draw from the upstream 5 V rail, so the shunt measures the CM4 branch. TP5 is the upstream sense point and TP6 the downstream point. The unpopulated INA226 option U25 uses external 3.3 V and I²C pull-ups from the J15 fixture. Both address pins are low for I²C address 0x40. D4 indicates upstream 5 V, and D5 is driven by the module’s active-low activity signal. The shunt sense traces leave the inner edges of the terminals, separate from the load-current copper. Verify the sense voltage with a calibrated load before relying on the monitor. [INA226 datasheet](https://www.ti.com/lit/ds/symlink/ina226.pdf)

The KiCad board records the JLC04161H-2116 stackup and ENIG surface finish. The nominal 2D straight-run model in `layout/estimate-impedance.py` estimates 92 Ω for 0.18 mm USB traces with a 0.22 mm edge gap and 99 Ω for 0.15 mm Ethernet traces with a 0.21 mm gap on its finer grid. The model uses the published solder mask and 2116 dielectric values and assumes a continuous adjacent reference plane. Run it with Python, NumPy, and SciPy. Run `python3 layout/audit-signal-routes.py` with KiCad’s `pcbnew` Python module to reproduce the pad-to-pad lengths and ground-fill sampling. Add `--include-through-hole-travel` to estimate the extra travel between a plated pad’s connection layer and the component side. Verify the estimated straight-run impedance with the fabricator and validate the breakouts and transitions on the prototype. [JLCPCB controlled impedance stackups](https://jlcpcb.com/impedance)

The CM4-to-switch USB pair uses the bottom layer with two 0.30 mm through-drills per member and ground stitching at both transitions. The two lengths differ by approximately 0.002 mm. The switch-to-recovery-port data traces pass through the ESD clamp and branch at the midpoint of each connector bridge. Path estimates from the switch pads to the connector pads differ by 0.015 mm for each plug orientation. Both orientations pass board-level clearance and connectivity checks. Moving the second configuration-channel trace off the recovery reference layer reduced the longest sampled gap on D+ to 1.46 mm. The local recovery ground fill reduced the longest sampled D− gap to 1.20 mm. The separated sections around the clamp and connector are included in prototype signal-integrity validation. Confirm the stackup, return-path continuity, and 90 Ω differential impedance before fabrication.

The host switch-to-hub link now uses coupled outer-layer runs and three matched layer transitions. The estimated switch-to-hub path difference is 0.048 mm. Ground stitching was added near the switch and the central transition. Moving host port 1 to a coupled front-layer run reduced the longest sampled gap on the switch-to-hub link from 4.49 mm to 1.79 mm. On host port 2, the positive breakout now runs on the front and the port-enable trace stays clear of the negative run’s ground reference. The longest sampled gap on that link fell from 2.63 mm to 1.02 mm. Modeling the USB-A contacts from the component side gives estimated host port 1 and 2 path differences of 0.067 mm and 0.070 mm. Moving the port-control routing also reduced port 1’s longest sampled gap to 1.44 mm. Moving the CM4 USB ID and hub reset crossings off the adjacent ground layers raised the switch-to-hub sampled ground coverage to 66% and 73% on the two outer-layer paths.

The socket is Hirose DF40C-100DS-0.4V(51), the 1.5 mm stacking option in the CM4 datasheet. All 200 carrier pad centers and copper dimensions and all four mounting holes were matched against the official CM4 IO Board CAD after a 180-degree rotation. The carrier uses the official numbering and verified geometry. See the [CM4 datasheet](https://datasheets.raspberrypi.com/cm4/cm4-datasheet.pdf) and [CM4 IO Board KiCad design files](https://datasheets.raspberrypi.com/cm4io/CM4IO-KiCAD.zip).

## Development plan

- [ ] Confirm required CM4/RK3566 interfaces and exact RK3566 revision with Abse; review overlap with Mustafa.
- [ ] Build the 200-contact compatibility matrix and review against module/reference schematics.
- [ ] Verify connector footprints, pin numbering, mating height, mounting geometry and keepouts.
- [ ] Finalize power budget, USB role switching, recovery and serial console architecture.
- [ ] Select exact components and alternatives; verify supplier stock and cost.
- [ ] Initialize tsCircuit project and create subsystem schematics, then the top-level circuit.
- [ ] Route the PCB using verified stackup constraints; run connectivity, ERC/DRC and mechanical checks.
- [ ] Obtain design review and verify manufacturing files (Gerbers/drills, BOM, CPL, assembly drawing).
- [ ] Collect real quantity quotes; obtain purchase approval and order prototypes.
- [ ] Perform bring-up, module compatibility, thermal and functional tests; resolve issues before commercial release.

## Prototype acceptance checklist

| Test | Pass criteria |
| --- | --- |
| Unpowered checks | No rail shorts; correct connector orientation and power/ground continuity |
| Power input | Valid PD negotiation, controlled startup, stable 5 V at defined loads, safe fallback and no VBUS backfeed |
| Power measurement | Confirm shunt calibration and startup/idle/load current against reference measurement |
| CM4 eMMC | Recovery/flash with rpiboot or supported tool; cold boot and serial logs |
| CM4 Lite | microSD image boots reliably; repeat power cycles |
| RK3566 | Verified module-specific boot/recovery, console and supported interfaces on exact hardware revision |
| USB | Host devices enumerate and transfer data; recovery mode works independently; current-limit behavior checked |
| Networking | Pi: native Ethernet link and transfer test; RK: compatible USB Ethernet adapter test |
| GPIO | Safe levels and basic supported GPIO, UART, I2C/SPI smoke tests |
| Thermal/mechanical | Safe temperatures under sustained load; accessible connectors, correct module fit and cooling |
| CM5 (secondary) | Repeat relevant tests on CM5/eMMC and Lite only after electrical compatibility is proven |

Do not advertise module compatibility until physical tests pass for that module. Record the module revision, OS/firmware version, test conditions and results. Follow the team's manufacturing checklist and assess ESD/EMC requirements before retail release.

## References

- [Raspberry Pi Compute Module hardware documentation](https://www.raspberrypi.com/documentation/computers/compute-module.html) — links to CM4/CM5 datasheets, reference carrier designs, and flashing procedures.
- [CM4 IO Board design files](https://pip.raspberrypi.com/categories/756-raspberry-pi-compute-module-4-io-board)
- [CM5 IO Board design files](https://pip.raspberrypi.com/categories/1097-raspberry-pi-compute-module-5-io-board)
- [CM5 datasheet, Appendix B: CM4/CM5 differences](https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-7-cm5-datasheet.pdf)
- [Raspberry Pi USB boot tooling](https://github.com/raspberrypi/usbboot)
- [tsCircuit documentation](https://docs.tscircuit.com/)

**Next implementation milestone:** complete the high-current 5 V routing and shunt sense connections, route the remaining interfaces, and validate the power path. Verify the CM4 connector current and mating orientation and route the USB and Ethernet pairs on the selected stackup. Keep all changes in `rushabhcodes/cm-dev-carrier` while the design is being evaluated.
