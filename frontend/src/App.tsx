import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import PageLayout from "./components/PageLayout";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Stocks from "./pages/Stocks";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";
import { api } from "./lib/api";
import axios from "axios";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

export function App() {
  const { setUser, setChecking, setSessionError, checking } = useAuthStore();

  useEffect(() => {
    if (!checking) return;
    async function checkSession() {
      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          setUser(null);
        } else {
          setSessionError("Could not check your session. Try again.");
        }
      } finally {
        setChecking(false);
      }
    }

    checkSession();
  }, [setUser, setChecking, setSessionError]);

  return (
    <>
      <BrowserRouter useTransitions={false}>
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/auth/signin" element={<SignIn />} />
            <Route path="/auth/signup" element={<SignUp />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/stocks"
              element={
                <ProtectedRoute>
                  <Stocks />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
