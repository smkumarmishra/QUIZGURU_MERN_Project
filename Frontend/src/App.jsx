import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import MyResultPage from "./Pages/MyResultPage";

// private protected route----------

function RequireAuth({ children }) {
  const isLoggedIn = Boolean(localStorage.getItem("authToken"));
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>

      <Route path="/login" element={<Login />}></Route>

      <Route path="/signup" element={<Signup />}></Route>

      <Route
        path="/result"
        element={
          <RequireAuth>
            <MyResultPage />
          </RequireAuth>
        }
      ></Route>
    </Routes>
  );
};

export default App;
