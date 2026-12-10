# V1 electrical architecture

**Status:** circuit-level design proposal, not a schematic or approved BOM. No simulation, bench measurement, JLCPCB quote, or hardware test has been run. Review before wiring the module connectors. The design prioritizes CM4 and RK3566; CM5 is secondary.

## 1. Power

Use a dedicated USB-C sink port (no data, no source capability). Require a fixed 15 V / 3 A PD contract for normal operation. Do not rely on a charger offering 5 V / 5 A or the module's optional CC pins. A charger that cannot negotiate the required contract must leave the main load off and indicate insufficient power.

```mermaid
flowchart LR
    J["USB-C PD IN"] --> F["Input fuse, TVS, PD control"]
    F --> E["Contract-gated reverse-blocking power path"]
    E --> B["15 V to 5 V buck"]
    B --> M["Module power switch / high-side shunt"]
    M --> CM["All six module 5 V pins"]
    B --> A["Carrier 3.3 V logic regulator"]
    B --> P1["USB host 1 current limit"]
    B --> P2["USB host 2 current limit"]
    B --> FAN["Optional fan switch"]
    CM --> V["Module-derived GPIO VREF strap"]
    M --> T["Kelvin test points / optional INA226"]
```

See [BOM sourcing](bom-sourcing.md) and [standalone buck design input](buck-design.md) for exact candidates and the new connector-current qualification gate. The 3 A allocation is reserve in the converter budget only, not an authorized connector current; the exact mating connector and module peak load must be qualified first.

### Candidate blocks

