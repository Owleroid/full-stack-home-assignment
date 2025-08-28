import { Router } from "express";
import * as itemController from "../controllers/itemController";

const router = Router();

// GET /api/items
router.get("/", itemController.getItems);

// GET /api/items/:id
router.get("/:id", itemController.getItemById);

// POST /api/items
router.post("/", itemController.createItem);

export default router;
