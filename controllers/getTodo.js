 //import the model
const { data } = require("react-router-dom");
const Todo=require("../models/Todo");

//define route handler

exports.getTodo=async(req,res)=>{
    try{
        //fetch all todo entries from the database
        const todos=await Todo.find({});
            
        //response
        res.status(200)
        .json({
            success:true,
            data:todos,
            message:"Entire Todo data is fetched",
        });
    }
    catch{
        console.log(err),
        res.status(500) 
        .json({
            success:false,
            error:err.message,
            message:'Server Error',
        });
    }

}

exports.getTodoById=async(req,res)=>{
    try{

        //exrtract todo items basis o id
        const id=req.params.id;
        const todo=await Todo.findById({_id:id})
        if(!todo){
            return res.status(404).json({
                success:false,
                message:"Todo not found",
            });
        }
        //data found
        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} fetched successfully`,
        });
    }
    catch(err){
        console.log(err),
        res.status(500) 
        .json({
            success:false,
            error:err.message,
            message:'Server Error',
        });
    }
}