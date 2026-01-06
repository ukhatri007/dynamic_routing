

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Applayout } from "./components/Applayout";

import { AboutUs } from "./pages/About";
import { Home } from "./pages/Home";
import { Country } from "./pages/Country";
import { Contact } from "./pages/Contact";
import { Errorpage } from "./pages/Errorpage";


const router = createBrowserRouter([
  {
    path:"/",
    element:<Applayout/>,
    errorElement:<Errorpage/>,
    children:[{
      
    path:"/",
    element:<Home/>
  },
  {
    path:"aboutUs",
    element:<AboutUs/>
  },
  {
    path:"country",
    element:<Country/>
  },
  {
    path:"contact",
    element:<Contact/>
  }
    ]


  
}])

const App = () =>{
  return(
    <RouterProvider router ={router}></RouterProvider>
  )
}

export default App;