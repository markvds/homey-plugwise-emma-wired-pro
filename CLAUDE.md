# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Homey app (SDK v3, nodejs runtime, local platform only) providing a Zigbee driver for the **Plugwise Emma Wired Pro** . App ID: `net.vandersanden.homey.plugwise.emma`.

Plugwise Emma Wired Pro is a thermostat that communicates with a heating device via OpenTherm. The Wired Pro version can communicate with a Zigbee gateway. One of the available Zigbee gateways is Plugwise Adam. This device is connected to the internet and can already be controlled with another Homey app. That is NOT what we want to do with this app. With this app, we want to set up direct communication between Homey and the Emma thermostat using the Zigbee protocol.

## Zigbee interview
I placed a Zigbee interview output in `docs/zigbee-interview.json`.

Extra information can be found at the Zigbee2MQTT website:
https://www.zigbee2mqtt.io/devices/170-01.html

## App features

- Action: Set the target temperature of the thermostat
- Event: 'When a new target temperature is set' with tag 'target_temperature'
- Event: 'When the room temperature is changed' with tag 'room_temperature'
- Event: 'When the humidity is changed' with tag 'humidity'

## Source-of-truth files vs. generated files

The Homey CLI uses `homey-compose` to assemble the final app manifest. **Always edit the compose sources, never the generated files**:

- Edit `.homeycompose/app.json` → generates root `app.json` (first line of the generated file says "This file is generated").
- Edit `drivers/<id>/driver.compose.json` → merged into root `app.json` under `drivers`.
- Same pattern for `.homeycompose/flow/{actions,conditions,triggers}/`, `.homeycompose/capabilities/`, `.homeycompose/signals/`, `.homeycompose/locales/`.

Generation happens implicitly when running `homey app validate`, `homey app run`, etc.

## Commands

The Homey CLI is installed locally, so prefix everything with `npx`:

| Task                                                   | Command                                  |
|--------------------------------------------------------|------------------------------------------|
| Lint                                                   | `npm run lint`                           |
| Validate at "verified" level (matches CI)              | `npx homey app validate --level verified` |
| Run app on a paired Homey (live-reload, logs streamed) | `npx homey app run`                      |
| Install app onto a paired Homey                        | `npx homey app install`                  |
| Scaffold a new driver                                  | `npx homey app driver create`            |
| Publish to the Athom App Store                         | `npx homey app publish`                  |

There is no test framework configured. If you add one, update this file.

### Environment gotcha

The `homey` CLI depends on `sharp`, which needs a platform-specific binary. On Linux x64 this was installed via `npm install --include=optional sharp`. If the CLI ever errors with "Could not load the sharp module", re-run that command.

## CI

Three GitHub Actions live in `.github/workflows/`:

- `homey-app-validate.yml` — runs `athombv/github-action-homey-app-validate@master` at `level: verified` on every push/PR. This is the gate that must stay green.
- `homey-app-version.yml` — version bumps.
- `homey-app-publish.yml` — publishes to the App Store.

When making changes, run `npx homey app validate --level verified` locally to catch issues before pushing.

## Linting

ESLint extends `athom/homey-app` (`.eslintrc.json`). The `lint` script in `package.json` honors `.gitignore`, so `node_modules/`, `.homeybuild/`, and `env.json` are skipped automatically.