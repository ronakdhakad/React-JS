import { useState } from 'react';

function App() {
   return(
  <>
  <MyComponent name='Ronak Dhakad' age={21}/>
  </>
 );
}

function MyComponent(props){
 var[name,setName]=useState(props.name);
  var[age,setAge]=useState(props.age);
  return(<>
  <p>Welcome User..!</p>
    Name: {name}<br/>
    Age: {age}<br/>
  </>);
}
export default App;
