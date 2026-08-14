import React from "react";

class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("Constructor: Component is being created 🛠️");
  }

  componentDidMount() {
    console.log("componentDidMount: Component mounted ✅");
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log(
        `componentDidUpdate: Count changed from ${prevState.count} to ${this.state.count} 🔄`
      );
    }
  }

  
  componentWillUnmount() {
    console.log("componentWillUnmount: Component will unmount ❌");
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log("Render: Component rendering 🎨");
    return (
      <div>
        <h2>Lifecycle Demo</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default LifecycleDemo;
