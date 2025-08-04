import React from 'react';
import Header from './components/Header';
import UserCard from './components/UserCard';

function App() {
  return (
    <div>
      <Header />
      <UserCard name="Sidra Tul Muntaha" role="Frontend Developer Intern" />
      <UserCard name="Muskan Riaz" role="Backend Developer" />
      <UserCard name="Wajiha Nasir" role="Fullstack Developer" />
    </div>
  );
}

export default App;
