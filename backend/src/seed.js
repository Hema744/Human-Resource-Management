const bcrypt = require('bcrypt');
require('dotenv').config();
const { sequelize, Organisation, User } = require('./models');

async function seed() {
  try {
    await sequelize.sync({ alter: true });
    const org = await Organisation.create({ name: 'Test Organisation' });
    const passwordHash = await bcrypt.hash('admin123', 10);
    const user = await User.create({ organisationId: org.id, email: 'admin@example.com', passwordHash, name: 'Admin' });
    console.log('Seed done. Admin:', { email: 'admin@example.com', password: 'admin123' });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();