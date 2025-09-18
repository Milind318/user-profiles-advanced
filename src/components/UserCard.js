import React from "react";
import { Card, Button } from "antd";

function UserCard({ user, onEdit }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      cover={
        <img
          alt={user.username}
          src={avatarUrl}
          style={{ height: "200px", objectFit: "contain" }}
        />
      }
      actions={[
        <Button type="primary" onClick={() => onEdit(user)}>
          Edit
        </Button>,
      ]}
    >
      <Card.Meta
        title={user.name}
        description={
          <>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </p>
            <p>
              <strong>Address:</strong> {user.address.street},{" "}
              {user.address.city}
            </p>
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
          </>
        }
      />
    </Card>
  );
}

export default UserCard;
