const { Employee, Log, Team } = require('../models');

module.exports = {
  list: async (req, res) => {
    const orgId = req.user.organisationId;
    const employees = await Employee.findAll({ where: { organisationId: orgId } });
    res.json(employees);
  },
  get: async (req, res) => {
    const orgId = req.user.organisationId;
    const employee = await Employee.findOne({ where: { id: req.params.id, organisationId: orgId }, include: Team });
    if (!employee) return res.status(404).json({ error: 'Not found' });
    res.json(employee);
  },
  create: async (req, res) => {
    const orgId = req.user.organisationId;
    const data = { ...req.body, organisationId: orgId };
    const emp = await Employee.create(data);
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'employee_created', meta: { employeeId: emp.id } });
    res.json(emp);
  },
  update: async (req, res) => {
    const orgId = req.user.organisationId;
    const emp = await Employee.findOne({ where: { id: req.params.id, organisationId: orgId } });
    if (!emp) return res.status(404).json({ error: 'Not found' });
    await emp.update(req.body);
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'employee_updated', meta: { employeeId: emp.id } });
    res.json(emp);
  },
  remove: async (req, res) => {
    const orgId = req.user.organisationId;
    const emp = await Employee.findOne({ where: { id: req.params.id, organisationId: orgId } });
    if (!emp) return res.status(404).json({ error: 'Not found' });
    await emp.destroy();
    await Log.create({ organisationId: orgId, userId: req.user.id, action: 'employee_deleted', meta: { employeeId: req.params.id } });
    res.json({ ok: true });
  }
};