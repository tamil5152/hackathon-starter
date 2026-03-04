import { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('loading...');
  useEffect(() => {
    fetch("https://hack-backend.onrender.com/api/hello")
      .then(r => r.json())
      .then(d => setMsg(d.msg + ' — ' + d.time))
      .catch(e => setMsg('fetch error: ' + e.message));
  }, []);
  return (
    <div style={{fontFamily:'Arial', padding:20}}>
      <h1>Hackathon Starter</h1>
      <p>{msg}</p>
    </div>
  );
}
export default App;