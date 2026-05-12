const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// ✅ CREATE lead
router.post("/", async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
});

// ✅ GET all leads
router.get("/", async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// ✅ UPDATE lead status (PUT) ← ADD IT HERE
router.put("/:id", async (req, res) => {
  try {
    console.log("ID received:", req.params.id); // 👈 DEBUG

    const updated = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    console.log("Updated result:", updated); // 👈 DEBUG

    if (!updated) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
// ✅ ADD NOTE
router.post("/:id/notes", async (req, res) => {
  try {
    const lead = await Lead.findById(
      req.params.id
    );

    lead.notes.push(req.body);

    await lead.save();

    res.json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);

    res.json({
      message: "Lead deleted",
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;