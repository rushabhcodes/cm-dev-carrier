# CM Dev Carrier Rev A prototype release

This record covers the previous routed KiCad prototype. Its PCB artwork is available in Git history at `b5793ee:layout/carrier.kicad_pcb`. The local export and audit scripts require a copy of the artwork. The hosted tscircuit build generates new copper from source and requires its own validation. See [fabrication settings](fabrication.md) for the 85 × 86 mm outline, four-layer stackup, ENIG finish and impedance requirements.

## What was checked

- KiCad 9 reported zero DRC errors and zero unconnected items. The full report has 161 library warnings. Each refers to the missing external `tscircuit` footprint library. The shapes reside in the board file and were included in the export.
- All 200 numbered CM4 pad positions and dimensions and the four module mounting-hole centers matched the Raspberry Pi CM4 IO Board v5 reference layout after alignment. This checks layout geometry. Physical connector seating and clearance still need prototype verification. [Raspberry Pi CM4 IO Board](https://www.raspberrypi.com/products/compute-module-4-io-board/)
- The routed via minimum is a 0.30 mm drill and 0.50 mm pad. The artwork contains four copper layers, separate plated and non-plated drill files, masks, silkscreens, and paste. Confirm the production files and impedance coupons with the factory before release.

## Assembly and bring-up gates

| Gate | Status and resolution |
| --- | --- |
| U11 hub supply | JLCPCB's 100-board draft covered 144 of 145 placements for US$2,363.08 before freight and tax. It omitted U11, with 83 of the exact C626659 listed against 100 needed. The exact Microchip USB2512BI-AEZG-TR was indexed by `tsci search` with 12,311 at DigiKey and 2,983 at Mouser. For a small prototype batch, request the original JLCPCB part and verify available stock. The carrier BOM now prefers the Microchip USB2512BI-AEZG tray part with the reel part as a sourcing fallback. Confirm 100-unit availability, the factory’s terms for sourcing or accepting tray stock, and the refreshed assembly quote before ordering. [DigiKey exact part](https://www.digikey.com/en/products/detail/microchip-technology/USB2512BI-AEZG-TR/3873160) |
| Assembly placement | Reconcile the quote substitutions to the routed footprints and verify pin 1, rotation, side, and through-hole placement in the factory drawing. The draft exporter reported rotations it could not verify. The default power build fits R54 and leaves R55 and J3 open. Also keep R9, R10, J13, and the bare test pads out of the placement list. The checked export excluded those DNP references from both the BOM and placement CSV. |
| Power and module qualification | Verify the approved mating connector, current sharing, droop, and temperature on the prototype. Treat the 3 A figure as a power budget allocation. Program and verify the STUSB4500 profile and bring up the 5 V path on a controlled load before fitting a CM4. |
| Functional pilot | Check CM4 and CM4 Lite boot, recovery, USB host, Ethernet, and SD operation, plus connector fit and thermal behavior on the first prototypes before releasing a 100-board run. |

The bare-board archive carries fabrication data and settings. The assembly quote remains a draft until the BOM, component positions, and hub supply are confirmed.
