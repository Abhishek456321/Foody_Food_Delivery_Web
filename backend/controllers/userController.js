import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const createToken = (id, email) => {
  return jwt.sign({ id, email }, process.env.JWT_SECRET_KEY);
};

//create account

export const registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.json({ success: false, message: "user already exists." });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "please enter valid email." });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "password length must be greater or equal to 8.",
      });
    }

    //hash
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    //hash

    //db register

    const newUser = new userModel({
      username: username,
      email: email,
      password: hashPassword,
      role: role,
    });
    const user = await newUser.save();
    const token = createToken(user._id, email);

    res.json({ success: true, token, message: "user create successfully." });
    ///
  } catch (error) {
    return res.json({ success: false, message: "Server error" });
  }
};

///login

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      res.json({ success: false, message: "user doesnot exist." });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      res.json({ success: false, message: "Invalid credentials." });
    }
    const token = createToken(user._id, email);
    res
      .status(200)
      .json({ success: true, token, message: "login successfully." });
  } catch (error) {}
};
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "user doesnot exist." });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({ success: false, message: "Invalid credentials." });
    }
    if (user.role === "admin") {
      const token = createToken(user._id, email);
      return res
        .status(200)
        .json({ success: true, token, message: "Admin login successfully." });
    } else {
      return res.json({ success: false, message: "Unauthorized user." });
    }
  } catch (error) {
    return res.json({ success: false, message: "server/db error." });
  }
};
