import validator from "validator";

export function validateSignup(req, res, next) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ msg: "Please enter a valid email" });
  }

  if (password.length < 8) {
    return res.status(400).json({ msg: "Password must be at least 8 characters" });
  }

  next();
}
