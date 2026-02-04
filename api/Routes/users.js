import express from "express";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/user.js";

const router = express.Router();

router.get("/usuarios", getUsers);

router.post("/usuarios", addUser);

router.put("/usuarios/:id", updateUser);

router.delete("/usuarios/:id", deleteUser);

export default router;
