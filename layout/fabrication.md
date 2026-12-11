# CM Dev Carrier Rev A prototype fabrication

This package contains the CAM data for the first physical prototype. Apply the stackup and impedance targets below in the fabrication order. Fit only a Raspberry Pi CM4 or CM4 Lite on Rev A.

| Parameter | Fabrication setting |
| --- | --- |
| Outline at the routed edge centerline | 85 × 86 mm |
| Layers | Four copper layers |
| Nominal board thickness | 1.60 mm |
| Stackup | JLC04161H-2116 |
| Outer copper | 35 µm each side |
| Inner copper | 15.2 µm per layer |
| Outer dielectric | 116.4 µm of 2116 prepreg, nominal relative permittivity 4.16 |
| Core | 1.265 mm FR-4, nominal relative permittivity 4.6 |
| Surface finish | ENIG for the 0.4 mm-pitch CM4 contacts |
| Differential impedance targets | 90 Ω USB and 100 Ω Ethernet |
| Smallest routed via | 0.30 mm drill, 0.50 mm pad |

The archive contains four copper layers, front and back mask and silkscreen, the outline, separate plated and non-plated drill files at a common origin, and both stencil layers. The board uses a 0.09 mm minimum routed track width and 0.13 mm minimum copper clearance.

The nominal 2D model estimates 92 Ω for the USB straight-run geometry and 99 Ω for the Ethernet straight-run geometry on a 2.5 µm grid. All four Ethernet pairs are within 0.10 mm in the PCB model that includes plated connector travel. The PCB has zero DRC errors and zero unconnected items, and all tscircuit schematic connections match the layout.

The impedance estimates cover uniform cross sections. Use the fabricator’s impedance coupons and validate USB, Ethernet, and the power path on the first boards before production. The local connector breakouts and layer transitions are part of that validation. [JLCPCB stackups and material parameters](https://jlcpcb.com/impedance) · [CM4 layout guidance](https://datasheets.raspberrypi.com/cm4/cm4-datasheet.pdf)

Request both differential impedance targets on the applicable outer-layer routes and enable production-file review. Confirm the fabricator can implement both targets with the specified stackup and the 0.09 mm breakout traces before authorizing production. The prior PCB and PCBA quotes did not verify impedance testing.
