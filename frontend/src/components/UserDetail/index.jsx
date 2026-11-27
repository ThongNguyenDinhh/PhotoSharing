/**
import React from "react";
import { Typography, Button } from "@mui/material";

import "./styles.css";
import { Link, useParams } from "react-router-dom";
import models from "../../modelData/models";
/**
 * Define UserDetail, a React component of Project 4.
 
function UserDetail() {
  const { userId } = useParams();
  const user = models.userModel(userId);
  if (!user) {
    return <p>User not found!</p>;
  }
  return (
    <div>
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>
      <p>Location: {user.location}</p>
      <p>Occupation: {user.occupation}</p>
      <p>Description: {user.description}</p>
      <Button variant="contained" component={Link} to={`/photos/${userId}`}>
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;
*/

import React, { useEffect, useState } from "react";
import { Typography, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetchModel(`/api/user/${userId}`)
      .then((data) => setUser(data))
      .catch((error) => {
        console.error("Error loading user:", error);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return <Typography>Loading user...</Typography>;
  }

  if (!user || !user._id) {
    return <Typography>User not found!</Typography>;
  }

  return (
    <div>
      <Typography variant="h5">
        {[user.first_name, user.last_name].filter(Boolean).join(" ")}
      </Typography>

      <p>Location: {user.location}</p>
      <p>Occupation: {user.occupation}</p>
      <p>Description: {user.description}</p>

      <Button
        variant="contained"
        component={Link}
        to={`/photos/${userId}`}
      >
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;
