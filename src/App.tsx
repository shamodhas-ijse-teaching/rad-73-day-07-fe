import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Me from "./pages/Me"

const App = () => {
  return (
    <BrowserRouter>
      {/* <h1>Hello, Routing</h1> */}
      {/* <nav className="flex justify-evenly bg-yellow-500">
        <Link to="/">HOME</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/me">ME</Link>
      </nav> */}

      <Routes>
        <Route
          path="/"
          element={
            // layout
            <div>
              <nav className="flex justify-evenly bg-yellow-500">
                <Link to="/">HOME</Link>
                <Link to="/about">ABOUT</Link>
                <Link to="/me">ME</Link>
              </nav>
              <main>
                {/* page component load here */}
                {/* Ex: /about - Outlet to load About page component */}
                <Outlet />
              </main>

              <footer>© 2026 RAD</footer>
            </div>
          }
        >
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/me" element={<Me />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
