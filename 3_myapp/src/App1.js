import logo from './logo.svg';
import './App.css';
import React from 'react';

function App() {
  return (<>
  <MyComponentClass/>
  <MyComponent/>
  </>
  );
}
class MyComponentClass extends React.Component{
  render(){
    return(
      <>
      <h2>This is an Example of React Dom</h2>
      </>
    );
  }
}

function MyComponent(){
  return(<>
  <h2>Hello world...</h2>
  </>)
}
export default App;
