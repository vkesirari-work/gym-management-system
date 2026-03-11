const express = require("express")
const router = express.Router()

const {
  getMembers,
  addMember,
  deleteMember
} = require("../controllers/memberController")

router.get("/members", getMembers)
router.post("/members", addMember)
router.delete("/members/:id", deleteMember)

module.exports = router