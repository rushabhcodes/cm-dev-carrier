# Connector compatibility audit — preliminary

**Scope:** This is historical cross-module research. Rev A targets Raspberry Pi CM4 and CM4 Lite only.

This is a research artifact, not an approved wiring table. [The CSV](pin-matrix.csv) covers all 200 contacts. Every row is UNREVIEWED; CANDIDATE means a proposed connection, not authorization to wire. NC_DEFAULT means leave unconnected for V1. HOLD means resolve before routing. Direction, exact voltage and pull-state must be reviewed against each module schematic before release. The current official CM4 PDF could not be retrieved in full. The mirrored Raspberry Pi CM4 datasheet dated 2020-10-17, Table 3 (printed pages 14–20), is now accessible: all 200 CM4 signal names have been cross-checked against that edition. Four HDMI clock labels have been corrected, and three labels aligned with the datasheet capitalization. This checks pin names only; current-revision electrical and physical verification remains mandatory.

## Sources and revision

- [CM5 datasheet DS-8, Table 4 and Appendix B](https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-8-cm5-datasheet.pdf), revision dated 19 Nov 2026; table and changes inspected visually.
- [CM4 documentation](https://www.raspberrypi.com/documentation/computers/compute-module.html); [CM4 datasheet mirror, 2020-10-17, Table 3](https://partco.fi/uploads/presta_attachments/cm4-datasheet.pdf); [secondary CM4 pin table](https://manuals.plus/upload/shared/441e8650dcc030367f7a120777a532e17d9f1db560cc29446a72d146e1784de4.pdf#page=179).
- [RK3566 v0.1.31 netlist](https://github.com/Abse2001/rk3566-lpddr4-module/blob/769ebf594f74d9d05707754cb278d30a4ccfa093/source/design/netlist.json), pinned to 769ebf594f74d9d05707754cb278d30a4ccfa093; J1 pin 1–100 and J2 local 1–100 mapped to absolute 101–200. Verify physical placement and connector orientation separately.
- [RK3566 README](https://github.com/Abse2001/rk3566-lpddr4-module/blob/769ebf594f74d9d05707754cb278d30a4ccfa093/README.md).

## Findings that change V1

| Interface | Finding | Carrier decision |
| --- | --- | --- |
| Ethernet | RK native Ethernet pins 3–6, 9–12 and LED pins are not connected | Native RJ45 for Pi modules only; use USB Ethernet dongle for RK initially. Do not promise Gigabit throughput on USB2. |
| GPIO reference, pin 78 | RK VCCIO6 directly supplies RK GPIO bank (U1 1L4/1L5), with decoupling and GPIO2/3 pull-ups R40/R41 | Verify acceptable bank voltage and sequencing with Abse; do not tie to either carrier rail by assumption. |
| Recovery, pin 93 | RK CM4_nRPIBOOT is connected via R37 (1 kΩ) to EMMC_CLK | Verify approved Rockchip MaskROM recovery procedure before installing or grounding a recovery jumper. Pi rpiboot is not Rockchip tooling. |
| Reset, pin 92 | CM4 RUN_PG, CM5 PWR_Button, RK RESETn connected to SoC and PMIC | Default NC; module-specific optional controls only after review. |
| Enable, pin 99 | CM4 Global_EN, CM5 PMIC_Enable; RK EN_3V3 to U5 buck enable with R30 pull-up to 5 V | Do not assume equivalent shutdown; use carrier-side power control until reviewed. |
| USB2 pins 101/103/105 | RK ID/DM/DP populated | Shared host/recovery path candidate; verify switch, ID behavior and software. |
| SD | RK four data bits, clock, CMD and SD_PWR_ON populated; R36 pulls SD_PWR_ON up to module 3.3 V | Verify SD voltage, boot mode and power switching. Pi removable SD is Lite only. |
| UART | RK GPIO14/15 nets reach SoC pads; UART function not established | Confirm actual UART mux, console and voltage; do not claim boot logs are available yet. |
| CM5 changes | Fan, power button, CC, PCIe/USB3 and other repurposed contacts | Default NC for conflicts. Never connect CM5 CC pins to a 15 V PD input path by assumption; carrier handles PD separately. |

## Review gate

- Recheck all intended CM4 contacts against a current official datasheet and the reference carrier CAD; check signal direction, voltage, pulls, power-off behavior and connector mating orientation for all intended connections.
- Confirm exact RK module hardware revision, recovery sequence, SD behavior, VCCIO6 voltage, UART mux and power sequencing with Abse.
- Verify all candidate ground and 5 V contacts against both connector drawings and physical orientation, and design regulated input current budget before wiring.
- Resolve HOLD rows, approve NC defaults, and obtain a human design review before creating a wired schematic. A matching signal name is not proof of electrical compatibility.

## Mechanical count checks

200 unique absolute contacts; 100 per connector; all 200 RK net entries present (including explicit nulls); CM5 ground and 5 V entries agree with RK net names. Treatment counts: GND_CANDIDATE 51, PI_ONLY_CANDIDATE 10, NC_DEFAULT 86, HOLD 47, POWER_CANDIDATE 6. This checks table coverage and consistency only, not electrical safety or manufacturing readiness. See [electrical architecture](electrical-architecture.md) for the proposed interface circuits and gates.
