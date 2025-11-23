const {DataTypes} = require('sequelize');
const sequelize = require('../db');

const Organisation = sequelize.define('organisation', {
    id: {type:DataTypes, INTEGER, primaryKey:true, autoIncrement:true},
    name:{type:DataTypes, STRING, allowNull:false},
    createdAt: {type:DataTypes.DATE,defaultValue: DataTypes.NOW}
}, {timestamps:false});

module.exports = Organisation;