import React from "react";
import "./App.css";

class App extends React.Component {
  state = {
    message: "",
  };

  async componentDidMount() {
    try {
      const response = await fetch("/api/hello");
      const message = await response.text();
      this.setState({ message });
    } catch (error) {
      console.log(error);
    }
  }

  render() {
    return <h1>{this.state.message}</h1>;
  }
}

export default App;
