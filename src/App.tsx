import { useState } from 'react'
import { createBrowserRouter, RouterProvider,Outlet } from 'react-router-dom'
import HeaderBase from './layouts/HeaderBase.jsx'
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
    <footer>
      
    </footer>
  </>
}

function App() {
 return <>
    <RouterProvider router={router}/>
 </>
 
}

export default App
