const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const passwordHash = await bcrypt.hash('1234', 10);
    await queryInterface.bulkInsert('users', [{
      name: 'admin',
      password: passwordHash,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  down: async (queryInterface, Sequelize) => {
  await queryInterface.bulkDelete('users', { name: 'admin' }, {});
  }
};