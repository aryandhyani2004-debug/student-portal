"use client";

import React, { useState } from "react";
import Profile from "./components/Profile";
import Timetable from "./components/Timetable";
import Attendance from "./components/Attendance";
import BookSearch from "./components/BookSearch";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const DEFAULT_USER = {
  rollno: "2025001",
  password: "student123",
  name: "John Doe",
  image: "https://randomuser.me/api/portraits/men/32.jpg",
  parent: "9876543210",
  address: "123 Main St, City, Country",
};

export default function Home() {
  const [user, setUser] = useState(DEFAULT_USER);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ rollno: "", password: "" });
  const [tab, setTab] = useState(0);

  function handleLogin(e) {
    e.preventDefault();
    if (
      loginForm.rollno === DEFAULT_USER.rollno &&
      loginForm.password === DEFAULT_USER.password
    ) {
      setLoggedIn(true);
    } else {
      alert("Invalid roll number or password");
    }
  }

  function handleLogout() {
    setLoggedIn(false);
    setLoginForm({ rollno: "", password: "" });
    setTab(0);
  }

  function handleProfileUpdate(newProfile) {
    setUser({ ...user, ...newProfile });
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f7fafc" }}>
      <AppBar
        position="static"
        color="default"
        elevation={1}
        sx={{ bgcolor: "white" }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            sx={{ color: "#1976d2", fontWeight: "bold" }}
          >
            Student Portal
          </Typography>
          {loggedIn && (
            <Button
              color="error"
              variant="contained"
              onClick={handleLogout}
              sx={{ ml: 2 }}
            >
              Logout
            </Button>
          )}
        </Toolbar>
        {loggedIn && (
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            indicatorColor="primary"
            textColor="primary"
            centered
            sx={{ bgcolor: "white", color: "black" }}
          >
            <Tab label="Profile" sx={{ color: "black" }} />
            <Tab label="Time Table" sx={{ color: "black" }} />
            <Tab label="Attendance" sx={{ color: "black" }} />
            <Tab label="Books & Notes" sx={{ color: "black" }} />
          </Tabs>
        )}
      </AppBar>
      <Box
        sx={{
          maxWidth: 700,
          mx: "auto",
          mt: 6,
          bgcolor: "white",
          borderRadius: 3,
          boxShadow: 2,
          p: 4,
          color: "#222", // Make all text dark
        }}
      >
        {!loggedIn ? (
          <form
            onSubmit={handleLogin}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              alignItems: "center",
              color: "#222", // Make form text dark
            }}
          >
            <Typography
              variant="h5"
              sx={{ mb: 2, color: "#1976d2", fontWeight: "bold" }}
            >
              Login
            </Typography>
            <input
              style={{
                border: "1px solid #ccc",
                borderRadius: 6,
                padding: 10,
                width: 260,
                color: "#222",
                background: "#f3f3f3",
                fontWeight: 500,
              }}
              type="text"
              placeholder="Roll Number"
              value={loginForm.rollno}
              onChange={(e) =>
                setLoginForm({ ...loginForm, rollno: e.target.value })
              }
              required
            />
            <input
              style={{
                border: "1px solid #ccc",
                borderRadius: 6,
                padding: 10,
                width: 260,
                color: "#222",
                background: "#f3f3f3",
                fontWeight: 500,
              }}
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ px: 4, py: 1, fontWeight: "bold" }}
            >
              Login
            </Button>
          </form>
        ) : (
          <>
            {tab === 0 && (
              <Box sx={{ color: "#222" }}>
                <Profile profile={user} onUpdate={handleProfileUpdate} />
              </Box>
            )}
            {tab === 1 && (
              <Box sx={{ color: "#222" }}>
                <Timetable />
              </Box>
            )}
            {tab === 2 && (
              <Box sx={{ color: "#222" }}>
                <Attendance />
              </Box>
            )}
            {tab === 3 && (
              <Box sx={{ color: "#222" }}>
                <BookSearch />
              </Box>
            )}
          </>
        )}
      </Box>
      <Box sx={{ mt: 8, textAlign: "center", color: "#333", fontSize: 14 }}>
        &copy; 2025 Student Portal. All rights reserved.
      </Box>
    </Box>
  );
}
