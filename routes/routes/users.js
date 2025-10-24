var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function (req, res, next) {
    res.send('This is the USERS page - Hello Students!');
});

module.exports = router;