const sequelize = require('../db');
const Organisation = require('./organisation');
const User = require('./user');
const Employee = require('./employee');
const Team = require('./team');
const EmployeeTeam = require('./employeeTeam');
const Log = require('./log');

// define associations
Organisation.hasMany(User, { foreignKey: 'organisationId' });
User.belongsTo(Organisation, { foreignKey: 'organisationId' });

Organisation.hasMany(Employee, { foreignKey: 'organisationId' });
Employee.belongsTo(Organisation, { foreignKey: 'organisationId' });

Organisation.hasMany(Team, { foreignKey: 'organisationId' });
Team.belongsTo(Organisation, { foreignKey: 'organisationId' });

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employeeId' });
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'teamId' });

// Logs
Organisation.hasMany(Log, { foreignKey: 'organisationId' });
User.hasMany(Log, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  Organisation,
  User,
  Employee,
  Team,
  EmployeeTeam,
  Log
};