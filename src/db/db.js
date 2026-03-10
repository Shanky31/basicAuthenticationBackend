require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const mongoose = require("mongoose")

async function connectToDB() {
   try{
    await mongoose.connect(process.env.MONGO_DB_URI)
    console.log("Database is connected")
   } 
   catch(e){
    console.log("DB Connection Error",e)
   }
}

module.exports=connectToDB;