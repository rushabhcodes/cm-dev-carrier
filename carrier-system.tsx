import { systemblock } from "tscircuit"

export function CarrierSystem() {
  return (
    <>
      <systemblock.page name="carrier-interfaces" displayName="CM4 carrier interfaces" direction="right">
        <systemblock.component name="recovery" displayName="USB-C recovery · J5" description="Firmware recovery from an external host" />
        <systemblock.component name="debug" displayName="USB-C serial · J6" description="Receive-only boot logs with optional console transmit" />
        <systemblock.component name="usb-switch" displayName="USB 2.0 role switch" description="Recovery and host modes are interlocked" />
        <systemblock.component name="cm4" displayName="Raspberry Pi CM4 / CM4 Lite" />
        <systemblock.component name="host" displayName="USB-A host · J10" description="Single current-limited USB 2.0 port" />
        <systemblock.component name="ethernet" displayName="Gigabit Ethernet · J8" description="Integrated magnetics and status LEDs" />
        <systemblock.component name="storage" displayName="microSD · J7" description="Boot storage for CM4 Lite" />
        <systemblock.component name="gpio" displayName="40-pin GPIO · J14" description="Optional header, 3.3 V logic and HAT ID bus" />
        <systemblock.connection from="recovery" to="usb-switch" direction="both" label="USB 2.0 device" />
        <systemblock.connection from="cm4" to="usb-switch" direction="both" label="USB OTG" />
        <systemblock.connection from="usb-switch" to="host" direction="both" label="USB 2.0 host" />
        <systemblock.connection from="debug" to="cm4" direction="both" label="UART" />
        <systemblock.connection from="cm4" to="ethernet" direction="both" label="Four PHY pairs" />
        <systemblock.connection from="cm4" to="storage" direction="both" label="SDIO" />
        <systemblock.connection from="cm4" to="gpio" direction="both" label="GPIO and ID bus" />
      </systemblock.page>

      <systemblock.page name="carrier-power" displayName="CM4 carrier power" direction="right">
        <systemblock.component name="pd" displayName="USB-C PD · J12" description="STUSB4500 requests 15 V" />
        <systemblock.component name="efuse" displayName="Input eFuse · U23" description="Voltage-window protection and inrush control" />
        <systemblock.component name="buck" displayName="5 V buck · U24" />
        <systemblock.component name="bench" displayName="Optional 5 V bench input · J3" description="J3 is unpopulated on the USB-C power build" />
        <systemblock.component name="selector" displayName="5 V source links · R54 / R55" description="Fit one link. R54 is the USB-C power default." />
        <systemblock.component name="shunt" displayName="10 mΩ shunt · R56" description="TP5 and TP6 measure CM4 branch current" />
        <systemblock.component name="cm4" displayName="CM4 module supply" />
        <systemblock.component name="usb" displayName="USB-A port power" description="Current-limited supply enabled in host mode" />
        <systemblock.connection from="pd" to="efuse" kind="power" label="15 V VBUS" />
        <systemblock.connection from="efuse" to="buck" kind="power" label="Protected 15 V" />
        <systemblock.connection from="buck" to="selector" kind="power" label="5 V via R54" />
        <systemblock.connection from="bench" to="selector" kind="power" label="5 V via R55" />
        <systemblock.connection from="selector" to="shunt" kind="power" label="SYS_5V" />
        <systemblock.connection from="shunt" to="cm4" kind="power" label="CM4_5V" />
        <systemblock.connection from="selector" to="usb" kind="power" label="SYS_5V" />
      </systemblock.page>
    </>
  )
}
