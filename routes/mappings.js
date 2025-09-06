const express = require("express");
const Mapping = require("../models/Mapping");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Assign doctor to patient
router.post("/", auth, async (req, res) => {
  const { patientId, doctorId } = req.body;
  const mapping = await Mapping.create({ PatientId: patientId, DoctorId: doctorId });
  res.json(mapping);
});

// Get all mappings
router.get("/", auth, async (req, res) => {
  const mappings = await Mapping.findAll({ include: [Patient, Doctor] });
  res.json(mappings);
});

// Get doctors of patient
router.get("/:patientId", auth, async (req, res) => {
  const patient = await Patient.findByPk(req.params.patientId, { include: Doctor });
  res.json(patient);
});

// Delete mapping
router.delete("/:id", auth, async (req, res) => {
  await Mapping.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Removed" });
});

module.exports = router;
