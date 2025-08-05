import { useState,useRef } from "react";

import React from 'react'

export default function Assignment2(){
    const [count , setCount]=useState(0);
    const sid=useRef(0);
    const siddhantRef=()=>{
        setCount(count+1);
    }
    sid.current=sid.current+1;

    return (
        <div>
            <p>this is component are re render { sid.current}</p>
            <button onClick={siddhantRef}>force to re-render</button>
        </div>
    )
}
