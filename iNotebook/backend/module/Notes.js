const mongoose = require('mongoose')
const NotesSchema = new Schema({
 title: {
    type:string,
    required : true
 },
  description: {
    type:string,
    required : true,
    unique:true
 },
  tag: {
    type:string,
    Default:'general'
 },
  Date: {
    type:Date,
    Default:Date.now
 },
});
module.exports=mongoose.model('Notes',NotesSchema)