import { useState } from "react";

function Events() {
    const [isToggleOn ,setisToggleOn]=useState(true)
  const clickMe = () => {
    alert("I was clicked");
  };

  const handleKeyDown = (event) => {
    alert(`The key pressed was: ${event.key}`);
  };
  const clicked = () => {
    setisToggleOn(!isToggleOn)

  }

  return (
    <>
      <button onClick={clickMe}>
        Click me
      </button>
      
  

      <input type="text" onKeyDown={handleKeyDown} />

          <button onClick={clicked}>
           {isToggleOn ? "ON" : "OFF"}
      </button>
      
      
    </>
  );
}

export default Events;