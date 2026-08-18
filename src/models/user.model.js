const bcrypt = require("bcryptjs");

function createUser({ name, email, password, role }) {
  const hashedPassword = bcrypt.hashSync(password, 10);

  return {
    name,
    email,
    password: hashedPassword,
    role, // ADMIN | DISPATCHER | VIEWER
    createdAt: new Date()
  };
}

module.exports = { createUser };
