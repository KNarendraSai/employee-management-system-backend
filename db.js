const mysql = require('mysql2')

const connection = mysql.createConnection({
    host:"localhost",
    user:'nodeuser',
    password:'node123',
    database:'school'
}
    
)

module.exports = connection