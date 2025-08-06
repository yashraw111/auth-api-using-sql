const { plainToHash, hashToPlain } = require("../utils/password");
const db = require("../config/db");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  console.log(req.body);
  const { name, email, password } = req.body;
  const checkEmailQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkEmailQuery, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }
    try {
      const hashPass = await plainToHash(password);
      const insertQuery =
        "INSERT INTO users (name,email,password) VALUES (?,?,?)";
      db.query(insertQuery, [name, email, hashPass], (err, insertResult) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        return res.status(201).json({
          message: "User registered successfully",
          id: insertResult.insertId,
        });
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "Password hashing failed" });
    }
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const checkEmailQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkEmailQuery, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(400).json({ message: "Email not registered" });
    }

    const user = result[0];
    const storedHashedPassword = user.password;
    try {
      const isMatch = await hashToPlain(password, storedHashedPassword);
      if (isMatch) {
         const payload = {
             id: user.id,
            name: user.name,
            email: user.email,
          }
          const token = jwt.sign(payload,process.env.SECRET_TOKEN)
           res.header({ token }).status(200).json({
          success: true,
          message: "Login Successfully",
          payload:payload,
          token
        });
      } else {
        return res.status(401).json({ message: "Invalid credentials" });
      }
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });
};


module.exports = { register, login };
