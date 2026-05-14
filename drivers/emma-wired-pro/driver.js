'use strict';

const { ZigBeeDriver } = require('homey-zigbeedriver');

module.exports = class EmmaWiredProDriver extends ZigBeeDriver {

  async onInit() {
    this.log('Emma Wired Pro driver initialized');
  }

};
