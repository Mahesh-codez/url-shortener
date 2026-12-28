const express = require("express");
const { handleGenerateNewURL, getShortIdByUser} = require("../controllers/url");
const router = express.Router();

router.post('/', handleGenerateNewURL)

router.get('/:shortId', getShortIdByUser )

module.exports = router;