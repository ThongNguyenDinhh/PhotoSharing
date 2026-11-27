const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.get("/list", async (request, response) => {
  try{
    const users = await User.find({}, "_id first_name last_name");
    response.json(users);
  } catch (error){
    response.status(500).send(error);
  }
});

router.get("/:id", async (request, response) => {
   try{
    const user = await User.findById(request.params.id, "_id first_name last_name location description occupation");
    if(!user){
        return response.status(400).send("User not found");
    }
    response.json(user);
   } catch (error){
    response.status(400).send("Invalid user id");
   }
});

module.exports = router;