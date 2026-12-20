
const express = require('express');
const User = require('../models/User');
const router = express.Router();
router.post('/', (req, res) => {
    // res.send("Jasmine")
    console.log(req.body)
    const user = User(req.body)
    user.save()
    res.send(req.body)
    
})


module.exports = router;
