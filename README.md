# Plugwise Emma — Homey app

Adds **direct Zigbee support** for the [Plugwise Emma Wired Pro](https://www.plugwise.com/en/product/emma-wired-pro/) thermostat to [Homey](https://homey.app).

## What it does

The Plugwise Emma Wired Pro is an OpenTherm room thermostat. The "Wired Pro" variant can also talk Zigbee. This app pairs the thermostat **directly** with Homey over Zigbee — no Plugwise Adam gateway and no cloud connection involved.

## Features

The paired thermostat exposes three capabilities:

- **Room temperature** (`measure_temperature`) — read-only, reported by the device
- **Humidity** (`measure_humidity`) — read-only, reported by the device
- **Target temperature** (`target_temperature`) — read and set, 5–30 °C in 0.5 °C steps

Setpoint (target temperature) changes made on the thermostat itself propagate back to Homey.

### Flow cards

**WHEN** cards

- The temperature changes (°C) 
- The temperature got higher than … °C
- The temperature got lower than … °C
- The humidity changes (%)
- The humidity got higher than … %
- The humidity got lower than … %
- The target temperature changes (°C)

**AND** cards:

- Room temperature is (not) above … °C
- Humidity is (not) above … %
- Target temperature is (not) above … °C

**ACTION** cards:

- Set the temperature to … °C

## Pairing

1. In Homey, add a new device and choose **Plugwise Emma → Emma Wired Pro**.
2. When prompted, press the upper button on the thermostat for 5 seconds to put it into Zigbee pairing mode.

## License

Released under the [MIT License](LICENSE).

## Disclaimer

This app is not affiliated with, endorsed by, or in any way officially connected to Plugwise B.V. All product names, logos, and brands are property of their respective owners.

Yes, I am a developer. But no, I didn't write most of this app. Claude Code did.

## Maintainer
Mark van der Sanden (https://github.com/markvds)
