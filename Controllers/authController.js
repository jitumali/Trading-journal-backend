import {
  comparePassword,
  generateToken,
  hashedPassword,
} from "../helpers/authHelper.js";
import User from "../Models/UserModel.js";

export const register = async (req, res) => {
  console.log("helow");
  const { name, email, password } = req.body;
  const emailNormalized = email.trim().toLowerCase();
  const userExists = await User.findOne({ email: emailNormalized });
  console.log({ userExists });
  if (userExists)
    return res.status(400).json({ message: "User already exists" });

  const hashed = await hashedPassword(password);
  const user = await User.create({
    name,
    email,
    password: hashed,
  });
  if (user)
    res.status(201).json({
      token: generateToken(user._id),
    });
  else res.status(400).json({ message: "Invalid data" });
};

export const loginController = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await comparePassword(password, user?.password))) {
    res.json({
      token: generateToken(user._id),
    });
  } else res.status(401).json({ message: "Invalid credentials" });
};
