// import { useEffect, useState } from 'react'
// import axios from "axios";

// function App() {
//   const [todos, setTodos] = useState([])

//   useEffect (()=>{
//   axios.get("https://sum-server.100xdevs.com/todos")
//   .then(function(response){
//     setTodos(response.data.json)
//   })
//   },[]);

//   return (
//     <>
//       {todos.map(()=>{
//       return <Todo  title={todo.title} description={todo.description} />
//       })}
//     </>
//   )
// }

// function Todo({title,description}){
//   return <div>
//     <h1>{title}</h1>
//     <h6>{description}</h6>
//   </div>
// }

// export default App

// import { useEffect, useState } from "react";
// import axios from "axios";

// function App() {
//   // state? useState
//   const [selectedId, setselectedId] = useState([1]);

//   return (
//     <div>
//       <button
//         onClick={function () {
//           setselectedId(1);
//         }}
//       >
//         1
//       </button>

//       <button
//         onClick={function () {
//           setselectedId(2);
//         }}
//       >
//         2
//       </button>

//       <button
//         onClick={function () {
//           setselectedId(3);
//         }}
//       >
//         3
//       </button>

//       <button
//         onClick={function () {
//           setselectedId(4);
//         }}
//       >
//         4
//       </button>

//       <Todo id={selectedId} />
//     </div>
//   );
// }

// function Todo({ id,title,description}) {
//   const [todos, setTodos] = useState([]);

//   // implement effect here

//   useEffect(() => {
//     axios
//       .get("https://shrimo.com/fake-api/todos" + id)
//       .then(function (response) {
//         setTodos(response.data.json);
//       });
//   }, [id]);

//   return (
//     <div>
//       <h1>{title}</h1>

//       <h6>{description}</h6>
//     </div>
//   );
// }

// export default App;

// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";

// function App() {
//   // state? useState
//   const [counter, setCounter] = useState(0);
//   const [inputValue, setInputValue] = useState(1);

//   let count=useMemo(()=>{
//     let count = 0;
//   for (let i = 1; i <= inputValue
//     ; i++) {
//     count = count + i;
//   }
//   return count;
//   },[inputValue])

//   return (
//     <div>
//       <input
//         onChange={function (e) {
//           setInputValue(e.target.value);
//         }}
//         placeholder="find sum from 1 to n"
//       />
//       <br />


//       Sum from 1 to {inputValue} is {count}
//       <br />


//       <button
//         onClick={() => {
//           setCounter(counter + 1);
//         }}
//       >
//         Counter ({counter})
//       </button>
//     </div>

//   );
// }

// export default App;




// callback


import { memo, useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

function App() {
  // state? useState
  const [counter, setCounter] = useState(0);

   const inputFunction=useCallback(()=>{
    console.log("hi my name is sid")
   },[])

  return (
    <div>
        <ButtonComponent inputFunction={inputFunction} />
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        Counter ({counter})
      </button>
    </div>

  );

  
}

const ButtonComponent=memo(({inputFunction})=>{
    console.log("child render")

    return <div>
    <button>button click</button>
  </div>

  })

 

export default App;

