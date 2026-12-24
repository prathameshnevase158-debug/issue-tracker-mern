import mongoose from 'mongoose';
const memberSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},role:{type:String,enum:['admin','manager','developer','viewer'],default:'developer'}},{_id:false});
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:100},key:{type:String,required:true,uppercase:true,trim:true,maxlength:8},description:{type:String,default:''},owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},members:[memberSchema]},{timestamps:true});
schema.index({key:1,owner:1},{unique:true}); export default mongoose.model('Project',schema);
