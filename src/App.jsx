import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UserDetails from "./pages/UserDetail";
import UserProvider from "./context/UserContext";
import ThemeProvider from "./context/ThemeContext";
import "./App.css"

function App() {
  return (
    <ThemeProvider>
      <UserProvider>

        <BrowserRouter>

          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/user/:id" element={<UserDetails />} />
          </Routes>

        </BrowserRouter>

      </UserProvider>
    </ThemeProvider>
  );
}

export default App;