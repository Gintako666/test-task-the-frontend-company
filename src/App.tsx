import { Route, Routes } from "react-router";

import { DashbordPage } from "./pages/DashboardPage/DashbordPage";
import { UserPage } from "./pages/UserPage/UserPage";

function App() {
  return (
    <div className="p-6 bg-white">
      <Routes>
        <Route path="/" element={<DashbordPage />} />
        <Route path="/users/:userId" element={<UserPage />} />
      </Routes>
    </div>
  );
}

export default App;
