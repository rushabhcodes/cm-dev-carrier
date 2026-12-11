# CM Dev Carrier

A compact, headless development and test carrier for the Raspberry Pi Compute Module 4, designed with [tsCircuit](https://tscircuit.com/).

**Status:** The Rev A schematic is ready for hosted routing. Fabrication release requires checks on the hosted layout and confirmation of assembly sourcing.

## Motivation and scope

The carrier provides a bench platform for powering a CM4, flashing an OS, reading boot logs, measuring current, and exercising interfaces.

| Module | Rev A validation target |
| --- | --- |
| Raspberry Pi CM4 (eMMC) | Boot, USB recovery, serial console, Ethernet, GPIO and USB |
| Raspberry Pi CM4 Lite | Boot from microSD and test the common interfaces |

**Fit only a Raspberry Pi CM4 or CM4 Lite.** Rev A uses CM4 pin 92 as `RUN_PG` for the USB role interlock. CM5 uses that contact as `PWR_Button`. CM5, RK3566, and other connector-compatible modules are outside this board’s scope. The [connector audit](research/compatibility.md) records the earlier cross-module research.

## V1 feature targets

| Subsystem | Proposed specification |
| --- | --- |
| Module interface | One compute module, dual 100-pin 0.4 mm-pitch connectors, verified mounting and antenna clearance |
| Power | Dedicated USB-C PD sink; candidate 15 V / 3 A input and regulated 5 V rail targeting 5 A, subject to power-budget and thermal verification |
| Debug | Dedicated USB-C-to-UART console plus accessible UART test pads, with compatible logic levels and no power backfeed |
| Recovery | Dedicated USB-C USB 2.0 device port, boot/recovery jumper or switch and documented module-specific flashing procedure |
| USB peripherals | One USB 2.0 host port with current-limited 5 V power |
| Ethernet | Gigabit Ethernet RJ45 with compatible magnetics and ESD protection where the module exposes the necessary interface |
| Storage | On-module eMMC; microSD socket for supported Lite/removable-storage variants |
| GPIO | Raspberry Pi-style 40-pin footprint; expose only verified module voltage domains, 5 V header power disconnected by default |
| Diagnostics | Power/status LEDs, labeled test points, permanent Kelvin current-measurement shunt and documented voltage checks |
| Controls | Clearly labeled CM4 boot, recovery and power controls |
| Mechanical | 85 × 86 mm, four-layer PCB with top-side-only assembly, accessible ports, mounting holes, heatsink/antenna keepouts and optional fan provision |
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
    LIMIT --> HOST["USB-A host port"]
    CM <-->|"Shared USB 2.0"| MUX["USB role switch"]
    MUX <--> HOST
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
| USB-A host | Direct USB 2.0 path through the role switch, with a TPS2553 current limit and USBLC6-2SC6 protection |
| USB 2.0 switch | TI TS3USB221ERSER preferred candidate; datasheet Ioff specified with VCC=0; validate complete off-state behavior |
| USB-to-UART | WCH CH340C candidate with two independent fixed-direction, power-off-safe translators; confirm module console pinmux |
| USB port protection | TI TPS2553 or equivalent current-limited switch, suitable ESD protection and VBUS sensing |
| Remaining parts | USB-C connectors, host connectors, Ethernet MagJack, microSD socket, passives, switches, LEDs, current-sense components and fan connector |

Use [JLCSearch](https://jlcsearch.tscircuit.com/) and [JLCPCB's parts library](https://jlcpcb.com/parts) for availability and cost. Prefer well-stocked alternatives and validate inventory for a 200-board run (at least 400 module connectors, plus assembly attrition). Record alternatives and any extended-part/setup costs. Indexed catalog stock and reference prices for selected candidates are documented separately; actual JLC assembly availability and manufacturing quotes remain unconfirmed.

## Market and cost targets

The carrier is for repeated CM4 bring-up. Use dedicated USB-C ports for eMMC recovery and receive-only boot logs, and measure the module branch with a meter at TP5 and TP6. The 10 mΩ shunt gives 10 mV per amp and excludes USB-A peripheral current. With a CM4 configured for UART logging, a standard USB data cable connects the console. Fit the optional transmit link for interactive use after checking the pinmux.

| CM4 carrier | Carrier price | With serial console | eMMC recovery | When to choose it |
| --- | ---: | ---: | --- | --- |
| CM Dev Carrier | $39.00 target | $39.00 with an existing USB data cable | Dedicated USB-C, with separate USB-C PD input | Repeated headless bring-up with a built-in boot console and CM4-only current test points |
| [DFRobot PiTray mini](https://www.dfrobot.com/product-2196.html) | $14.50 | $24.45 with USB-to-TTL cable | USB-C shared with power, eMMC boot switch | Low-cost CM4 with HDMI, Gigabit Ethernet and one USB 2.0 port |
| [Waveshare CM4-IO-BASE-A](https://www.waveshare.com/product/cm4-io-base-a.htm) | $18.99 | $28.94 with USB-to-TTL cable | USB-C shared with power | Compact general-purpose CM4 with HDMI and Gigabit Ethernet. [Board documentation](https://www.waveshare.com/wiki/CM4-IO-BASE-A) |
| [Raspberry Pi CM4 IO Board](https://www.adafruit.com/product/4787) | $35.00 | $44.95 with USB-to-TTL cable | Dedicated Micro USB | Dual HDMI, PCIe and camera/display expansion. [Board datasheet](https://datasheets.raspberrypi.com/cm4io/cm4io-datasheet.pdf) |

US listings checked 11 Dec 2026. Prices exclude compute modules, power supplies, freight and tax. The external-console totals use a $9.95 USB-to-TTL cable. Buyers who own one can use the carrier-only column. Our workflow requires a compatible USB-C PD supply, data cables, and a meter for current measurement. [Adafruit console cable](https://www.adafruit.com/product/954)

At $39, the premium over a Waveshare setup with a new console cable is $10.06. At an illustrative $60/hour of bench time, the board needs to save about 10 minutes over its working life to cover that premium, or 2 minutes per run over five bring-ups. For a buyer who already owns the console cable, the premium is $20.01, or about 4 minutes per run over five bring-ups.

For the pilot, time five paired runs against the Waveshare setup using the same CM4, firmware image and UART settings. Record hands-on time from a disconnected setup to an eMMC flash and first captured boot log. Report flash wait time separately. Check that console logging and recovery work with the expected power sequence. Use a reference meter to verify the CM4 shunt reading at idle and under load, then check that changing the USB peripheral load leaves the module-branch reading within the measurement tolerance. Demonstrate this workflow before using a time-saving claim.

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

Run `npm run fabrication:export:buck` to rebuild the bench board, check routed copper, and write `dist/buck-bench-fab.zip`. The ZIP includes the four copper layers, board outline, plated drills, mask, silkscreen, paste, and draft BOM and placement CSVs. The bare-board prototype assumes a standard 1.6 mm four-layer FR-4 stack with 1 oz outer copper. Review the assembly CSVs and part availability before ordering assembly.

## Hosted carrier routing

The tscircuit website builds `index.circuit.tsx` from source with the built-in tscircuit autorouter. The hosted package excludes local PCB artwork, build output and routing caches. Publish source only to trigger a new hosted build.

The native system diagram in `carrier-system.tsx` has separate interface and power pages. The schematic-only build exports the eleven-sheet PDF and both system diagrams under `dist/index/`.

The prior KiCad prototype is documented in the [prototype release notes](layout/prototype-release.md). Review the hosted board's clearance, connectivity, power path and 90 Ω USB / 100 Ω Ethernet targets before releasing its Gerbers.

The default tscircuit entry point is `index.circuit.tsx`. Run `npm run build` to generate the carrier’s eleven-sheet schematic PDF and circuit JSON in `dist/index/`. The carrier source captures both 100-contact CM4 receptacles, their mounting pattern, a dedicated 5 V bench input, the CM4-derived 3.3 V GPIO reference, and a normally open recovery strap. The USB-C recovery sheet adds 5.1 kΩ device pull-downs, a USBLC6-2SC6 ESD clamp, and a TS3USB221E data switch. Q1 senses host VBUS and that VBUS powers the ESD clamp. The switch takes its operating power from the CM4 3.3 V rail. The interlock enables recovery only with a connected recovery cable and asserted RUN_PG. Host mode requires RUN_PG and the recovery cable to be absent. The module USB ID sinks only when host mode is permitted. J9 is fitted with the host-mode shunt open for recovery-first bring-up. Change mode with power removed. Apply the shorting shunt on J4 only with power removed, when setting up CM4 USB recovery.

The serial console has a dedicated USB-C port at J6. Its USB VBUS powers an AP2112K regulator and a 3.3 V CH340C bridge. Two SN74LVC1T45 translators carry one UART direction each and isolate their ports when either supply is at ground. R10 links CM4 GPIO14 (TX) to bridge RX for receive-only logging. R9 links bridge TX to CM4 GPIO15 (RX). R10 is fitted for receive-only logging. R9 ships open. Verify boot logging with the CM4 UART configured, and validate power-off isolation on both sides before release.

CM4 Lite storage uses the top-side microSD socket J7, the same six SD signal connections as Raspberry Pi’s reference board, and an RT9742 load switch. The 12 kΩ pull-up enables card power for boot. The CM4 can then disable the card using SD_PWR_ON. A TPD6E004 clamps the six signals, and the card and protection circuitry use the CM4-derived 3.3 V supply. SD card detection and SD_VDD_OVERRIDE are left open. The socket faces the left board edge. Card insertion clearance and signal timing still need validation.

The CM4 Ethernet sheet maps all four PHY pairs to a HanRun HR911130A 1:1 Gigabit MagJack. It uses two ground-referenced ESD arrays, a 100 nF bypass for the jack’s shared PHY center tap, and two active-low LEDs. The jack faces the right board edge and does not expose PoE power pins. Verify EMC performance, placement, 100 Ω differential impedance, and intra-pair length matching before fabrication. [HanRun HR911130A datasheet](https://datasheet.lcsc.com/datasheet/pdf/d9b1e130e54a44fe9872ced55aa393e4.pdf)

The CM4 USB 2.0 pair reaches J10 through the TS3USB221E role switch and U19 ESD clamp. The USB host interlock enables the TPS2553 USB-A power switch only when host mode is selected, RUN_PG is asserted, and recovery VBUS is absent. R24 pulls enable low while the CM4 logic is unpowered. The 43.2 kΩ 1% limit resistor sets a calculated 544–673 mA threshold, and a 150 µF capacitor supports VBUS transients. Verify VBUS remains off during recovery, check current limiting and hot-plug behavior, and validate the routed 90 Ω differential pair. [TPS2553 datasheet](https://www.ti.com/lit/ds/symlink/tps2553.pdf)

The production power input draft uses the dedicated USB-C port J12, STUSB4500 sink controller U22, and latching TPS259474 eFuse U23. The eFuse requires both the sink-enable and PDO3 signals and a valid input voltage. Its nominal rising UVLO and OVLO thresholds are 13.2 V and 16.8 V. TP2 exposes the protected 15 V rail for bring-up. U24 converts this rail to 5 V after U23 completes inrush and asserts power good.

Program and read back the STUSB4500 NVM through J13 at I²C address 0x28 before production bring-up. Use a 5 V USB source to power U22 and external 3.3 V open-drain bus pull-ups on the fixture. Configure PDO1 at 5 V, PDO2 at 9 V, PDO3 at 15 V / 3 A, POWER_OK configuration 2, and POWER_ONLY_ABOVE_5V enabled. The factory 15 V PDO2 leaves the PDO3 gate closed. The factory 20 V PDO3 exceeds the eFuse voltage window. Verify power removal on detach and renegotiation, actual current limiting, VBUS surge behavior, and power-path thermal performance. [STUSB4500 datasheet](https://www.st.com/resource/en/datasheet/stusb4500.pdf) · [TPS25947 datasheet](https://www.ti.com/lit/ds/symlink/tps25947.pdf)

The default USB-C power build fits the R54 link and leaves the R55 link and J3 bench terminal unpopulated. For bench bring-up, remove R54 and fit R55 and J3 with all power disconnected. Fit exactly one link. TP3 exposes the buck output, TP4 exposes its power-good signal, and TP1 measures the selected 5 V rail. Six 0.20 mm branches connect TP1 to the CM4 power contacts. Both inner layers carry ground fills. The feedback divider gives a calculated 4.83–5.16 V steady-state range at U24 before distribution loss and load transients. Check the routed eFuse-to-buck and buck-to-selector feeds for current capacity. Validate connector current sharing, voltage drop, load transients, and temperatures before releasing the power path.

J14 is unpopulated in the default assembly. Its plated holes follow the Raspberry Pi 40-pin signal and ground pinout. The GPIO rail and pins 1 and 17 use the CM4’s 3.3 V supply, and pins 2 and 4 are open. Pins 27 and 28 carry the HAT ID bus. Avoid driving signals into an unpowered CM4. GPIO14 is shared with the receive-only console. GPIO15 is shared when the transmit link is fitted.

R56 is a permanent 10 mΩ shunt in the CM4 feed. The USB host port draws from the upstream 5 V rail, so the shunt measures the CM4 branch. TP5 is the upstream sense point and TP6 the downstream point. TP5 and TP6 provide Kelvin sense points across the shunt for external measurement. D4 indicates upstream 5 V, and D5 is driven by the module’s active-low activity signal.

The socket is Hirose DF40C-100DS-0.4V(51), the 1.5 mm stacking option in the CM4 datasheet. All 200 carrier pad centers and copper dimensions and all four mounting holes were matched against the official CM4 IO Board CAD after a 180-degree rotation. The carrier uses the official numbering and verified geometry. See the [CM4 datasheet](https://datasheets.raspberrypi.com/cm4/cm4-datasheet.pdf) and [CM4 IO Board KiCad design files](https://datasheets.raspberrypi.com/cm4io/CM4IO-KiCAD.zip).

## Development plan

- [ ] Confirm the CM4 eMMC and Lite bring-up procedures.
- [ ] Review the 200-contact CM4 mapping against the module datasheet and reference schematics.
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
| USB | Host devices enumerate and transfer data; recovery mode works independently; current-limit behavior checked |
| Networking | Native Gigabit Ethernet link and transfer test |
| GPIO | Safe levels and basic supported GPIO, UART, I2C/SPI smoke tests |
| Thermal/mechanical | Safe temperatures under sustained load; accessible connectors, correct module fit and cooling |

Do not advertise module compatibility until physical tests pass for that module. Record the module revision, OS/firmware version, test conditions and results. Follow the team's manufacturing checklist and assess ESD/EMC requirements before retail release.

## References

- [Raspberry Pi Compute Module hardware documentation](https://www.raspberrypi.com/documentation/computers/compute-module.html) — links to CM4/CM5 datasheets, reference carrier designs, and flashing procedures.
- [CM4 IO Board design files](https://pip.raspberrypi.com/categories/756-raspberry-pi-compute-module-4-io-board)
- [CM5 IO Board design files](https://pip.raspberrypi.com/categories/1097-raspberry-pi-compute-module-5-io-board)
- [CM5 datasheet, Appendix B: CM4/CM5 differences](https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-7-cm5-datasheet.pdf)
- [Raspberry Pi USB boot tooling](https://github.com/raspberrypi/usbboot)
- [tsCircuit documentation](https://docs.tscircuit.com/)

**Next implementation milestone:** complete the high-current 5 V routing and shunt sense connections, route the remaining interfaces, and validate the power path. Verify the CM4 connector current and mating orientation and route the USB and Ethernet pairs on the selected stackup. Keep all changes in `rushabhcodes/cm-dev-carrier` while the design is being evaluated.
