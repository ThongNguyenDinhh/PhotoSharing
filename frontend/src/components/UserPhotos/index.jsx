/**
import React from "react";
import { Typography, Card, CardContent } from "@mui/material";

import "./styles.css";
import { Link, useParams } from "react-router-dom";
import models from "../../modelData/models";
/**
 * Define UserPhotos, a React component of Project 4.
 
function formatDate(value){
  const date = new Date(
    value.replace(" ", "T").replace(/T(\d):/, "T0$1")
  );
  return date.toLocaleDateString("vi-VN");
}

function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);
  return (
    <div>
      <Typography variant="h5">User Photos</Typography>
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ marginBottom: 2 }}>
          <CardContent>
            <img
              src={`/images/${photo.file_name}`}
              alt={photo.file_name}
              style={{ width: "100%", maxWidth: 500 }}
            />
            <p>Date: {formatDate(photo.date_time)}</p>
            <Typography variant="h6">
              Comments:
            </Typography>
            {(photo.comments || []).map((comment) => (
              <div key={comment._id}>
                <Link to={`/users/${comment.user._id}`}>
                  {comment.user.first_name} {comment.user.last_name}
                  </Link>
                  <p>{formatDate(comment.date_time)}</p>
                  <p>{comment.comment}</p>
                  <hr />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
*/

import React, { useEffect, useState } from "react";
import { Typography, Card, CardContent } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function formatDate(value) {
  return new Date(value).toLocaleDateString("vi-VN");
}

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  useEffect(() => {
    fetchModel(`/api/photo/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch((error) => console.error(error));
  }, [userId]);
  return (
    <div>
      <Typography variant="h5">User Photos</Typography>
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ marginBottom: 2 }}>
          <CardContent>
            <img
              src={`/images/${photo.file_name}`}
              alt={photo.file_name}
              style={{ width: "100%", maxWidth: 500 }}
            />
            <Typography>Date: {formatDate(photo.date_time)}</Typography>
            <Typography variant="h6">Comments:</Typography>
            {photo.comments.map((comment) => (
              <div key={comment._id}>
                <Link to={`/users/${comment.user._id}`}>
                  {[comment.user.first_name, comment.user.last_name]
                    .filter(Boolean)
                    .join(" ")}
                </Link>
                <Typography>{comment.comment}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatDate(comment.date_time)}
                </Typography>
                <hr />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
