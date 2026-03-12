// backend/controllers/memberController.js
const Member = require("../models/Member");

// GET /api/members
const getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    console.error("Error fetching members:", err);
    res.status(500).json({ message: err.message });
  }
};

// POST /api/members
const createMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    const savedMember = await member.save();
    res.status(201).json(savedMember);
  } catch (err) {
    console.error("Error creating member:", err);
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/members/:id
const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Member.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Member not found" });
    res.json(updated);
  } catch (err) {
    console.error("Error updating member:", err);
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/members/:id
const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Member.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Member not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error deleting member:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
};