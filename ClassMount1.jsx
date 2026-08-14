import React, { Component } from "react";

class ClassMount1 extends Component
{
constructor(props)
{
    super(props);
    this.state={tktCount:100};
    console.log("class component loaded");
}
componentDidMount()
{
    console.log("component loaded now to DOM...");
}
componentDidUpdate(prevProps, prevState)
{
    if(prevState.tktCount!==this.state.tktCount)
    {
        console.log("updated");
        console.log(`${this.state.tktCount} + " "+ticket booked`);
    }
}
componentWillUnmount()
{
    console.log("compoment deleted from DOM....")
}
 
  incr = () => {
  this.setState({ tktCount: this.state.tktCount - 1 });
}



render()
{
return (
    <div>
      <p>Available Ticket = {this.state.tktCount}</p>
      <button onClick={this.incr}>Book!!!</button>
    </div>
  );
}


}
export default ClassMount1;