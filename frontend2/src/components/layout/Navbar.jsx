import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaPlane, FaUser, FaSignOutAlt, FaHistory, FaThLarge } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-[100] py-4 transition-all border-b border-white/10 mb-8">
      <div className="container flex justify-between items-center mx-auto px-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-black text-blue-600 dark:text-blue-400 font-outfit tracking-tighter">
          <div className="p-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/30">
            <FaPlane className="-rotate-45" />
          </div>
          <span>AERO<span className="text-zinc-400 dark:text-zinc-600">VUELOS</span></span>
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              {isAdmin ? (
                <>
                  <Link to="/admin" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <FaThLarge /> Dashboard
                  </Link>
                  <Link to="/admin/vuelos" className="hover:text-blue-500 transition-colors">Gestionar</Link>
                </>
              ) : (
                <>
                  <Link to="/" className="hover:text-blue-500 transition-colors">Vuelos</Link>
                  <Link to="/mis-reservas" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <FaHistory /> Mis Reservas
                  </Link>
                </>
              )}
              
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <FaUser className="text-zinc-500" />
                  <span className="font-medium">{user.nombre || user.email}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors flex items-center gap-1"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            </>
          ) : (
            <div className="flex gap-4 font-semibold uppercase text-xs tracking-widest">
              <Link to="/login" className="px-4 py-2 hover:text-blue-600 transition-colors">Iniciar Sesión</Link>
              <Link to="/register" className="bg-blue-600 text-white px-6 py-2 rounded-xl shadow-lg shadow-blue-500/20">Registrarse</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};



export default Navbar;

