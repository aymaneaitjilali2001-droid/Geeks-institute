
import "./Exercise.css";

const styleHeader = {
  color: "white",
  backgroundColor: "DodgerBlue",
  padding: "10px",
  fontFamily: "Arial",
};

function MyComponent() {
  return (
    <>
      <h1 style={styleHeader}>Styled Header</h1>

      <p className="para">
        This is my first React component.
      </p>

      <a href="https://www.google.com">Visit Google</a>

      <form>
        <input type="text" placeholder="Enter your name" />
        <button type="submit">Submit</button>
      </form>

      <img
        src="https://via.placeholder.com/200"
        alt="Placeholder"
      />

      <ul>
        <li>React</li>
        <li>JavaScript</li>
        <li>HTML</li>
      </ul>
    </>
  );
}

export default MyComponent;



