// controllers/medicineController.js
import {
  createMedicine,
  getAllMedicines,
  getMedicine,
  updateMedicine,
  deleteMedicine
} from "../models/medicineModel.js";

// Create
export async function createMedicineController(req, res) {
  try {
    const medicine = await createMedicine(req.body);
    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get All
export async function getAllMedicinesController(req, res) {
  try {
    const medicines = await getAllMedicines();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get One
export async function getMedicineController(req, res) {
  try {
    const medicine = await getMedicine(req.params.id);
    if (medicine) res.json(medicine);
    else res.status(404).json({ error: "Not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Update
export async function updateMedicineController(req, res) {
  try {
    const updated = await updateMedicine(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Delete
export async function deleteMedicineController(req, res) {
  try {
    const result = await deleteMedicine(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
