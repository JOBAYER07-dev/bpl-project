import { Suspense, useState } from 'react';
import './App.css'
import Players from './Components/HomePage/Players/Players';
import Navbar from './Components/Navbar/Navbar'
import { ToastContainer } from 'react-toastify';

const fetchData = async () => {
  const res = await fetch('/data.json')
  return res.json();
}


function App() {
  const [coin, setCoin] = useState(5000);
  const playerPromises = fetchData();
  return (
    <>
      <Navbar coin={coin}></Navbar>

      <Suspense
        fallback={<span className="loading loading-infinity loading-xl"></span>}
      >
        <Players
          playerPromises={playerPromises}
          setCoin={setCoin}
          coin={coin}
        ></Players>
      </Suspense>

      <ToastContainer />
    </>
  );
}

export default App
