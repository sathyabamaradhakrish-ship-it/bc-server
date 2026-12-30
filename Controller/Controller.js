const Todo = require("../model/Todo");

const contoller={
    getalltodo:async(request,response)=>{
        try{
             const todos=await Todo.find();
        response.status(201).json(todos);
        }catch(error){
            response.status(500).json({'message':'error in todos'});
        }
    },
    getid:async(request,response)=>{
        try{
            const {id}=request.params
            const todos=await Todo.findById(id);
        response.status(200).json(todos);
            
        }catch(error){
            response.status(500).json({'message':'error in todos'});
        }
    },
     createTodo:async(request,response)=>{
        try{
            const {author,category,language}=request.body;
            const newTodo=new Todo({
                author,
                category,
                language
            });
            const todos=await newTodo.save();
        response.status(201).json(todos);
            
        }catch(error){
            console.log(error);
            response.status(500).json({
                 message: error.message});
            }
        },
    updateTodo: async (request, response) => {
        try {
            const { id } = request.params;
            const { author, category, language } = request.body;

            const todos = await Todo.findByIdAndUpdate(
                id,
                {
                    author,
                    category,
                    language
                },
                { new: true }
            );

            response.status(200).json(todos);

        } catch (error) {
            console.log(error);
            response.status(500).json({
                message: error.message});
        }
    },
     deleteTodo: async (request, response) => {
        try {
            const { id } = request.params;
            await Todo.findByIdAndDelete(id);
            response.status(200).json({'message':'TodoDelete'});

        } catch (error) {
            console.log(error);
            response.status(500).json({
                message: error.message});
        }
    }

};

module.exports = contoller;
