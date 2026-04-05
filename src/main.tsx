import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "semantic-ui-css/semantic.min.css";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./layout/MainLayout.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Users from "./pages/Users.tsx";
import UserDetail from "./pages/UserDetail.tsx";
import UserCreate from "./pages/UserCreate.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/users/new" element={<UserCreate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
