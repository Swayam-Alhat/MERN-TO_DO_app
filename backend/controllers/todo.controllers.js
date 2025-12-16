import Todo from "../model/Todo.js";
import User from "../model/User.js";
import jwt from "jsonwebtoken";

export const showTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ createdBy: req.user._id });
    return res.status(200).json({ success: true, todos: todos });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const handleSignup = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = await User.create({
      name: name,
      email: email,
      password: password,
    });

    // generate JWT token
    const payload = { _id: user._id, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_secret);
    res.cookie("token", token, {
      maxAge: 1 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });
    return res
      .status(201)
      .json({ success: true, userId: user._id, token: token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const handleLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email, password: password });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    // generate JWT token
    const payload = { _id: user._id, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_secret);
    res.cookie("token", token, {
      maxAge: 1 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json({ success: true, user: user, token: token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const addTodo = async (req, res) => {
  try {
    const todo = await Todo.create({
      title: req.body.title,
      createdBy: req.user._id,
    });
    return res.status(201).json({ success: true, todo: todo });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findByIdAndDelete(id);
    return res.status(200).json({ success: true, todo: todo });
  } catch (error) {
    return res.status(500).json({ error: error });
  }
};

export const handleLogout = (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ success: true });
};
