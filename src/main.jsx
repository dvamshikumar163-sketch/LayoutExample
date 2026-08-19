import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider,createBrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Layout from "./components/layout"
import Home from "./components/Home"
import Labs from "./components/Labs";

const router = createBrowserRouter([{
  path:'/',
  element:<Layout />,
  children:[
    {
      index:true,
      element:<Home />
    },
    {
    path: 'labs/:branch',
        element: <Labs />
   }

  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <RouterProvider router={router} />
  </StrictMode>,
)
