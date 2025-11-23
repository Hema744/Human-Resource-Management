const {DataTypes} = require('sequelize');
const sequelize= require('../db');
const User = sequelize.define('user', {
    id:{type:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    organisationId:{ type:DataTypes.INTEGER},
    email: {types:DataTypes.STRING, allowNull:false, unique:true},
    passwordHash:{types:DataTypes.STRING, allowNull:false},
    name:{type:DataTypes.STRING},
    createdAt: {type:DataTypes.NOW }
}, {timesTamps:false});

module.exports=User;