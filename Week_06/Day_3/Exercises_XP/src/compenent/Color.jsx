import React from "react";

// Exercise 3 : Child alerts a message when it is about to be removed from the DOM
class Child extends React.Component {
  componentWillUnmount() {
    alert("The component named Header is about to be unmounted.");
  }

  render() {
    return <h1>Hello World!</h1>;
  }
}

class Color extends React.Component {
  state = {
    favoriteColor: "red",
    show: true,
  };

  // Part II : after mounting, a timer changes the color to "yellow"
  componentDidMount() {
    this.timer = setTimeout(() => {
      this.setState({ favoriteColor: "yellow" });
    }, 1000);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  // Part I : return true -> the component re-renders.
  // With false, the color never changes (even after clicking the button)
  shouldComponentUpdate() {
    return true;
  }

  // Part III
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("in getSnapshotBeforeUpdate");
    return null;
  }

  // Part II
  componentDidUpdate() {
    console.log("after update");
  }

  changeColor = () => {
    this.setState({ favoriteColor: "blue" });
  };

  deleteHeader = () => {
    this.setState({ show: false });
  };

  render() {
    return (
      <div>
        {this.state.show && <Child />}
        <button onClick={this.deleteHeader}>Delete Header</button>

        <h1>My Favorite Color is {this.state.favoriteColor}</h1>
        <button onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

export default Color;
