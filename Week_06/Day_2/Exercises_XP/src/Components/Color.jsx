import { useState, useEffect } from "react";

function Color() {
  const [favoriteColor, setFavoriteColor] = useState("red");

  useEffect(() => {
    alert("useEffect reached");
  }, []);

  const changeColor = () => {
    setFavoriteColor("blue");
  };

  return (
    <>
      <header>
        My Favorite color is {favoriteColor}
      </header>

      <button onClick={changeColor}>
        Change color
      </button>
    </>
  );
}

export default Color;