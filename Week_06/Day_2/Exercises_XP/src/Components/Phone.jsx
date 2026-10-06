import { useState } from "react";
function Phone(){
      const [brand,setbrand] = useState("Samsung");
  const [model,setmode] = useState("Galaxy S20");
  const [color,setcolor] = useState("black");
  const [year,setyear] = useState(2020);

  const changeColor=()=>{
    setcolor("blue")

  }
    return(
        <>
            <div>

      <h1 className="text-2xl font-bold">Phone is a {brand}</h1>
      <p>It is a {color} {model} from {year}</p>
  <button
  onClick={changeColor}
  className="border-2 border-gray-200 rounded-lg px-4 py-2 bg-gray-200"
>Change color</button>


      
    </div>
             </>)

}
export default Phone;
