import express from "express";
import {
  getResultsForClassSession,
  saveBulkResults,
  updateResult,
} from "../controllers/resultController.js";
import adminAuth from "../middlewares/adminAuth.js";
import { authorizePermissions } from "../middleware/permissions.js";

const resultRouter = express.Router();

resultRouter.get(
  "/results/class-session/:classSessionId",
  adminAuth,
  authorizePermissions("classes.view"),
  getResultsForClassSession
);
resultRouter.post("/results/bulk", adminAuth, authorizePermissions("classes.view"), saveBulkResults);
resultRouter.put("/results/:resultId", adminAuth, authorizePermissions("classes.view"), updateResult);

export default resultRouter;
