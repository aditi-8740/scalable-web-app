const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

//GET PROFILE (Protected)
router.get('/profile',protect, async(req, res)=>{
    res.json(req.user);
})

module.exports = router;
