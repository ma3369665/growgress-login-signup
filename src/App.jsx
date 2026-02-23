import { useState } from 'react'
import './App.css'
import { HeroUIProvider } from '@heroui/react';
import Signup from './pages/signup';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Authlayout from './Layouts/Authlayout';
import Signin from './pages/Signin';

function App() {
const router = createBrowserRouter([
  {path : '' , element :  <Authlayout/> ,    children:[
    {path: 'signin' , element : <Signin/>} ,
    {path : 'signup' , element : <Signup/>}
  ] }

])
  return (
    <HeroUIProvider>

    <RouterProvider router={router}/>
    </HeroUIProvider>

  );
}

export default App
