import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./routes/Home.tsx";
import { Mockups } from "./routes/Mockups.tsx";
import { Proposal } from "./routes/Proposal.tsx";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proposal/:ref" element={<Proposal />} />
      <Route path="/proposal/:ref/mockups" element={<Mockups />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
