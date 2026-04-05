const express = require("express");
const router = express.Router();
const Record = require("../models/Record");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


router.post("/", auth, role("admin"), async (req, res) => {
  const record = await Record.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.json(record);
});


router.get("/", auth, role("analyst", "admin"), async (req, res) => {
  const records = await Record.find();
  res.json(records);
});


router.put("/:id", auth, role("admin"), async (req, res) => {
  const record = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(record);
});


router.delete("/:id", auth, role("admin"), async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;