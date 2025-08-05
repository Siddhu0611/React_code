// import {
//   BrowserRouter as Router,
//   Route,
//   Routes,
//   useNavigate,
//   BrowserRouter,
// } from "react-router-dom";
// import { lazy } from "react";
// import "./App.css";
// const Dashboard = lazy(()=>import ( "./components/Dashboard"));
// const  Landing =lazy(()=> import("./components/Landing")) ;

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Appbar />

//           <Routes>
//             <Route path="/" element={<Landing />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//           </Routes>

//       </BrowserRouter>
//     </div>
//   );
// }

// function Appbar() {
//   const navigate = useNavigate();
//   return (
//     <div>
//       <div>
//         <button
//           onClick={() => {
//             navigate("/");
//           }}
//         >
//           Landing page
//         </button>

//         <button
//           onClick={() => {
//             navigate("/dashboard");
//           }}
//         >
//           Dashboard page
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;




//  prop drilling





// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <Count count={count} />
//       <Buttons count={count} setCount={setCount} />
//     </div>
//   );
// }

// function Count({count}) {
//   return(
//     <div>
//       {count}
//     </div>
//   )
// }

// function Buttons({count,setCount}) {
//   return (
//     <div>
//       <button onClick={() => {
//       setCount(count+1);
//       }}>Increment</button>

//       <button onClick={() => {
//        setCount(count-1);
//       }}>Increment</button>
//     </div>
//   );
// }

// export default App;



// context api


import { useContext, useState } from "react";
import {countAtom} from "./store/atoms/count"
// import { CountContext } from "./context";

function App() {
  const [count, setCount] = useState(0);

  // rap anyone that wants to use to teleorted value inside a provider
  return (
    <div>
      {/* <CountContext.Provider value={count}> */}
      <Count count={count} setCount={setCount} />
      {/* </CountContext.Provider> */}
    </div>
  );
}

function Count() {
  return(
    <div>
      <CountRender />
      <Buttons  setCount={setCount} />
      
    </div>
  )
}
function CountRender(){
  // const count=useContext(CountContext);
  const count=useRecoilValue(countAtom);
  return(
  <div>
    {count}

    <EventCountRender />

  </div>
  )
}

function EventCountRender(){
  // const count=useRecoilValue(countAtom);
  // if(count % 2 ==0){
  //   return <div>It is even</div>
  // }else{
  //   return <div>it is odd</div>
  // }

  //using selector

  // count isEven=useRecilValue{evenSelector};
  return <div>
    {isEven ? " it is even ":null}
  </div>
}

function Buttons() {
  // const count=useContext(CountContext);
  // const [count,setCount]=useRecoilState(countAtom);

   const setCount=  useSerRecoilState(countAtom);

  return (
    <div>
      <button onClick={() => {
      setCount(count+1);
      }}>Increment</button>

      <button onClick={() => {
       setCount(count-1);
      }}>Increment</button>
    </div>
  );
}

export default App;



