import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// allow requests from other origins (ex: the React client)
app.use(cors());
// read the JSON body of POST requests (req.body)
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.send("Hello From Express");
});

app.post("/api/world", (req, res) => {
  console.log(req.body);
  res.send(
    `I received your POST request. This is what you sent me: ${req.body.post}`
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
