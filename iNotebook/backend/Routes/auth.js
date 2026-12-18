const express = require('express');
const router = express.Router();
router.get('/', (req, res) => {
  res.send(req.body)
   res.send("jasmine")
})
module.exports = router