const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Lead = require("../models/Lead");

// Create Lead
router.post("/", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Leads
router.get("/", auth, async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// Update Status
router.put("/:id/status", auth, async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(lead);
});

// DELETE Lead
router.delete("/:id", auth, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ msg: "Lead deleted" });
});

module.exports = router;