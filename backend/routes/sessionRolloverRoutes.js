import express from "express";
import {
  cloneSessionRollover,
  getSessionRolloverPreview,
} from "../controllers/sessionRolloverController.js";
import adminAuth from "../middlewares/adminAuth.js";
import { authorizePermissions } from "../middleware/permissions.js";

const sessionRolloverRouter = express.Router();

sessionRolloverRouter.get(
  "/session-rollover/preview",
  adminAuth,
  authorizePermissions("classes.view"),
  getSessionRolloverPreview
);
sessionRolloverRouter.post(
  "/session-rollover/clone",
  adminAuth,
  authorizePermissions("classes.view"),
  cloneSessionRollover
);

export default sessionRolloverRouter;
