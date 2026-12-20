const mongoose = require('mongoose');
const mongooUrl = "mongodb://localhost:27017/iNotebook";

const ConnectToMongo=async ()=>{
    try{
  await  mongoose.connect(mongooUrl)
    console.log("connected to mongoDB successfully")
  
    }
    catch(err){
        console.log("err")
    }
}
module.exports = ConnectToMongo;