import fs from "fs"

const readFile=()=>{
    
    fs.readFile("./files/file-data.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file-data.txt:", err);
    return;
  }
  console.log("data",data)

  return data;

})
}

export{readFile}