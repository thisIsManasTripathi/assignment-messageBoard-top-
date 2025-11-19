const pool = require('./pool')

async function fetchUsers(){
    // await pool.query("SET search_path TO public;")
    const rows = await pool.query("SELECT * FROM messages;")
    return rows
}

async function insertMessage(senderName, message){
    await pool.query("INSERT INTO messages (sender, content) VALUES ($1, $2)", [senderName, message])
}

module.exports = {
    fetchUsers: fetchUsers,
    insertMessage: insertMessage
}