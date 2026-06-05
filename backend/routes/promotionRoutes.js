import express from "express";
import {
  createBatch,
  executeBatch,
  getBatchById,
  getPromotionContext,
  getPromotionLogs,
  previewPromotion,
} from "../controllers/promotionController.js";
import adminAuth from "../middlewares/adminAuth.js";
import { authorizePermissions } from "../middleware/permissions.js";

const promotionRouter = express.Router();

promotionRouter.get("/promotions/context", adminAuth, authorizePermissions("classes.view"), getPromotionContext);
promotionRouter.post("/promotions/preview", adminAuth, authorizePermissions("classes.view"), previewPromotion);
promotionRouter.post("/promotions/batches", adminAuth, authorizePermissions("classes.view"), createBatch);
promotionRouter.get("/promotions/batches/:batchId", adminAuth, authorizePermissions("classes.view"), getBatchById);
promotionRouter.post(
  "/promotions/batches/:batchId/execute",
  adminAuth,
  authorizePermissions("classes.view"),
  executeBatch
);
promotionRouter.get("/promotions/logs", adminAuth, authorizePermissions("classes.view"), getPromotionLogs);

export default promotionRouter;
