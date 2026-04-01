import logo from './logo.svg';
import './App.css';
import React from 'react';

class App extends React.Component {
  state = {
    name: "Ronak Dhakad",
    age: 21
  }
  render() {
    var name = "Ronak";
    var greet = "How are you.?";
    return (<>
      <MyComponent nam={name} />
      <MyComponentClass gree={greet} />
      {/* <MyComponent1/ st={state}> */}
      Name:{this.state.name}<br></br>
      Age:{this.state.age}
    </>
    );
  }
}
// function MyComponent1(prop){
//   state={}
//   return(<>
//   <h2>Hello {prop.nam}</h2>
//   </>)
// }

class MyComponentClass extends React.Component {
  render() {
    return (
      <>
        {/* Name: {this.props.greet}; */}
        <h2>{this.props.gree}</h2>
      </>
    );
  }
}

function MyComponent(prop) {
  return (<>
    <h2>Hello {prop.nam}</h2>
  </>)
}
export default App;
