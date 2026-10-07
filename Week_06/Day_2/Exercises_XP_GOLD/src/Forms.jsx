
import { useState } from "react";

function Forms() {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  const handleAgeChange = (e) => {
    const value = e.target.value;

    setAge(value);

    if (value !== "" && isNaN(value)) {
      alert("Age must be a number");
    }
  };

  let header = "";

  if (username) {
    header = <h1>Hello {username}</h1>;
  }

  if (username && age) {
    header = <h1>Hello {username} {age}</h1>;
  }

  const mySubmitHandler = (e) => {
    e.preventDefault();

    alert(`You are submitting ${username}`);
  };

  return (
    <>
      <form onSubmit={mySubmitHandler}>
        {header}

        <p>Enter your name:</p>

        <input
          type="text"
          placeholder="Enter your name"
          value={username}
          onChange={handleChange}
        />

        <p>Enter your age:</p>

        <input
          type="text"
          placeholder="Enter your age"
          value={age}
          onChange={handleAgeChange}
        />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Forms;
