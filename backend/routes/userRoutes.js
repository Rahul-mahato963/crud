// backend/src/routes/userRoutes.js
import express from "express";
import {
  fetchUsers,
  fetchUserById,
  addUser,
  modifyUser,
  removeUser,
} from "../controller/userController.js";

const router = express.Router();

router.get("/", fetchUsers);
router.get("/:id", fetchUserById);
router.post("/", addUser);
router.put("/:id", modifyUser);
router.delete("/:id", removeUser);

export default router;
