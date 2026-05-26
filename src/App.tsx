import { BrowserRouter, Routes, Route } from "react-router-dom";
import TimedProgressBar from "./Components/Home/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TimedProgressBar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
