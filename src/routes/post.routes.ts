import { Router } from "express";
import { PostController } from "../controllers/PostController";
import { auth } from "../middleware/auth";
import { upload } from "../utils/upload";

const router = Router();

router.get("/", PostController.list);
router.get("/most-read", PostController.mostRead);
router.get("/related", PostController.related);
router.get("/:slug", PostController.getOne);

router.post("/", auth, upload.single("cover"), PostController.create);
router.put("/id/:id", auth, PostController.update);
router.delete("/:id", auth, PostController.delete);

export default router;