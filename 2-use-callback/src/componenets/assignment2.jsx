import { memo, useCallback, useState } from "react";

export default function Assignment2() {
  const [input, setInput] = useState();

  const showAlert = useCallback(() => {
    alert(input);
  }, [input]);

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
        placeholder="please enter some text"
      />

      <ButtonClick onTextChange={showAlert} />
    </div>
  );
}

const ButtonClick = ({ onTextChange }) => {
  return (
    <div>
      <button onClick={onTextChange}> seeAlert</button>
    </div>
  );
};
