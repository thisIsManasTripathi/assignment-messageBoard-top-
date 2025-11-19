const db = require('../db/queries')

async function addMessage(req, res){
    await db.insertUsers(res.body.user, res.body.text)
}

module.exports = addMessage