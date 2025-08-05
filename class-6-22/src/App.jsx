
// import {useState} from "react"

// import { Children, useEffect } from "react"

// function App() {

//  tar ya madhe full app ha re render hoto hota tar ta sathi
//  apan ek direct useSata he ta app funtion madhe use kaena aywaje apan ek new funtion create kela ani taa madhe use kele

//   return (
//     <div>
     
//      <HeaderWithButton />
//      <Header title="harkirat"></Header>

//     </div>
//   )
// }

// function HeaderWithButton(){
//   const [title, setTitle] = useState("my name is siddhant")
//   function updateTitle(){
//     setTitle("my name is "+Math.random())
//   }

//   return <div>
//     <button onClick={updateTitle}>update the title</button>
//    <Header title={title}></Header>
   

//   </div>

// }

// function Header({title}){
//   return <div>
//     {title}
//   </div>
// }
// // header components that takes a title as a props and  render it inside a div




// export default App



// import {useState} from "react"

// function App() {
// const [todos , setTodos]=useState([{
//     id:1,
//     title:"go to gym",
//     description:"go to gym today"
// },{
//     id:2,
//     title:"go to gym",
//     description:"go to gym today"
// },{
//     id:3,
//     title:"go to gym",
//     description:"go to gym today"

// }])

// function addTodo(){
//     setTodos([...todos,{
//         id:4,
//         title:Math.random(),
//         description:Math.random()
//     }])
// }

// return <div>
//    <button onClick={addTodo}>Add to todo</button>
//    {todos.map(function(todo){
//     return<Todo key={todo.id} title={todo.title} description={todo.description} />
//     })}
//     </div>

// }

// function Todo({title,description}){
//     return <div>
//     <h1>
//         {title}
//     </h1>
//     <h5>
//         {description}
//     </h5>
//     </div>
// }

//     export default App


    
// import {useState} from "react"


//  wrapper

// function App() {
// <CardWrapper >
//     hi there
// </CardWrapper>
// }



// function CardWrapper({Children}){
//     // create a div which has border (hint : to way create a border : "2px solid black")
//     //  and inside div , render the prop
//     return <div style={{border:"2px solid black"}}>{Children}</div>

// }

    // export default App

import { useEffect, useState } from "react"

function App (){
    const [todos , setTodos]=useState([])

// tar tu jas jas click karnar new todos render honar
    useEffect (function(){
       fetch("https://sum-server.100xdevs.com/todos")
       .then(async function (res) {
        const json = await res.json();
        setTodos(json.todos);
       })
    },[])
    // ki jar me dependency array jar nahi takla tar infinte todos render honar

    return <div>
       {todos.map(function(todo){
        return <Todo  title={todo.title} description={todo.description} />
       })}
    </div>
}
function Todo ({title,description}){
    <div>
        <h1>
            {title}
        </h1>
        <h6>
            {description}
        </h6>
    </div>
}

export default App