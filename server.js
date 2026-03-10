require("dotenv").config();
const app=require('./src/app');
const connectToDB = require("./src/db/db")

connectToDB();
app.listen(3000,()=>{
    console.log("Server is up at post 3000");
})

