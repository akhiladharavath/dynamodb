// routes/medicineRoutes.js
import express from "express";
import {
  createMedicineController,
  getAllMedicinesController,
  getMedicineController,
  updateMedicineController,
  deleteMedicineController
} from "../controllers/medicineController.js";

const router = express.Router();
console.log("✅ Medicine routes loaded");


router.post("/", createMedicineController);
router.get("/", getAllMedicinesController);
router.get("/:id", getMedicineController);
router.put("/:id", updateMedicineController);
router.delete("/:id", deleteMedicineController);
console.log("✅ Medicine routes");

export default router;
