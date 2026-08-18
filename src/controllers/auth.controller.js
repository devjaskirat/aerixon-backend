const { loginUser } = require("../services/auth.service");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const token = await loginUser(email, password);

    res.json({
      status: 1,
      token
    });
  } catch (err) {
    res.status(401).json({
      status: 0,
      error: err.message
    });
  }
}

module.exports = { login };
