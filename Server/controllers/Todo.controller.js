import {TryCatch} from "../utils/TryCatch.js"
import {Todo} from "../models/todo.models.js"
export const addTodo = TryCatch( async (req ,res)=>{
    const {title,description,dueDate} = req.body;
    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }
    const todo = await Todo.create({
        title,
        description,
        dueDate
    });
    res.status(200).json({
        message : "Todo is created",
        todo : todo
    })
    
});
export const getAllTodos = TryCatch( async (req,res)=>{
     const todos = await Todo.find({});
     if(!todos){
      return  res.status(404).json({
            message : "No Todo exist"
        })
     }
     res.status(200).json({
        todos
     });
})

export const getTodo = TryCatch(async (req,res)=>{
    const {id} = req.params;
    const todo = await Todo.findById(id);
    if(!todo){
        return res.status(404).json({
            message : "No such Todo exist"
        })
     }
     res.status(200).json({

        todo
     });

})

export const deleteTodo = TryCatch(async (req,res)=>{
    const {id} = req.params;
    const todo = await Todo.findById(id);
    if(!todo){
      return  res.status(404).json({
            message : "No such Todo exist"
        })
     }
    await Todo.findByIdAndDelete(id);
    res.status(200).json({
        message: "Todo has been deleted successfully",
        todo
    });
    
})

export const updateTodo = TryCatch( async (req,res)=>{
    const{ id, title, description,dueDate }  = req.body;
    const todo = await Todo.findById(id);
    if(!todo){
       return res.status(404).json({
            message : "No such Todo exist"
        })
     }
    const updatedTodo =  await Todo.findByIdAndUpdate(id, {
        title,
        description,
        dueDate
     });
     res.status(200).json({
        message : "Todo updated",
       updatedTodo
     })
})
