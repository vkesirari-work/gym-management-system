const mongoose = require("mongoose");

const MemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  email: {
    type: String
  },

  gender: {
    type: String
  },

  joinDate: {
    type: Date,
    default: Date.now
  },

  plan: {
    type: String
  },

  status: {
    type: String,
    default: "active"
  }
});

module.exports = mongoose.model("Member", MemberSchema);