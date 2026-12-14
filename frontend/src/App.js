import "./App.css";

import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useNavigate,
} from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";

import fetchModel from "./lib/fetchModelData";

function AppContent() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [photoRefresh, setPhotoRefresh] = useState(0);

  const navigate = useNavigate();

  // Kiểm tra người dùng đã đăng nhập chưa
  useEffect(() => {
    fetchModel("/admin/me")
      .then((data) => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // Sau khi đăng nhập
  function handleLogin(user) {
    setUser(user);
    navigate("/users/" + user._id);
  }

  // Đăng xuất
  async function handleLogout() {
    try {
      await fetchModel("/admin/logout", {
        method: "POST",
      });

      setUser(null);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  }

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TopBar
          user={user}
          onLogout={handleLogout}
          onPhotoAdded={() => setPhotoRefresh((value) => value + 1)}
        />
      </Grid>

      <div className="main-topbar-buffer" />

      {user ? (
        <>
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList />
            </Paper>
          </Grid>

          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                <Route
                  path="/users/:userId"
                  element={<UserDetail />}
                />

                <Route
                  path="/photos/:userId"
                  element={<UserPhotos key={photoRefresh} />}
                />

                <Route
                  path="/"
                  element={
                    <Navigate to={"/users/" + user._id} replace />
                  }
                />

                <Route
                  path="*"
                  element={
                    <Navigate to={"/users/" + user._id} replace />
                  }
                />
              </Routes>
            </Paper>
          </Grid>
        </>
      ) : (
        <Grid item xs={12}>
          <Paper className="main-grid-item">
            <LoginRegister onLogin={handleLogin} />
          </Paper>
        </Grid>
      )}
    </Grid>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;