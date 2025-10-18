import { Route, Routes } from "react-router-dom";
import NavBar from "./Navbar";
import Signup from "./route/Signup";
import Login from "./route/Login";
function App() {
  return (
    <Routes>
      <Route path='/' element={<NavBar />}></Route>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
