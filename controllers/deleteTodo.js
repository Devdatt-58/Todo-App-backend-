//import the model
const Todo=require("../models/Todo");

//define route handler

exports.deleteTodo=async(req,res)=>{
    try{

        //extract id from request params
        const id=req.params.id;
        //delete todo by id
        await Todo.findByIdAndDelete(id);
        //send a json response with a success flag
        res.status(200).json({
            success:true,
            message:"Entry deleted successfully"
        });
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json({
            success:false,
            data:"internal server error",
            message:err.message,
        });
    }
}