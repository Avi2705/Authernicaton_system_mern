import User from "../Model/Dbschema.mjs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const getgoals = async (req, res) => {
  res.status(200).json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
};

const createuser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashpass = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashpass,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generatejwt(user._id),
    });
  } catch (err) {
    next(err);
  }
};

const getUser = async (req, res) => {
  res.status(200).json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
};

const generatejwt = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export { getgoals, createuser, getUser };