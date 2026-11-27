/**
import React from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";

/**
 * Define UserList, a React component of Project 4.
 
function UserList() {
  const users = models.userListModel();
  return (
    <div>
      <Typography variant="h6">Users</Typography>
      <List>
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem>
              <Link to={`/users/${user._id}`}>
                {user.first_name} {user.last_name}
              </Link>
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
*/

import React, { useEffect, useState } from "react";
import {
  Divider,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("/api/user/list")
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error loading users:", error));
  }, []);

  return (
    <div>
      <Typography variant="h6">Users</Typography>
      <List>
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem>
              <Link to={`/users/${user._id}`}>
                {[user.first_name, user.last_name]
                  .filter(Boolean)
                  .join(" ")}
              </Link>
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
