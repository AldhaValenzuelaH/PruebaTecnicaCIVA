import './App.css'
import { Routes, Route } from "react-router-dom";
import BusTable from "./BusTable";
import BusDetail from "./BusDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BusTable />} />
      <Route path="/bus/:id" element={<BusDetail />} />
    </Routes>
  );
}

export default App;
