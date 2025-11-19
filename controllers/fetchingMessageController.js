const db = require('../db/queries')

async function fetchAllMessages(req, res){
    const messageArray = await db.fetchUsers();
    console.log(messageArray.rows)
    res.render('index', {messages: messageArray.rows})
}

module.exports = fetchAllMessages