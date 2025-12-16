import express from "express";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./database/connectDB.js";
import { checkAuth } from "./middlewares/checkAuth.js";
import {
  showTodos,
  handleLogin,
  handleSignup,
  addTodo,
  deleteTodo,
  handleLogout,
} from "./controllers/todo.controllers.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(express.json()); // middleware for json data
app.use(cookieParser()); // middleware for cookie

// cors config
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// route handlers
app.get("/api/todos", checkAuth, showTodos);
app.delete("/api/todos/:id", checkAuth, deleteTodo);
app.post("/api/login", handleLogin);
app.post("/api/signup", handleSignup);
app.post("/api/addTodo", checkAuth, addTodo);
app.post("/api/logout", handleLogout);

// DB connection
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server started at ", PORT);
    });
  })
  .catch(() => {
    console.log("Failed DB connection");
    process.exit(1); // Exit if DB fails
  });
