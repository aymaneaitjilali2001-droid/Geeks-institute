import { useState } from "react";
import Garage from "./Garage";

function Car({ carInfo }) {
  const [color] = useState("red");
  return (
    <>
    <h1>
     This car is a {color} {carInfo.model}
    </h1>
    <Garage size="small" />
    </>
    
  );
}

export default Car;