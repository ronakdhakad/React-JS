import { useState } from 'react';

function App() {
 var[name,setName]=useState('Ronak Dhakad');
  var[age,setAge]=useState(21);
  return(<>
  <p>Welcome User..!</p>
    Name: {name}<br/>
    Age: {age}<br/>
  </>);
}
export default App;
