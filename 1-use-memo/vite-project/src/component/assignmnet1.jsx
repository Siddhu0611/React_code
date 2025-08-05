import { useMemo, useState } from "react";

// in this assignment your task is to create a components that perfrom an expensive calaculation (finding the factorial)
// based on user input

// use useMemo to ensure that the calculation is only recomputed when the input changes , not on every render

// tarya madhe usememo use kela nahi tari chaltey kiu ki input change zalvar ch re render hotey

export function Assignmnent1() {
  const [input, setInput] = useState(0);
  // your solution dtarts here

  const expensiveValue = useMemo(() => {
    let value = 1;
    for (let i = 0; i <= input; i++) {
      value = value * i;
    }
    // your solution end here
  }, [input]);
 

  return (
    <div>
      {/* tar input box kela ahe for taken value  */}
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(Number(e.target.value))}
      />
      <p>calculated value : {expensiveValue}</p>
    </div>
  );
}
