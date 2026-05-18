'use strict';

const { ZigBeeDriver } = require('homey-zigbeedriver');

module.exports = class EmmaWiredProDriver extends ZigBeeDriver {

  async onInit() {
    this.log('Emma Wired Pro driver initialized');

    this._registerAboveCondition('measure_temperature_above', 'measure_temperature');
    this._registerAboveCondition('measure_humidity_above', 'measure_humidity');
    this._registerAboveCondition('target_temperature_above', 'target_temperature');
  }

  _registerAboveCondition(cardId, capabilityId) {
    this.homey.flow
      .getConditionCard(cardId)
      .registerRunListener(async ({ device, value }) => {
        const current = device.getCapabilityValue(capabilityId);
        return typeof current === 'number' && current > value;
      });
  }

};
