import { useCallback, useState } from "react";

export default function Assignment1() {
  const [count, setCount] = useState(0);

  const handleDecrement = useCallback(() => {
    setCount((count) => count - 1);
  }, []);

  const handleIncrement = useCallback(() => {
    setCount((count) => count + 1);
  }, []);

  return (
    <div>
      <p>count :{count}</p>
      <ButtonChange
        onDecrement={handleDecrement}
        onIncrement={handleIncrement}
      />
    </div>
  );
}
const ButtonChange = ({ onDecrement, onIncrement }) => {
  return (
    <div>
      <button onClick={onDecrement}>Decrement</button>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
};

// import React, { useCallback, useState } from "react";

// export function Assignment1() {
//     const [count, setCount] = useState(0);

//     const handleDecrement = useCallback(() => {
//         setCount(count => count - 1);
//     }, []);

//     const handleIncrement = useCallback(() => {
//         setCount(count => count + 1);
//     }, []);

//     return (
//         <div>
//             <p>Count: {count}</p>
//             <ButtonCase onDecrement={handleDecrement} onIncrement={handleIncrement} />
//         </div>
//     );
// }

// const ButtonCase = ({ onDecrement, onIncrement }) => {
//     return (
//         <div>
//             <button onClick={onDecrement}>Decrement</button>
//             <button onClick={onIncrement}>Increment</button>
//         </div>
//     );
// };
