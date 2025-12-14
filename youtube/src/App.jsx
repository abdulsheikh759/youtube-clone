import React from 'react'
import Header from './Components/Header'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from './Components/Body'
import WatchVideo from './Components/RightSideBar/WatchVideo';
import RightPart from './Components/RightSideBar/RightPart';

const appRoute = createBrowserRouter([
  {
    path: '/',
    element: <Body />,
    children: [
      {
        path: '/',
        element: <RightPart />
      },
      {

        path: '/watch',
        element: <WatchVideo />

      }
    ]
  },

])

const App = () => {
  return (
    <div className=' max-w-[1360px] mx-auto px-2 py-1 border-2'>
      <Header />
      <RouterProvider router={appRoute} />
    </div>
  )
}

export default App