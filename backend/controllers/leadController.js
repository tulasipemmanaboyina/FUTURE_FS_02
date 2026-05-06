const Lead = require("../models/Lead");

// Create Lead (Public)
exports.createLead = async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get All Leads (Admin)
exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Update Status
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Add Note
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;

    const lead = await Lead.findById(req.params.id);
    lead.notes.push({ text });

    await lead.save();

    res.json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
};