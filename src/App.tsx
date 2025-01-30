import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { Profile } from "./pages/Profile";
import Discover from "./pages/Discover";
import { BottomNav } from "./components/BottomNav";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/create" element={<div>Create Post Coming Soon</div>} />
          <Route path="/notifications" element={<div>Notifications Coming Soon</div>} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;