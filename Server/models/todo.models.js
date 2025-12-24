import mongoose from "mongoose"
const todoSchema = new mongoose.Schema({
    title : {
        type: String,
        required : [true,'Title is required'],
        trim : true,

    },
    description : {
        type : String,
        required : true,
        trim : true
    },
    dueDate : {
        type : Date,
        default : null
    },
    isCompleted :{
        type : Boolean,
        default : false

    },
    priority : {
        type : String,
        enum : ["low","medium","high"],
        default : "medium"
    }

},{timestamps : true})

export const Todo = mongoose.model("Todo",todoSchema);