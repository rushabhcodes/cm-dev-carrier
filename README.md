# CM Dev Carrier

A compact, headless Compute Module development and test carrier designed with [tsCircuit](https://tscircuit.com/). The board is intended for developing, bringing up and debugging both Raspberry Pi Compute Modules and tsCircuit's own compute modules.

**Status:** V1 design proposal. No schematic, routed PCB, production BOM, quotes or hardware compatibility tests exist yet. Do not manufacture from this specification.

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

**Next implementation milestone:** capture and verify an isolated buck power-supply schematic, then resolve connector-current and module compatibility gates before wiring the module. Keep all changes in `rushabhcodes/cm-dev-carrier` while the design is being evaluated.
