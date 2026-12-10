# Standalone 5 V buck design input

**Status:** calculation and schematic capture plan only. No module attached, no physical power-up, no simulation or tsCircuit build has been performed. This is a starting point for an independent 15 V bench-input test circuit, not a release-ready PCB.

## Reference and scope

Use [TI TPS56637 datasheet](https://www.ti.com/lit/ds/symlink/tps56637.pdf), rev A, Figure 17 and sections 8.2.2 and 10. TI documents a 5 V / 6 A reference design. Our board target is 5 V / 5 A total; the regulator can be characterized using a standalone load, **not through the module connectors**. PD qualification, input eFuse, module protection and GPIO are separate blocks.

| Element | Proposed capture value | Design note |
| --- | --- | --- |
| U_BUCK | TPS56637RPAR (RPA 10-pin, 3 × 3 mm) | Confirm official package land pattern, no generic QFN substitute |
| L | Vishay IHLP3232DZER3R3M11, 3.3 µH ±20% | Reference part; validate hot saturation/current limits and DCR |
| CIN | 2 × 10 µF, 50 V X7R + 100 nF | GRM32ER71H106KA12L candidate; verify actual input cap under bias, surge and ripple |
| COUT | 2 × 22 µF, 25 V X7R + 2 DNP footprints | TI reference Murata GRM32ER71E226KE15L; keep effective capacitance within 20–100 µF including load-side conditions |
| RFB upper / lower | 73.2 kΩ / 10.0 kΩ, 0.1% preferred | Nominal 4.992 V ignoring tolerance and ripple |
| Feed-forward | 20 kΩ in series with 100 pF across the upper feedback resistor | Reference network; confirm stability/transient response |
| Loop injection | 49.9 Ω optional series resistor per reference | Include impact on nominal divider; evaluate layout and testability |
| CBOOT | 100 nF, >=10 V, X7R | Between BOOT and SW, optional 0 Ω series link per reference |
| MODE | Ground (Eco-mode reference circuit) | Confirm performance under low loads; FCCM option only after review |
| PG | 100 kΩ pull-up to a valid independent logic rail | Open drain; never pull up to VIN; verify rail sequencing |
| EN | Default off; controlled by independent qualified-input logic | Do not reuse the reference VIN divider without evaluating our PD gating and UV/OV thresholds |
| NC | Pin 5 unconnected | Verify manufacturer instructions |
| GND | PGND and AGND per datasheet layout | Keep feedback quiet and minimize hot loops |

Pin numbers from datasheet Figure 17: EN 1, FB 2, AGND 3, PG 4, NC 5, SW 6, BOOT 7, VIN 8, PGND 9, MODE 10. Verify orientation against the official package drawing and imported symbol/footprint before capture. Do not assume an exposed thermal pad geometry from the generic package name.

## First-pass calculations

Assume 500 kHz nominal switching frequency, 5 V output, 5 A load, 15 V input ±5% as a sensitivity range (not a PD spec guarantee). Include -20% inductance for screening. Using the ideal CCM ripple estimate, Ipp = Vout × (1 - Vout/Vin)/(L × f), Ipeak = Iout + Ipp/2, Irms = sqrt(Iout² + Ipp²/12).

| VIN (V) | L (µH) | Ripple p-p (A) | Peak (A) | RMS (A) |
| ---: | ---: | ---: | ---: | ---: |
| 14.25 | 3.30 | 1.967 | 5.984 | 5.032 |
| 14.25 | 2.64 | 2.459 | 6.229 | 5.050 |
| 15.00 | 3.30 | 2.020 | 6.010 | 5.034 |
| 15.00 | 2.64 | 2.525 | 6.263 | 5.053 |
| 15.75 | 3.30 | 2.068 | 6.034 | 5.036 |
| 15.75 | 2.64 | 2.585 | 6.293 | 5.055 |

Worst screened peak: 6.293 A. This is not a fault/saturation qualification; include minimum switching frequency, actual inductance under current/temperature, overload and regulator current limit. At 14 mΩ listed inductor DCR and ~5 A RMS, room-temperature winding loss is about 0.35 W, rising with temperature. At 85% assumed converter efficiency the 25 W output implies about 4.4 W conversion loss (including magnetics/IC; do not count the same loss twice). PCB thermal performance is still unknown.

Feedback nominal: 0.6 × (1 + 73.2/10) = 4.992 V; with 0.1% divider resistors and ±1% reference, the arithmetic static range is approximately 4.933–5.051 V before load/line/ripple/offset and series resistor effects. Verify at the module contacts under load after the complete power path is designed.

TI's reference output bank has 31.08 µF effective capacitance at 5 V in its example. Do not assume this applies across temperature, tolerance, other capacitor models or extra module decoupling. Obtain vendor bias curves and test stability across the selected effective C range. A large directly attached load capacitance may require controlled inrush on the module branch.

## Implementation and bench gates

- Import/review the exact IC and passive footprints, pin mapping and manufacturer recommended layout. Obtain JLC assembly stock for the core regulator and inductor or agree a separately sourced prototype.
- Capture only the independent power block using tsCircuit. Include a controlled bench supply connection and dummy electronic load connector; do not wire unreviewed module pins.
- Validate circuit connectivity, feedback network, startup gating, PCB stackup and thermal layout; check load-step response and loop behavior with the actual component models if available.
- After physical prototype review, characterize no-load and staged 0–5 A load, 14.25–15.75 V input, transient/ripple, startup/shutdown, thermal soak, protection, and discharge using a current-limited supply. No real CM attached until separate connector-current and module-profile gates pass.

See [BOM sourcing](bom-sourcing.md) and [electrical architecture](electrical-architecture.md).
