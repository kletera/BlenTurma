// import { useState } from 'react'
import { createBrowserRouter, RouterProvider,Outlet } from 'react-router-dom'
import TopNavbar from './layouts/TopNavbar'
import Footer from './layouts/Footer'
import HeaderSide from './layouts/HeaderSide'
import Accueil from './pages/Accueil'
import PageError from './pages/PageError'
import Connexion from './pages/Connexion'

const router=createBrowserRouter([
  {
    path:'/',
    element:<Root/>,
    errorElement:<PageError/>,
    children:[
      {
        path:'',
        element:<Accueil/>
      },
      {
        path:'/connexion',
        element:<Connexion/>
      },
      {
        path:'/inscription',
        element:""
      }
    ]
  },
])

function Root(){
  return (
    <div className='notConnect'>
      <TopNavbar></TopNavbar>
        <Outlet/>
      <Footer></Footer>
    </div>
  );
}

function App() {
 return <>
    <RouterProvider router={router}/>
 </>
 
}

export default App
