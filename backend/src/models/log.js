const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Log = sequelize.define('log', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  organisationId: { type: DataTypes.INTEGER },
  userId: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING },
  meta: { type: DataTypes.JSON },
  timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { timestamps: false });

module.exports = Log;