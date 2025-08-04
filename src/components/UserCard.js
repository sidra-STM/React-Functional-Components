import React from 'react';

function UserCard({ name, role }) {
  return (
    <div style={{
      border: '2px solid #ddd',
      padding: '1rem',
      margin: '1rem',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>{name}</h2>
      <p>Role: {role}</p>
    </div>
  );
}

export default UserCard;
