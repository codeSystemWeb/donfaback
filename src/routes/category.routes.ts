import { Router } from "express";
import CategoryController from "../controllers/CategoryController";

const router = Router();

router.get("/", CategoryController.index);
router.post("/", CategoryController.store);
router.put("/:id", CategoryController.update);
router.delete("/:id", CategoryController.delete);

export default router;