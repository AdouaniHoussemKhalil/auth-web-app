import React from 'react';

const Sidebar = () => {
  return (
    <aside className="bg-gray-800 text-white w-60 h-screen fixed top-0 left-0 pt-20">
      <div className="flex flex-col space-y-6 p-4">
        <a href="#" className="hover:bg-gray-700 p-2 rounded">Dashboard</a>
        <a href="#" className="hover:bg-gray-700 p-2 rounded">Profil</a>
        <a href="#" className="hover:bg-gray-700 p-2 rounded">Paramètres</a>
        <a href="#" className="hover:bg-gray-700 p-2 rounded">Déconnexion</a>
      </div>
    </aside>
  );
};

export default Sidebar;
