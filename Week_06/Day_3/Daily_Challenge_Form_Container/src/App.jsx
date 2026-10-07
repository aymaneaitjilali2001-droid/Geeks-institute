import React from "react";
import FormComponent from "./components/FormComponent";

class App extends React.Component {
  state = {
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    destination: "",
    nutsFree: false,
    lactoseFree: false,
    isVegan: false,
  };

  handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    type === "checkbox"
      ? this.setState({ [name]: checked })
      : this.setState({ [name]: value });
  };

  render() {
    return <FormComponent data={this.state} handleChange={this.handleChange} />;
  }
}

export default App;
