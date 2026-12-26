const mongoose = require('mongoose')
const NotesSchema = new Schema({
 title: {
    type:String,
    required : true
 },
  description: {
    type:String,
    required : true,
    unique:true
 },
  tag: {
    type:String,
    Default:'general'
 },
  Date: {
    type:Date,
    Default:Date.now
 },
});
module.exports=mongoose.model('Notes',NotesSchema)