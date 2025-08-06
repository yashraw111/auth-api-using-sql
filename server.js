const express = require('express')
const app = express()
require("dotenv").config()
const port = process.env.PORT || 3000 

app.use(express.json())
app.use(express.urlencoded({extended:true}))


const AuthRoute = require("./routes/auth.route")
app.get('/', (req, res) => res.send('Hello World!'))
app.use('/api/auth',AuthRoute)  
app.listen(port, () => console.log(`Example app listening on port ${port}!`))