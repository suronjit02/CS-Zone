
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import './App.css'
import Banner from './components/Banner'
import Main from './components/Main'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { Suspense, useState } from 'react'


const ticketsPromise = fetch('/ticket.json').then(res => res.json());




function App() {

  const [inProgressCount, setInProgressCount] = useState(0);
  const [resolvedCount, setResolvedCount] = useState(0);

  return (
    <>

      <ToastContainer position="top-right" autoClose={2000} />


      <Navbar></Navbar>

      <Banner inProgressCount={inProgressCount} resolvedCount={resolvedCount} ></Banner>

      <Suspense fallback={<p>Loading...</p>}>

        <Main ticketsPromise={ticketsPromise} inProgressCount={inProgressCount} setInProgressCount={setInProgressCount} resolvedCount={resolvedCount} setResolvedCount={setResolvedCount}></Main>

      </Suspense>

      <Footer></Footer>

    </>
  )
}

export default App
