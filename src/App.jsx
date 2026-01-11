import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdmissionPage from "./pages/AdmissionPage";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">
        SchoolEasy Frontend Running ✅
      </h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/admission/:schoolCode"
          element={<AdmissionPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
