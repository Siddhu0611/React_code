// useState


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div>
//       <button onClick={function(){
//         setCount(count+1)
//       }}>count is {count}</button>
//     </div>
//   )
// }

// export default App


// useEffect

// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// console.log("re-render")

// function App() {
//   const [exchangData, setExchangeData] = useState({})
//   const [bankData, setBankData] = useState({})
  
//   useEffect(()=>{
//     setTimeout(()=>{
//       setBankData({
//         return:100
//       });
//     },1000);
//   },[])
  


// useEffect(()=>{
//   setTimeout(()=>{
//     setExchangeData({
//       return:100
//     });
//   },1000);
// },[])
  


//   const incomeTax=(bankData.return + exchangData.return)*0.3
  

//   return (
//     <div>
//      current my incometax is {incomeTax}
//     </div>
//   )
// }

// export default App


// useMemo


import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

console.log("re-render")

function App() {
  const [exchang1Data, setExchange1Data] = useState({})
  const [exchang2Data, setExchange2Data] = useState({})
  const [bankData, setBankData] = useState({})
  
  useEffect(()=>{
    setTimeout(()=>{
      setBankData({
        return:100
      });
    },1000);
  },[])
  


useEffect(()=>{
  setTimeout(()=>{
    setExchangeData({
      return:100
    });
  },1000);
},[])
  


  const incomeTax=(bankData.return + exchangData.return)*0.3
  

  return (
    <div>
     current my incometax is {incomeTax}
    </div>
  )
}

export default App