const { sequelize } = require('../config/database');
const UserModel = require('./User');
const RoleModel = require('./Role');
const UserRoleModel = require('./UserRole');
const RefreshTokenModel = require('./RefreshToken');

const User = UserModel(sequelize);
const Role = RoleModel(sequelize);
const UserRole = UserRoleModel(sequelize);
const RefreshToken = RefreshTokenModel(sequelize);

// Associations
User.belongsToMany(Role, { through: UserRole, foreignKey: 'user_id', as: 'roles' });
Role.belongsToMany(User, { through: UserRole, foreignKey: 'role_id', as: 'users' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });

// Inject models into repositories
const userRepository = require('../repositories/user.repository');
userRepository.setModel(User);

module.exports = { User, Role, UserRole, RefreshToken, sequelize };
