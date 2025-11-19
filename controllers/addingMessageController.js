const db = require('../db/queries')

async function addMessage(req, res){
    await db.insertMessage(req.body.user, req.body.text)
}

module.exports = addMessage