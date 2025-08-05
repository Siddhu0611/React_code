
// write basic express boilerplate code
//  with express.json() middlewear


const express = require("express");
const {createTodo, updateTodo}=require("./type");
const app = express();
const {todo}=require("./db");
const cors=require("cors")
app.use(express.json());
app.use(cors());
 
//   body{
//     title:string,
//     description:string
// }

app.post("/todo",async(req,res)=>{
    // tar asa ahe ki fronted varun apan input denar ani safeparse check karnar ki te barbor ahe nahi jar barbor asal ture denar nahi false
const createPayload=req.body;
const parsedPayload=createTodo.safeParse(createPayload);
if(!parsedPayload.success){
    res.status(403).json({
        message:"You sent the worng input"
    })
     return; 
}
// put in mongodb
await todo.create({
    title:createPayload.title,
    description:createPayload.description,
    completed:false
})
res.json({
    msg:"todo created"
})

})



app.get("/todos",async(req,res)=>{
const todos=await todo.find({});
res.json({
    todos
}) //promise
})

app.put("/completed",async(req,res)=>{
    const updatePayload=req.body;
    const parsedPayload=updateTodo.safeParse(updatePayload);
    if(!parsedPayload.success){
        res.status(403).json({
            message:"You sent the worng input"
        })
         return; 
    }
    await todo.update({
        _id:req.body.id  //tar manje te mala update karche ahe tacha id mala takyala lagnar
    },{
        completed:true
    })
    res.json({
        msg:"todo mark as completed"
    })
})

app.listen(3000);

