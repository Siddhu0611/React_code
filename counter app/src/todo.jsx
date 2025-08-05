import { useState } from "react";


// todo application 
// todo
// {
//   todos:[{title:"todo1",description :"first todo",completed:false}]
// }
// state , components
// let state={
//   count:0
// }

function App() {
   count [todos,setTodo]=useState([{
   title:"Go to gym",
   description:"Go to gym from 7-9",
   completed:false
},
{
    title:"Study DSA",
   description:"Study DSA from 9-100",
   completed:ture
}
]); // [1,2]
 
 
  return (
    <div>
        {JSON.stringify(todos)}
    </div>
  )
}

// components
function CustomBUtton(props){
  function onClickHandler(){
    // alert("hi there")
    props.setCount(props.count+1);
  }
  //  createElement , documnent.append child
  return<button onClick={onClickHandler}>counter{props.count}</button>
}
export default App
