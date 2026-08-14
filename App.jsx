import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Welcome from './Welcome'
import Prop1 from './prop1'
import Profile from './prop2'
import { DiscountCalculator } from './DiscountCalculator'
import Card from './Card'
import PropChild1 from './propChild1'
import LifecycleDemo from './lifeWithClass'
import LifeWithFun from './LifeWithFun'
import WeatherApp from './WeatherComp'
import ClassMount1 from './ClassMount1'
import FunMount from './FunMount.jsx'
import UseMemoDemo from './UseMemoDemo.jsx'
import UseDemo2 from './UseDemo2.jsx'
import UseRefDemo1 from './UseRefDemo1.jsx'
import ParentCallback from './ParentCallback.jsx'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import { Contact } from './Contact.jsx'
import { About } from './About.jsx'
import MovieEffect from './UseEffectMovieDemo.jsx'
import myMemo from './MyMemo.jsx'
import Welcome1 from './Welcome1.jsx'
import FlightDisplay from './FlightDisplay.jsx'
import FlightSearch from './FlightSearch.jsx'
import Product from './Product.jsx'
import Cart from './Cart.jsx'
function App() {
  let msg="Hi From Congnizant!!!"
let user={name:"Gopal",age:40};
const MemoWelcome = myMemo(Welcome1);
const tenPercentDiscount = (price) => price - (price * 10) / 100;
  const twentyPercentDiscount = (price) => price - (price * 20) / 100;
const items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ];
  return (
    <div className="App">
      <p style={{ font: 'inherit', color: 'black' }}>{msg}</p>
     {/* <Welcome /> */}
    {/*  <Prop1 name="John" age={30} /> */}
     {/* <Profile user={user}/> */}
     {/*  <DiscountCalculator price={1000} discountFn={tenPercentDiscount} />
      <DiscountCalculator price={500} discountFn={twentyPercentDiscount} /> */}
   {/* <Card>
        <h3>Title</h3>
        <p>Content inside card</p>
      </Card> */}

      {/* Another Card with different children */}
   {/*   <Card>
        <h3>User Profile</h3>
        <p>Name: Gopal</p>
        <p>Role: Developer</p>
      </Card> */}
   {/* <PropChild1/> */}
   {/* <LifecycleDemo/> */}
    {/*<LifeWithFun/> */}
    {/*<WeatherApp/>*/}
   {/* <ClassMount1/>*/}
   {/* <FunMount/> */}
  {/* <UseMemoDemo/> */}
   {/*<UseDemo2/> */}
   {/*<UseRefDemo1/> */}
   {/*<ParentCallback/> */}
  {/* <ChildCallback/> */}
  

  return (

   <Router>
      <nav>
        <Link to="/">UseEffect</Link> | 
        <Link to="/callback">UseCallback</Link> | 
        <Link to="/memo">UseMemo</Link>|
        <Link to="/flights/:source/:destination">SearchFlight</Link>|
        <Link to="/flights">Flights</Link>
        <Link to="/product">ADD PRODUCT</Link> 
        <Link to="/cart">View Cart</Link>
      </nav>

      <Routes>
        <Route path="/" element={<MovieEffect />} />
        <Route path="/callback" element={<ParentCallback />} />
        <Route path="/memo" element={<MemoWelcome name='Gopal' />} />
      <Route path="/flights/:source/:destination" element={<FlightDisplay />} />
<Route path="/flights" element={<FlightSearch />}/>
<Route path="/product" element={<Product product={{ name: "Laptop" }} />} />
<Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
    </div>


    
  )
  
}

export default App
