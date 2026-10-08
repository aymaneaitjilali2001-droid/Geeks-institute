import React from "react";

class ErrorBoundary extends React.Component {
  state = {
    hasError: false,
  };

  componentDidCatch(error, errorInfo) {
    console.log(error, errorInfo);
    this.setState({ hasError: true });
  }

  render() {
    if (this.state.hasError) {
      return (
        <h2 className="alert alert-danger">
          An error has occured.
        </h2>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
