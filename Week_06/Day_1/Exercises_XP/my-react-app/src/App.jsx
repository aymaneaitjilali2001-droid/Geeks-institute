import { useState } from 'react'
import './App.css'
import UserFavoriteAnimals from './UserFavoriteAnimals'
import MyComponent from "./Exercise3";
function App() {
  const [count, setCount] = useState(0)
  const myElement = <h1>I Love JSX!</h1>;
  const sum = 5 + 5;
  const user = {
  firstName: "Bob",
  lastName: "Dylan",
  favAnimals: ["Horse", "Turtle", "Elephant", "Monkey"],
};
  return (
    <>
    <div>Hello World!</div>
    {myElement}
    <p>React is {sum} times better with JSX</p>
    <h3>{user.firstName} {user.lastName}  </h3>
    <UserFavoriteAnimals favAnimals={user.favAnimals} />
    <MyComponent/>

   </>
  )
}

export default App
