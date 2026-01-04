const express = require("express");
const router = express.Router();
const auth = require("./auth");
const chatRoutes = require("./chatRoutes");

router.use("/auth", auth);
router.use("/chats", chatRoutes);   

module.exports = router;