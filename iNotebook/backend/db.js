const mongoose=require('mongoose');
const mongooUrl="mongodb://localhost:27017"
const ConnectToMongo=()=>{
mongoose.connect(mongoUrl,()=>{
    console.log("connected to mongo successfully")
})
}
module.export=ConnectToMongo;