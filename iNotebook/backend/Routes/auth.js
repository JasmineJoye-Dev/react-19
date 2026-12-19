
const express = require('express');
const User = require('../models/User');
const router = express.Router();
router.get('/', (req, res) => {
    // res.send("Jasmine")
    console.log(req.body)
    const user = User(req.body)
    user.save()
    res.send(req.body)
    // res.send(req.body)
})

// router.post('/', async (req, res) => {
//     try {
//         console.log(req.body);

//         const user = new User(req.body);
//         await user.save();

//         res.send(user);
//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Internal Server Error");
//     }
// });

module.exports = router;
