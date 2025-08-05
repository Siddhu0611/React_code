import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";

export default function Assignment1(){
    const [input,setInput]=useState();
    const divRef=useRef(0);

    useEffect(()=>{
        divRef.current.focus()
    })

    function siddhant(){
        divRef.current.focus()
    }

    return (
        <div>
            hii
            <input type="text"
             value={input}
             ref={divRef}
             
             onChange={(e)=>{
                setInput(e.target.value)
             }} />
             <button onClick={siddhant}>focus</button>
        </div>
    )

}