/* import React from 'react' */
/* importacion de los componentes */
import "./App.css"; 
import Header from "./componentes/Header";
import Navbar from "./componentes/Navbar";
import Section from "./componentes/Section1";
import Section2 from "./componentes/Section2";
import Aside from "./componentes/Aside"
import Footer from "./componentes/Footer";
/* componente principal que une toda la app */
const App = () => {
  return (
    <>
    <Header />
    <Navbar />

    <div className ="container">
      <Section />
      <Section2 />
      <Aside />
    </div>
    <Footer />
    </>
  
  )
}

export default App