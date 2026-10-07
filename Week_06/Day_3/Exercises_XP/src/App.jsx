import React from "react";
import ErrorBoundary from "./compenent/ErrorBoundary";
import Color from "./compenent/Color";

class BuggyCounter extends React.Component {
  state = {
    counter: 0,
  };

  handleClick = () => {
    this.setState({
      counter: this.state.counter + 1,
    });
  };

  render() {
    if (this.state.counter === 5) {
      throw new Error("I crashed!");
    }

    return <h1 onClick={this.handleClick}>{this.state.counter}</h1>;
  }
}

function App() {
  return (
    <div>
      {/* Exercise 2 : Lifecycle */}
      <Color />
      <hr />

      {/* Exercise 1 : Error Boundary */}
      <p>
        <b>
          Click on the numbers to increase the counters.
          <br />
          The counter is programmed to throw error when it reaches 5. This
          simulates a JavaScript error in a component.
        </b>
      </p>
      <hr />

      {/* Simulation 1 : two counters inside the same error boundary */}
      <ErrorBoundary>
        <p>
          These two counters are inside the same error boundary. If one
          crashes, the error boundary will replace both of them.
        </p>
        <BuggyCounter />
        <BuggyCounter />
      </ErrorBoundary>
      <hr />

      {/* Simulation 2 : each counter inside its own error boundary */}
      <p>
        These two counters are each inside of their own error boundary. So if
        one crashes, the other is not affected.
      </p>
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
      <hr />

      {/* Simulation 3 : counter without error boundary */}
      <p>
        This counter is not inside of boundary. So if crashes, all other
        components are deleted.
      </p>
      <BuggyCounter />
    </div>
  );
}

export default App;
