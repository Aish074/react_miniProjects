import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/* 

function Layout() {
  return (
    <>
      <Navbar />   /* shows on every page */
      <Outlet />   /* Home / About / Contact renders here */
      <Footer />   /* shows on every page */
    </>
  )
}

How to create a router ?
2 ways -

const router = createBrowserRouter([
  {
     path: '/',
     element: <Layout/>
     children: [
         {
            path: "";
            element: <Home />
          },
         {
          path: "about"
          element: <About />
         }
          {
           path: "contact"
           element: <Contact />
          }
     ]
  }
])

  // Layout is the parent route — wraps all pages
  // It contains shared UI like Navbar and Footer

const router = createBrowserRouter(
createRoutesFromElements(
  <Route path='/' element= {<Layout />} >
  <Route path =' ' element={<Home />} />
    <Route path ='about' element={<About />} />       loads About component when URL is "/about"
    <Route path ='contact' element={<Contact />} />
  

  )

)



*/