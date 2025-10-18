import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
// import { lazy, Suspense } from 'react'
// import Lottiehandel from './common/lottie'
import Port from "./pages/Port"

// const Layout=lazy(()=> import('./common/Layout/Layout'))
// const Home=lazy(()=> import('./pages/Home/Home'))
// const Port=lazy(()=> import('./pages/Port'))



function App() {
  
  const router=createBrowserRouter([
        {
          path:"/",
          element:<Port/>
        }
  ])
  return <RouterProvider router={router}/>
    
  
}

export default App