import { Routes, Route } from "react-router-dom";

import NavBar from "./NavBar.jsx";
import Home from "./Home.jsx";
import Events from "./Events.jsx";
import EventDetail from "./EventDetail.jsx";
import Register from "./Register.jsx";
import Confirmation from "./Confirmation.jsx";

function App() {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/register" element={<Register />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </div>
  );
}

export default App;