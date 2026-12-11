import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["PRT_DIS_M1","USBDM_DN1"],
  pin2: ["PRT_DIS_P1","USBDP_DN1"],
  pin3: ["PRT_DIS_M2","USBDM_DN2"],
  pin4: ["PRT_DIS_P2","USBDP_DN2"],
  pin5: ["VDDA331"],
  pin6: ["NC1"],
  pin7: ["NC2"],
  pin8: ["NC3"],
  pin9: ["NC4"],
  pin10: ["VDDA332"],
  pin11: ["TEST"],
  pin12: ["PRTPWR1","BC_EN1"],
  pin13: ["OCS_N1"],
  pin14: ["CRFILT"],
  pin15: ["VDD331"],
  pin16: ["PRTPWR2","BC_EN2"],
  pin17: ["OCS_N2"],
  pin18: ["NC5"],
  pin19: ["NC6"],
  pin20: ["NC7"],
  pin21: ["NC8"],
  pin22: ["SDA","SMBDATA","NON_REM1"],
  pin23: ["VDD332"],
  pin24: ["SCL","SMBCLK","CFG_SEL0"],
  pin25: ["CFG_SEL1","HS_IND"],
  pin26: ["RESET_N"],
  pin27: ["VBUS_DET"],
  pin28: ["SUSP_IND","LOCAL_PWR","NON_REM0"],
  pin29: ["VDDA333"],
  pin30: ["USBDM_UP"],
  pin31: ["USBDP_UP"],
  pin32: ["XTALOUT"],
  pin33: ["XTALIN","CLKIN"],
  pin34: ["PLLFILT"],
  pin35: ["RBIAS"],
  pin36: ["VDDA334"],
  pin37: ["EP"]
} as const

const pinAttributes = {
  pin37: {requiresGround: true},
  pin5: {requiresPower: true},
  pin6: {doNotConnect: true},
  pin7: {doNotConnect: true},
  pin8: {doNotConnect: true},
  pin9: {doNotConnect: true},
  pin10: {requiresPower: true},
  pin18: {doNotConnect: true},
  pin19: {doNotConnect: true},
  pin20: {doNotConnect: true},
  pin21: {doNotConnect: true},
  pin29: {requiresPower: true},
  pin36: {requiresPower: true}
} as const

export const USB2512BI_AEZG = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
        mouser: ["886-USB2512BI-AEZG", "886-USB2512BIAEZG-TR"],
        digikey: ["USB2512BI-AEZG-CT-ND"],
        jlcpcb: ["C626659"],
      }}
      manufacturerPartNumber="USB2512BI-AEZG"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-2.877566mm" pcbY="1.999996mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="-2.877566mm" pcbY="1.49987mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-2.877566mm" pcbY="0.999998mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="-2.877566mm" pcbY="0.499872mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="-2.877566mm" pcbY="0mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="-2.877566mm" pcbY="-0.500126mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="-2.877566mm" pcbY="-0.999998mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-2.877566mm" pcbY="-1.500124mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-2.877566mm" pcbY="-1.999996mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-1.999996mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="-1.49987mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin12"]} pcbX="-0.999998mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin13"]} pcbX="-0.499872mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin14"]} pcbX="0mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin15"]} pcbX="0.500126mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin16"]} pcbX="0.999998mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin17"]} pcbX="1.500124mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin18"]} pcbX="1.999996mm" pcbY="-2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin19"]} pcbX="2.877566mm" pcbY="-1.999996mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin20"]} pcbX="2.877566mm" pcbY="-1.500124mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin21"]} pcbX="2.877566mm" pcbY="-0.999998mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin22"]} pcbX="2.877566mm" pcbY="-0.500126mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin23"]} pcbX="2.877566mm" pcbY="0mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin24"]} pcbX="2.877566mm" pcbY="0.499872mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin25"]} pcbX="2.877566mm" pcbY="0.999998mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin26"]} pcbX="2.877566mm" pcbY="1.49987mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin27"]} pcbX="2.877566mm" pcbY="1.999996mm" width="0.905002mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin28"]} pcbX="1.999996mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin29"]} pcbX="1.500124mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin30"]} pcbX="0.999998mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin31"]} pcbX="0.500126mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin32"]} pcbX="0mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin33"]} pcbX="-0.499872mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin34"]} pcbX="-0.999998mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin35"]} pcbX="-1.49987mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin36"]} pcbX="-1.999996mm" pcbY="2.877566mm" width="0.2800096mm" height="0.905002mm" shape="rect" />
<smtpad portHints={["pin37"]} pcbX="0mm" pcbY="0mm" width="3.6999926mm" height="3.6999926mm" shape="rect" />
<silkscreenpath route={[{"x":2.3305007999999816,"y":3.0761939999999868},{"x":3.076193999999873,"y":3.0761939999999868},{"x":3.076193999999873,"y":2.3305008000000953}]} />
<silkscreenpath route={[{"x":2.3305007999999816,"y":-3.0761939999999868},{"x":3.076193999999873,"y":-3.0761939999999868},{"x":3.076193999999873,"y":-2.3305007999999816}]} />
<silkscreenpath route={[{"x":-2.3305007999999816,"y":3.0761939999999868},{"x":-3.0761939999999868,"y":3.0761939999999868},{"x":-3.0761939999999868,"y":2.3305008000000953}]} />
<silkscreenpath route={[{"x":-2.3305007999999816,"y":-3.0761939999999868},{"x":-3.0761939999999868,"y":-3.0761939999999868},{"x":-3.0761939999999868,"y":-2.3305007999999816}]} />
<silkscreencircle pcbX="-3.629914mm" pcbY="1.999996mm" radius="0.07493mm" />
<silkscreentext text="{NAME}" pcbX="-0.1905mm" pcbY="4.3274mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-3.580067000000099,"y":3.5800669999999855},{"x":3.5800669999999855,"y":3.5800669999999855},{"x":3.5800669999999855,"y":-3.5800669999999855},{"x":-3.580067000000099,"y":-3.5800669999999855},{"x":-3.580067000000099,"y":3.5800669999999855}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C626659.obj?uuid=e1b51879873447448967a0a0869139e2",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C626659.step?uuid=e1b51879873447448967a0a0869139e2",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.000012700000070253736, y: 0, z: -0.02 },
      }}
      {...props}
    />
  )
}
