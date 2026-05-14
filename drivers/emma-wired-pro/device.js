'use strict';

const { ZigBeeDevice } = require('homey-zigbeedriver');
const { CLUSTER } = require('zigbee-clusters');

module.exports = class EmmaWiredProDevice extends ZigBeeDevice {

  async onNodeInit({ zclNode }) {
    this.enableDebug();
    this.printNode();

    // Values from the device are signed 16-bit ints in 0.01 units
    // (temperature in °C × 100, humidity in % × 100).
    const scaleDown = (raw) => raw / 100;
    const scaleUp = (val) => Math.round(val * 100);

    this.registerCapability('measure_temperature', CLUSTER.TEMPERATURE_MEASUREMENT, {
      reportParser: scaleDown,
      getParser: scaleDown,
    });

    this.registerCapability('measure_humidity', CLUSTER.RELATIVE_HUMIDITY_MEASUREMENT, {
      reportParser: scaleDown,
      getParser: scaleDown,
    });

    this.registerCapability('target_temperature', CLUSTER.THERMOSTAT, {
      get: 'occupiedHeatingSetpoint',
      report: 'occupiedHeatingSetpoint',
      reportParser: scaleDown,
      getParser: scaleDown,
    });

    // occupiedHeatingSetpoint is a ZCL attribute, not a command, so it must be
    // written via writeAttributes rather than registerCapability's `set:` hook.
    this.registerCapabilityListener('target_temperature', async (value) => {
      await zclNode.endpoints[1].clusters.thermostat.writeAttributes({
        occupiedHeatingSetpoint: scaleUp(value),
      });
    });

    // The setpoint attribute is NOT pre-configured for reporting on the
    // device, so we configure it ourselves. Without this, target_temperature
    // changes made on the thermostat itself won't propagate to Homey.
    try {
      await zclNode.endpoints[1].clusters.thermostat.configureReporting({
        occupiedHeatingSetpoint: {
          minInterval: 1,
          maxInterval: 300,
          minChange: 10,
        },
      });
    } catch (err) {
      this.error('Failed to configure setpoint reporting', err);
    }
  }

};
