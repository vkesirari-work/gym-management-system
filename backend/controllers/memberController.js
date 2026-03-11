const Member = require("../models/Member")

// GET all members
exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find()
    res.json(members)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ADD member
exports.addMember = async (req, res) => {
  try {
    const member = new Member(req.body)
    await member.save()
    res.status(201).json(member)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// DELETE member
exports.deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id)
    res.json({ message: "Member deleted" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}