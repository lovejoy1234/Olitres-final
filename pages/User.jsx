import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Button } from "react-bootstrap";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";

const User = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("/api/users");
    setUsers(res.data);
  };

  const handleSave = async (user) => {
    if (user.UserID) {
      await axios.put(`/api/users/${user.UserID}`, user);
    } else {
      await axios.post("/api/users", user);
    }
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/users/${id}`);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container className="mt-4">
      <h2>Users</h2>
      <Button
        className="mb-3"
        onClick={() => {
          setSelectedUser(null);
          setShowModal(true);
        }}
      >
        + Add User
      </Button>
      <UserTable
        users={users}
        onEdit={(u) => {
          setSelectedUser(u);
          setShowModal(true);
        }}
        onDelete={handleDelete}
      />
      <UserModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSave}
        selectedUser={selectedUser}
      />
    </Container>
  );
};

export default User;
