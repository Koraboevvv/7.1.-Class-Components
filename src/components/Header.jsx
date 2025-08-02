import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  const linkClasses = ({ isActive }) =>
    isActive
      ? 'text-blue-400 underline'
      : 'hover:text-gray-300 transition';

  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
       <NavLink to={"/"} >
             <h1 className="text-xl font-bold">Class Component</h1>
       </NavLink>
        <nav className="space-x-4 text-sm">
          <NavLink to="/function" className={linkClasses}>
            Function components
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
