import React from 'react'
// import './App.css'
import './App.scss';
import './styles/_common.scss';
import './styles/_mixins.scss';
import './styles/_function.scss';
import './styles/_variables.scss';
import './styles/main.scss';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Home from './components/pages/home/home'
import Technologies from './components/pages/technologies/technologies';
import Work from './components/pages/work/work';
import Navbar from './components/common/navbar-bottom/navbar';
import Projetcs from './components/pages/projects/projetcs';
import Footer from './components/common/footer/footer';
import InstaPost from './components/pages/instaPost/instaPost';

function App() {
  return (
    <>
    <div className='bg-black-color px-3'>
      <Navbar/> 
      <Home/>
      <Technologies/>
      <Work/>
      <Projetcs/>
      <InstaPost/>
      <Footer/>
    </div>
    </>
  )
}

export default App
