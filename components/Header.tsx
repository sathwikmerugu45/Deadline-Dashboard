
import React from 'react';

const Header: React.FC = () => {
  return (
    <header>
      <h1 className="text-4xl sm:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
        Deadline Dashboard
      </h1>
      <p className="text-center text-gray-400 mt-2">
        Your daily deadlines, prioritized and motivated.
      </p>
    </header>
  );
};

export default Header;
