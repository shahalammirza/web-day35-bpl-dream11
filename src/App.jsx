import { Suspense, useState } from 'react';
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Players/Players';
import { ToastContainer } from 'react-toastify';

const playerPromise = fetch('/data.json').then((res) => res.json())
 


function App() {
  const [coin, setCoin] = useState(500000)
  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
        <Players playerPromise={playerPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>


      <ToastContainer />
    </>
  )
}

export default App
