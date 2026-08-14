import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './store.jsx'
import MyRouterApp from './MyRouterApp.jsx'
import { BrowserRouter } from "react-router-dom";
import LifecycleDemo from './lifeWithClass.jsx'
import LifeWithFun from './LifeWithFun.jsx'
import UserR1 from './UserR1.jsx'
import UserLogin from './LoginR1.jsx'
import Comp2 from './C2.jsx'
import UseRefDemo1 from './UseRefDemo1.jsx'
import { Provider } from 'react-redux'




createRoot(document.getElementById('root')).render(
  //<StrictMode>
   // <Comp2/>
  //<BrowserRouter>
  <Provider store={store}>  
   <App/>
   </Provider>
  // </BrowserRouter>
   //<UseRefDemo1/>
  // <UserR1/>
  //<UserLogin/>
  // <LifecycleDemo/>
 // <LifeWithFun/>
  // </BrowserRouter>
  //</StrictMode>,
)
