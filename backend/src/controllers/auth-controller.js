
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";


export async function register(req, res) {
  const { name, email, password } = req.body ?? {};

  
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      error: { message: "Name, email and password are required" },
    });
  }

  
  if (password.length < 6) {
    return res.status(400).json({
      error: { message: "Password must be at least 6 characters" },
    });
  }

 
  const normalizedEmail = email.trim().toLowerCase();

  
  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    return res.status(409).json({
      error: { message: "Email already registered" },
    });
  }

  
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    });

    
    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    
    if (err.code === 11000) {
      return res.status(409).json({
        error: { message: "Email already registered" },
      });
    }

    throw err;
  }
}


export async function login(req, res) {
  const { email, password } = req.body ?? {};

  
  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      error: { message: "Email and password are required" },
    });
  }

  
  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({
      error: { message: "Invalid email or password" },
    });
  }

  
  const token = jwt.sign(
    { sub: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  
  return res.status(200).json({
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  });
}


export async function getMe(req, res) {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({
      error: { message: "User not found" },
    });
  }

  return res.status(200).json({
    _id: user._id,
    name: user.name,
    email: user.email,
  });
}
