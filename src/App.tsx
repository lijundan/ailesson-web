import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import TutorialList from "./pages/TutorialList";
import TutorialDetail from "./pages/TutorialDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tutorials/:categoryId" element={<TutorialList />} />
          <Route path="post/:id" element={<TutorialDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
