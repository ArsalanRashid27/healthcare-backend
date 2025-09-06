const express = require("express");
const Doctor = require("../models/Doctor");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const doctor = await Doctor.create(req.body);
  res.json(doctor);
});

router.get("/", auth, async (req, res) => {
  const doctors = await Doctor.findAll();
  res.json(doctors);
});

router.get("/:id", auth, async (req, res) => {
  const doctor = await Doctor.findByPk(req.params.id);
  res.json(doctor);
});

router.put("/:id", auth, async (req, res) => {
  await Doctor.update(req.body, { where: { id: req.params.id } });
  res.json({ msg: "Updated" });
});

router.delete("/:id", auth, async (req, res) => {
  await Doctor.destroy({ where: { id: req.params.id } });
  res.json({ msg: "Deleted" });
});

module.exports = router;
