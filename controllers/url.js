const shortid = require('shortid')
const URL = require('../models/url')



async function handleGenerateNewURL(req, res) {
    const body = req.body;
    if (!body.url) {
        return res.status(400).json({ error: "Url is required" })
    }

    const shortId = shortid();

    await URL.create({
        shortId: shortId,
        redirectUrl: body.url,
        visithistory: [],

    })

    return res.json({id: shortId})
}

async function getShortIdByUser( req, res){

const shortId = req.params.shortId;

const entry = await URL.findOneAndUpdate(
    {shortId},
    {
        $push:{
            visithistory:{
                timestamp: Date.now(),
            },
        },
    },

);
//  If short ID doesn't exist, return 404

    if (!entry) {
        return res.status(404).json({ error: "Short URL not found" });
    }


//  Redirect the user to the original URL
    return res.redirect(entry.redirectUrl);

}

module.exports = {
    handleGenerateNewURL,
    getShortIdByUser,
}