const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Team = sequelize.define('team', {
    id:{type:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    organisationId:{type:DataTypes.INTEGER},
    name:{type:DataTypes.STRING, allowNull:false},
    description:{type:DataTypes.TEXT},
    createdAt:{type:DataTypes.DATE, defaultValue:DataTypes.NOW}
}, {timestamps:false});

module.exports=Team