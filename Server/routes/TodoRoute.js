import express from "express"
import { addTodo,deleteTodo,getAllTodos, getTodo, updateTodo } from "../controllers/Todo.controller.js";
const router = express.Router();

router.get("/todos/all",getAllTodos);
router.post("/todos/new",addTodo);
router.get("/todos/:id",getTodo);
router.delete("/todos/:id",deleteTodo);
router.post("/todos",updateTodo);
export default router;