| Block | Proposed part / behavior |
| --- | --- |
| PD negotiation | [STUSB4500](https://www.st.com/en/interfaces-and-transceivers/stusb4500.html), standalone sink; program only the mandatory 5 V PDO and a 15 V / 3 A high-power PDO. This replaces CH224K as the preferred research candidate because its configurable contract-gating behavior is documented. |
| Input power path | [TPS25947 family](https://www.ti.com/product/TPS25947), reverse-blocking eFuse candidate. Choose exact variant, OVP/current limit, slew rate and fault behavior; implement ST controller's required VBUS switch, discharge and sense circuit per its datasheet. |
| DC/DC | [TPS56637](https://www.ti.com/product/TPS56637), 6 A rated buck, designed for 5 V / 5 A board budget; component rating is not proof of sustained board-level current. |
| Module load switch | Candidate reverse-blocking, current-limited switch with controlled inrush; default off until valid 5 V and deliberate power enable. Size for module peak current, voltage-drop and power-cycle timing. |
| Module current monitor | Permanent 10 mΩ Kelvin shunt, provision for [INA226](https://www.ti.com/product/INA226) on an isolated/externally accessible I2C debug header; no added MCU required for V1. |
| Host VBUS | Independently current-limited switches (TPS2553 class); per-port overcurrent and enable to hub, isolated from flash and debug VBUS. |
| Input / IO protection | TVS and fuse chosen for PD VBUS tolerance, ESD arrays for externally accessible connectors, reverse-current and inrush protection. |

The STUSB4500's programmed above-5-V gating can keep the sink path disabled when a higher-voltage contract is unavailable. Its power-status outputs can retain state after detach; never use a POWER_OK signal by itself as the load enable. Combine the attach/contract path with voltage-window qualification, PD current matching and fault gating; verify initial NVM programming and readback. An unprogrammed part must not power the module by default. Validate actual EN/UVLO, OVP and fault timing against the selected protection circuit.

### Power budget

The [budget CSV](power-budget.csv) allocates **5 A total at 5 V**, not 5 A exclusively to the module.

| Load | 5 V allocation |
| --- | ---: |
| Compute module (includes module-powered IO and SD) | 3.00 A |
| USB host port 1 | 0.50 A |
| USB host port 2 | 0.50 A |
| Carrier logic, hub, indicators | 0.30 A |
| Optional 5 V fan | 0.20 A |
| Unallocated margin | 0.50 A |
| Total including reserve | 5.00 A |

- 15 V × 3 A = 45 W contracted input. At a conservative assumed 85% conversion efficiency, delivering 25 W at 5 V requires approximately 29.4 W input, or 1.96 A at nominal 15 V. This excludes pre-regulator losses; measure at worst-case input voltage and load, including inrush.
- CM5's datasheet recommends designing for up to 2.5 A module input; the 3 A allocation covers an engineering allowance, not a certified RK3566 limit. Verify CM4/RK startup, sustained load and rail-output consumption separately. The exact plug/receptacle current limits must be qualified separately; see the BOM sourcing gate. The two USB2 ports are budgeted for 500 mA each after configuration; no fast-charge guarantee. Do not populate a powered 5 V GPIO header or extra loads without re-budgeting.
- Both Pi modules specify 4.75–5.25 V at their main input pins. Target 4.85–5.15 V at the mating module contacts under steady load, then test transient droop/overshoot and surprise removal against the module limits. Include shunt, switch, copper and connector drops. Do not raise the regulator setpoint beyond safe module limits to hide losses.
- A 10 mΩ shunt drops 30 mV and dissipates 90 mW at 3 A (50 mV and 250 mW at 5 A). Use Kelvin pads and select a resistor with adequate tolerance, derating and transient capability; leave a permanent current path, not a removable jumper that can open the supply. The monitor is optional population. Expose meter/test pads and validate calibration before claiming measurement accuracy.
- Select the actual inductor, feedback, input/output capacitors and protection from the TI design procedure and selected PCB stackup; check DC-bias and thermal derating, worst-case saturation/current limit, ripple and stability. No final passive values yet. A 6 A IC rating does not establish a 5 A PCB thermal rating.

## 2. Module rails, GPIO and reset

Both Pi modules need their GPIO reference input (absolute pin 78) connected to one of their own supported rail outputs. It must not be left floating or tied to ground. Do not substitute the carrier's independent 3.3 V rail. The current RK module's pin 78 directly supplies VCCIO6; its acceptable voltage, current demand and sequencing must be confirmed with Abse.

| Module contact(s) | V1 treatment |
| --- | --- |
| 77,79,81,83,85,87 | Candidate 5 V input contacts; all six fed from the protected module rail after physical pin mapping review |
| 84,86 | Module 3.3 V output candidates; verify both contacts and loading |
| 88,90 | Module 1.8 V output candidates; verify both contacts and loading |
| 78 | Mutually exclusive solder-option link to module-derived 1.8 V or 3.3 V, chosen and reviewed before power-on. Pi prototype target is 3.3 V; do not assume that value for RK. Prevent simultaneous strap population. |
| 92,99,100 | Default disconnected for generic module operation; no common reset/enable semantics. Carrier-side power switch provides power cycling after orderly OS shutdown. |
| 94,96 | Not connected. Module CC/analog pins must never meet the independent 15 V PD circuit. |
| GPIO, ID pins | Raspberry Pi-style header footprint; populate/routable links only for verified voltage domains. Clearly label the actual logic voltage, not universally 3.3 V. Header 5 V pins disconnected by default; no unprotected external power injection. |

No header peripheral may drive module GPIO while the module is off. Check module rail shutdown sequencing and reverse current through every external interface. Keep module power off until a reviewed VREF option is fitted; a missing strap is a bring-up blocker, not a valid shipping configuration.

### Serial console

Use a dedicated USB-C device receptacle with Rd on both CC contacts and USB-to-UART bridge (CH340C candidate; confirm logic supply and datasheet pinout). Power the bridge in its documented 3.3 V configuration from a separate debug-cable-powered 3.3 V regulator, not the module or main carrier rail. AXC translator supplies must not exceed 3.6 V. Do not connect debug VBUS to carrier or module 5 V. Isolate the TX/RX paths with two independent fixed-direction [SN74AXC1T45](https://www.ti.com/product/SN74AXC1T45) candidates, with the module-side supply referenced to the verified module I/O rail. One two-bit common-direction translator cannot implement opposite UART directions. These parts provide partial-power-down isolation; confirm supply ramp and current leakage under all plug/power combinations. Provide disconnect links, initially receive-only monitoring if pinmux/console ownership is uncertain. Pi GPIO14/15 are candidate console pins; do not assume RK boot UART function or polarity until its firmware/device-tree and hardware are checked. Keep the corresponding header pins from being externally driven at the same time.

## 3. Shared USB 2.0 host and recovery

The common module data pair (absolute 103 D− and 105 D+) feeds a single high-speed 2:1 switch. Prefer [TS3USB221E](https://www.ti.com/product/TS3USB221E) based on its datasheet section 5.5: Ioff is specified at VCC=0 V with I/O up to 5.25 V (±2 µA max). It has no separate VBUS pin. TS3USB3000 is an alternate only; its Ioff specification is conditional on VCC and VBUS both being zero. Confirm OE/SEL behavior, board-level isolation, ESD paths and powered transitions. Add isolation or choose a different part if the powered-off case is not guaranteed. Never simply split the differential pair. Keep external connector ESD protection near the connector, route 90 Ω differential pairs on a continuous reference plane and limit stubs per the reference/USB requirements.

```mermaid
flowchart LR
    CM["Module USB2 D-/D+"] <--> MUX["USB2 switch / default disabled"]
    MUX <-->|Host| HUB["Self-powered USB2514B"]
    HUB <--> H1["USB-A host 1"]
    HUB <--> H2["USB-A host 2"]
    MUX <-->|Recovery| FLASH["USB-C device / flash"]
    FLASH --> DET["Isolated VBUS detect"]
    DET --> CONTROL["Hardware mode interlock"]
    SEL["Unpowered HOST / RECOVERY selection"] --> CONTROL
    PG["Module power-good"] --> CONTROL
    CONTROL --> MUX
    CONTROL --> HUB
    CONTROL --> ID["Open-drain ID control"]
    ID --> CM
```

V1 uses an explicitly selected HOST or RECOVERY mode, set with power off. Avoid undocumented runtime OTG switching. For Pi modules, ID (pin 101) is pulled low in host mode and released in recovery/device mode; the OS/boot configuration must agree. RK ID behavior and voltage require separate verification. Use hardware interlocking rather than firmware alone to keep the paths mutually exclusive. Host hub reset and downstream VBUS are gated by power-good, host mode and absence of flash cable. A recovery cable inserted in HOST mode disables host data/VBUS without enabling recovery until the user powers off and selects RECOVERY. Switching transients must be handled with break-before-make or OE disable before changing selection.

### Required mode truth table

| Valid module power | Mode | Flash VBUS detected | Data switch | Hub | Host VBUS | Pi ID |
| --- | --- | --- | --- | --- | --- | --- |
| No | Either | Either | Disabled / isolated | Reset/off | Off | Released |
| Yes | HOST | No | Hub upstream | Active | Enabled subject to limits | Low |
| Yes | HOST | Yes | Disabled / isolated | Reset | Off | Released |
| Yes | RECOVERY | No | Disabled / isolated | Reset | Off | Released |
| Yes | RECOVERY | Yes | Flash port | Reset | Off | Released |

Use the recovery USB-C receptacle as a USB2 UFP, with both CC Rd, paired orientation D+/D− pins, isolated VBUS sense and no carrier power sourcing. Confirm external cable unplug/detach behavior and recovery endpoint operation with each module. Debug USB is independent.

Select USB2514B (or verified in-stock two-port hub), configure only two exposed ports, use a self-powered configuration and properly derive upstream VBUS presence in host mode from the qualified module power/role circuit. Use independent port power and overcurrent signals per the hub datasheet; do not leave unused ports configured as active. Validate reset, clock, bias, internal regulator and straps/EEPROM. Do not claim CM5 USB2 flash-drive boot support; test host operation separately from recovery.

## 4. Recovery and removable storage

Pi recovery is a separate passive, normally open strap for nRPIBOOT (pin 93), used only when a verified module profile requires it. For CM4/CM5 eMMC recovery: power off, select RECOVERY, configure the module's documented USB boot strap, connect flash USB, apply valid main power, use the official rpiboot workflow, then remove power before returning to HOST/normal boot. Verify the exact current official procedure. Do not automatically assert nRPIBOOT merely because a USB cable is attached.

For RK3566, pin 93 is connected to eMMC clock through R37 (1 kΩ) in the pinned netlist. Do not assume Pi recovery wiring or short that node during powered operation. Leave the RK recovery option unpopulated until Abse confirms the MaskROM/loader sequence, resistor behavior, voltage and tools. Confirm UART mux/boot logging at the same time.

Provide a four-bit microSD footprint with short traces, switched card supply and ESD as required by the reference design. On Pi eMMC variants the external SD pins are unavailable; enable removable storage only for validated Lite variants. RK exposes four data bits, CMD, CLK and SD_PWR_ON; confirm card voltage switching, pull states and boot support with Abse. Review SD_PWR_ON (pin 75) module-specific startup/pull requirements and leave SD_VDD_OVERRIDE (73) unused unless deliberately required. Avoid powering the SD card from the carrier when the module domain is off.

## 5. Ethernet and layout

Native Ethernet is Pi-only on this revision. Use the Pi reference magnetics/pair mapping and grounding; design 100 Ω differential pairs with the reference skew and keepout requirements. RK uses USB networking, not native RJ45; do not advertise Gigabit throughput via the USB2 dongle. Final MagJack, connector height, module outline and antenna/thermal clearances require CAD and datasheet verification.

Four-layer target: signals/components on L1, continuous ground L2, power and low-speed routing on L3, signals on L4 with verified return paths. Stackup and impedance geometry are pending fabricator selection; no trace dimensions yet. Keep converter hot loops short, preserve return paths, and separate switch-node copper from USB, Ethernet and precision current-sense traces.

## 6. Verification gates

| Before schematic | Before ordering | On prototype |
| --- | --- | --- |
| Current CM4 datasheet and CAD; connector pin numbering / mating fit | Pin-to-net review, ERC/DRC, exact footprints and BOM availability | Unpowered continuity, correct polarity and no shorts |
| RK exact module revision, voltage/sequence, UART, SD and recovery confirmation | Power loss, load-step, thermal and fault calculations; impedance stackup | PD source tests: no/insufficient contract, valid contract, brownout, detach |
| Select actual PD/eFuse/USB mux/level translator variants and check all power states | Check protection thresholds and all hardware interlocks, including powered-off debug/flash | Electronic load 0–5 A staged thermal/rail tests with module disconnected first |
| Review supply budget and VREF strap options | Confirm no backfeed paths and reference design alignment | Verify no backfeed with any cable powered, all mode rows and actual module cold boots |

Do not release a wired module schematic until intended contacts have approved directions/voltages and physical mapping. The power block can be developed independently on a standalone test schematic, with no module attached. All components, passives, JLCPCB availability and actual cost remain subject to verification.

## Primary references

- [CM4 datasheet, 2020-10-17 mirror, Table 3 and interface sections](https://partco.fi/uploads/presta_attachments/cm4-datasheet.pdf) and [current documentation](https://www.raspberrypi.com/documentation/computers/compute-module.html). Current official full CM4 datasheet could not be retrieved.
- [CM5 datasheet, DS-8](https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-8-cm5-datasheet.pdf), pin table, USB2 interface, and Appendix B.
- [CM4 IO board circuit diagram, Figure 7](https://pip-assets.raspberrypi.com/categories/756-raspberry-pi-compute-module-4-io-board/documents/RP-008172-DS-1-cm4io-datasheet.pdf) — hub/multiplexer reference.
- [RK3566 v0.1.31 netlist](https://github.com/Abse2001/rk3566-lpddr4-module/blob/769ebf594f74d9d05707754cb278d30a4ccfa093/source/design/netlist.json).
- [STUSB4500 datasheet](https://www.st.com/resource/en/datasheet/stusb4500.pdf), sections 2.2.10 and 3.3.
- [TI TPS56637](https://www.ti.com/product/TPS56637), [TPS25947](https://www.ti.com/product/TPS25947), [INA226](https://www.ti.com/product/INA226), [TS3USB221E](https://www.ti.com/product/TS3USB221E), [TS3USB3000](https://www.ti.com/product/TS3USB3000), [SN74AXC1T45](https://www.ti.com/product/SN74AXC1T45).
- [Microchip USB2514B](https://www.microchip.com/en-us/product/USB2514B) and [Raspberry Pi USB boot](https://github.com/raspberrypi/usbboot).
