const zod=require("zod");
const createTodo=zod.object({
    title:zod.string(),
    description:zod.string() 
});
const updateTodo=zod.object({
    id:zod.string() 
});
module.exports={
    createTodo,
    updateTodo

}

//  zod is used for valadition like example we make from and take input as number it contain onlu 10 digit is called validition

// {
//  title:string,
//  description:string   
// }
// {
//     id:string
// }