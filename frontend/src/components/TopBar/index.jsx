import React, { useRef } from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

import fetchModel from "../../lib/fetchModelData";

function TopBar({ user, onLogout, onPhotoAdded }) {
  const fileInput = useRef(null);
  const navigate = useNavigate();

  // Tải ảnh lên backend
  async function handleUpload(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
      await fetchModel("/photos/new", {
        method: "POST",
        body: formData,
      });

      onPhotoAdded();
      navigate("/photos/" + user._id);
    } catch (error) {
      alert(error.message);
    }

    event.target.value = "";
  }

  return (
    <AppBar position="absolute">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">
          Nguyễn Đình Thông-B23DCAT289
        </Typography>

        {user ? (
          <>
            <Typography>Hi {user.first_name}</Typography>

            <Button
              color="inherit"
              onClick={() => fileInput.current.click()}
            >
              Add Photo
            </Button>

            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              hidden
              onChange={handleUpload}
            />

            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </>
        ) : (
          <Typography>Please Login</Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;