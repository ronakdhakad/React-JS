import { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');

  const [data, setData] = useState(null);

  function handleSubmit() {
    setData({ email, password });
  }

  return (
    <>
      Email:
      <input
        type="email"
        onChange={(event) => setEmail(event.target.value)}
      />
      <br />

      Password:
      <input
        type="password"
        onChange={(event) => setPass(event.target.value)}
      />
      <br />

      <button onClick={handleSubmit}>Submit</button>

      {data && <ShowData email={data.email} password={data.password} />}
    </>
  );
}

function ShowData(props) {
  return (
    <>
      <h3>Entered Data:</h3>
      Email: {props.email} <br />
      Password: {props.password} <br />
    </>
  );
}

export default App;