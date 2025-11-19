const db = require('../db/queries')

async function addUser(req, res){
    await db.insertUsers(res.body.user, res.body.text)
}

module.exports = addUsers