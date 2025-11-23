const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { Organisation, User, Log } = require('../models');

module.exports = {
  register: async (req, res) => {
    try {
      const { orgName, adminName, email, password } = req.body;
      if (!orgName || !email || !password) return res.status(400).json({ error: 'Missing fields' });

      const org = await Organisation.create({ name: orgName });
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({ organisationId: org.id, email, passwordHash, name: adminName });

      await Log.create({ organisationId: org.id, userId: user.id, action: 'organisation_created', meta: { orgName } });

      const token = jwt.sign({ userId: user.id, orgId: org.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
      return res.json({ token, user: { id: user.id, email: user.email, name: user.name, organisationId: org.id } });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });

      const match = await bcrypt.compare(password, user.passwordHash);
      if (!match) return res.status(401).json({ error: 'Invalid credentials' });

      await Log.create({ organisationId: user.organisationId, userId: user.id, action: 'login', meta: {} });

      const token = jwt.sign({ userId: user.id, orgId: user.organisationId }, process.env.JWT_SECRET, { expiresIn: '8h' });
      return res.json({ token, user: { id: user.id, email: user.email, name: user.name, organisationId: user.organisationId } });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  }
};