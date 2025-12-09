import express from "express";
import { createItem, getAllItems, updateItem, deleteItem } from "../controllers/itemController.js";
const router = express.Router();

// CREATE a new item
router.post("/", createItem);

// GET all items
router.get("/", getAllItems);

// UPDATE an item by ID
router.put("/:id", updateItem);

// DELETE an item by ID
router.delete("/:id", deleteItem);

export default router;
