const express = require("express");
const Patient = require("../models/Patient");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add patient
router.post("/addp", auth, async (req, res) => {
  const patient = await Patient.create(req.body);
  res.json(patient);
});

// Get all patients
router.get("/allp", auth, async (req, res) => {
  const patients = await Patient.findAll();
  res.json(patients);
});

// Get one
router.get("/:id", auth, async (req, res) => {
  const patient = await Patient.findByPk(req.params.id);
  res.json(patient);
});

// Update
router.put("/:id", auth, async (req, res) => {
  await Patient.update(req.body, { where: { id: req.params.id } });
  res.json({ msg: "Updated" });
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Patient.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Deleted" });
});

module.exports = router;
