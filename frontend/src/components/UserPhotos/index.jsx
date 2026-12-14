import React, { useEffect, useState } from "react";
import { Typography, Card, CardContent, Button } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import fetchModel, { BASE_URL } from "../../lib/fetchModelData";
import "./styles.css";

function formatDate(value) {
  return new Date(value).toLocaleString("vi-VN");
}

function UserPhotos() {
  const { userId } = useParams();

  const [photos, setPhotos] = useState([]);
  const [commentText, setCommentText] = useState({});

  // Lấy ảnh của người dùng
  useEffect(() => {
    fetchModel(`/api/photo/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch((error) => console.error(error));
  }, [userId]);

  // Thêm bình luận
  async function handleComment(photoId) {
    const comment = commentText[photoId] || "";

    if (!comment.trim()) {
      return;
    }

    try {
      await fetchModel(`/commentsOfPhoto/${photoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment }),
      });

      setCommentText({
        ...commentText,
        [photoId]: "",
      });

      // Tải lại danh sách ảnh để hiển thị bình luận mới
      const data = await fetchModel(
        `/api/photo/photosOfUser/${userId}`
      );

      setPhotos(data);
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div>
      <Typography variant="h5">User Photos</Typography>

      {photos.map((photo) => (
        <Card key={photo._id} sx={{ marginBottom: 2 }}>
          <CardContent>
            <img
              src={`${BASE_URL}/images/${photo.file_name}`}
              alt={photo.file_name}
              style={{ width: "100%", maxWidth: 500 }}
            />

            <Typography>
              Date: {formatDate(photo.date_time)}
            </Typography>

            <Typography variant="h6">
              Comments:
            </Typography>

            {(photo.comments || []).map((comment) => (
              <div key={comment._id}>
                {comment.user && (
                  <Link to={`/users/${comment.user._id}`}>
                    {comment.user.first_name} {comment.user.last_name}
                  </Link>
                )}

                <Typography>{comment.comment}</Typography>

                <Typography variant="caption">
                  {formatDate(comment.date_time)}
                </Typography>

                <hr />
              </div>
            ))}

            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText[photo._id] || ""}
              onChange={(e) =>
                setCommentText({
                  ...commentText,
                  [photo._id]: e.target.value,
                })
              }
            />

            <Button
              variant="contained"
              onClick={() => handleComment(photo._id)}
            >
              Add Comment
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;