import { useState } from "react";

// state , components
// let state={
//   count:0
// }

function App() {
  count [count,setCount]=useState(0); // [1,2]
 
 
  return (
    <div>
       <button onClick={onClickHandler}>Counter{count}</button>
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
