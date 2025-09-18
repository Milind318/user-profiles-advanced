import React, { useEffect, useState } from "react";
import { Row, Col, Spin, Typography, Modal } from "antd";
import UserCard from "./components/UserCard";
import EditUserForm from "./components/EditUserForm";
import "./App.css";

const { Title } = Typography;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  // Open modal with selected user
  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  // Save updated user
  const handleSave = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setIsModalOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="container">
      <Title level={2} style={{ textAlign: "center", margin: "20px 0" }}>
        User Profiles (Advanced)
      </Title>

      {loading ? (
        <div className="spinner-container">
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <UserCard user={user} onEdit={handleEdit} />
            </Col>
          ))}
        </Row>
      )}

      {/* Modal for editing */}
      <Modal
        open={isModalOpen}
        footer={null}
        onCancel={() => setIsModalOpen(false)}
        destroyOnClose
        title="Edit User"
      >
        {editingUser && (
          <EditUserForm user={editingUser} onSave={handleSave} />
        )}
      </Modal>
    </div>
  );
}

export default App;
