const{DataTypes} = require('sequelize');
const sequelize = require('../db');
const Employee = sequelize.define('employee', {
    id:{types:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    organisationId:{type:DataTypes.INTEGER},
    firstName:{type:DataTypes.STRING},
    lastName:{type:DataTypes.STRING},
    email:{type:DataTypes.STRING},
    phone:{type:DataTypes.STRING},
    createdAt:{type:DataTypes.DATE, defaultValue:DataTypes.NOW}
}, {timestamps:false});

module.exports = Employee;