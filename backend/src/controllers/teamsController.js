const { Team, Employee, EmployeeTeam, Log } = require('../models');

module.exports = {
  list: async (req, res) => {
    const orgId = req.user.organisationId;
    const teams = await Team.findAll({ where: { organisationId: orgId } });
    res.json(teams);
  },
  create: async (req, res) => {
    const orgId = req.user.organisationId;
    const team = await Team.create({ ...req.body, organisationId: orgId });
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'team_created', meta: { teamId: team.id } });
    res.json(team);
  },
  update: async (req, res) => {
    const orgId = req.user.organisationId;
    const team = await Team.findOne({ where: { id: req.params.id, organisationId: orgId } });
    if (!team) return res.status(404).json({ error: 'Not found' });
    await team.update(req.body);
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'team_updated', meta: { teamId: team.id } });
    res.json(team);
  },
  remove: async (req, res) => {
    const orgId = req.user.organisationId;
    const team = await Team.findOne({ where: { id: req.params.id, organisationId: orgId } });
    if (!team) return res.status(404).json({ error: 'Not found' });
    await team.destroy();
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'team_deleted', meta: { teamId: req.params.id } });
    res.json({ ok: true });
  },
  assign: async (req, res) => {
    const orgId = req.user.organisationId;
    const teamId = req.params.teamId;
    const { employeeId } = req.body;
    const team = await Team.findOne({ where: { id: teamId, organisationId: orgId } });
    if (!team) return res.status(404).json({ error: 'Team not found' });
    const employee = await Employee.findOne({ where: { id: employeeId, organisationId: orgId } });
    if (!employee) return res.status(404).json({ error: 'Employee not found' });
    await EmployeeTeam.create({ employeeId, teamId });
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'assigned_employee_to_team', meta: { employeeId, teamId } });
    res.json({ ok: true });
  },
  unassign: async (req, res) => {
    const orgId = req.user.organisationId;
    const teamId = req.params.teamId;
    const { employeeId } = req.body;
    const del = await EmployeeTeam.destroy({ where: { employeeId, teamId } });
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'unassigned_employee_from_team', meta: { employeeId, teamId } });
    res.json({ ok: true, deleted: del });
  }
};