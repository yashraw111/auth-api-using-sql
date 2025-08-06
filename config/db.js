const mysql=require("mysql2")


const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:process.env.PASSWORD,
    database:'auth'
})

connection.connect((err)=>{
    if(err){
        console.log("error connecting to mysql",err)
    }
    console.log("database connected.......")
})

module.exports = connection