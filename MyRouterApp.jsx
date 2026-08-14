import './App.css';
import { Routes, Route, Link } from "react-router-dom";
import {Home} from './Home.jsx';
import {About} from './About.jsx';
import {Contact} from './Contact.jsx';

function MyRouterApp() {
  //let msg = "Hi From Cognizant!!!";

  return (
    <div className="App">
     

      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/about">About</Link> | 
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </div>
  );
}

export default MyRouterApp;
