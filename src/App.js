import { useState } from 'react';
import './App.css';
import AppRouter from './routes/AppRouter';
import { BrowserRouter } from "react-router";

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <AppRouter user={user} setUser={setUser} />
    </BrowserRouter>
  );
}

export default App;
