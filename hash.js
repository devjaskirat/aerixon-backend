const bcrypt = require("bcryptjs");

const password = "dispatch123"; // 👈 THIS will be your login password
const hash = bcrypt.hashSync(password, 10);

console.log("Plain password:", password);
console.log("Hashed password:", hash);
