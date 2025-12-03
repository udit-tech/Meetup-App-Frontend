import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import EventDetails from './pages/EventDetails.jsx'

const router = createBrowserRouter([
  {

    path :"/",
    element : <App/>

  },
  {
    path : "/events/:uID",
    element : <EventDetails/>

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
