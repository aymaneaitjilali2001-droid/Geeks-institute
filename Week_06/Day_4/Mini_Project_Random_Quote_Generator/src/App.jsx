import React from "react";
import "./App.css";

class App extends React.Component {
  state = {
    message: "",
    post: "",
    responseToPost: "",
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

  handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("/api/world", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ post: this.state.post }),
      });
      const responseToPost = await response.text();
      this.setState({ responseToPost });
    } catch (error) {
      console.log(error);
    }
  };

  render() {
    return (
      <div>
        <h1>{this.state.message}</h1>

        <form onSubmit={this.handleSubmit}>
          <p>
            <strong>Post to Server:</strong>
          </p>
          <input
            type="text"
            value={this.state.post}
            onChange={(e) => this.setState({ post: e.target.value })}
          />
          <button type="submit">Submit</button>
        </form>

        <p>{this.state.responseToPost}</p>
      </div>
    );
  }
}

export default App;
