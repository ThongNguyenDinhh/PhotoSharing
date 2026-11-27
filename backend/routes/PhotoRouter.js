const express = require("express");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

router.get("/photosOfUser/:id", async (request, response) => {
    try{
        const photos = await Photo.find({user_id: request.params.id});
        const result = await Promise.all(
            photos.map(async (photo) => {
                const comments = await Promise.all(
                    photo.comments.map(async (comment) => {
                        const user = await User.findById(comment.user_id, "_id first_name last_name");
                        return {
                            _id: comment._id,
                            comment: comment.comment,
                            date_time: comment.date_time,
                            user: user,
                        };
                    })
                );
                return {
                    _id: photo._id,
                    user_id: photo.user_id,
                    file_name: photo.file_name,
                    date_time: photo.date_time,
                    comments: comments,
                };
            })
        );
        response.json(result);
    } catch (error){
        console.error("Photo API error:", error);
        response.status(500).send(error.message);
    }
});

module.exports = router;
