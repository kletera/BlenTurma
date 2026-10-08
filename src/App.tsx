// import { useState } from 'react'
import { createBrowserRouter, RouterProvider,Outlet } from 'react-router-dom'
import HeaderBase from './layouts/HeaderBase'
import Footer from './layouts/Footer'
import Accueil from './pages/Accueil'
import PageError from './pages/PageError'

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
    ]
  }
])

function Root(){
  return <>
    <HeaderBase></HeaderBase>
    <main>
      <Outlet/>
    </main>
    <Footer></Footer>
  </>
}

function App() {
 return <>
    <RouterProvider router={router}/>
 </>
 
}

export default App
