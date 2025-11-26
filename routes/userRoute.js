import express from "express";
import {
  getAllUsers,
  getUserById,
  getbyEmail,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.get("/users/email/:email", getbyEmail);

export default router;