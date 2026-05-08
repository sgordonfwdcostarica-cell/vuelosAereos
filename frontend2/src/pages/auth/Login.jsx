import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FaPlane, FaLock, FaEnvelope, FaSignInAlt, FaCircleNotch } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('¡Bienvenido de nuevo!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.mensaje || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 animate-fade-in">
      <div className="glass p-8 rounded-[2.5rem] airline-shadow border-white/20">
        <div className="flex flex-col items-center mb-8">
          <div className="p-5 airline-gradient text-white rounded-[2rem] mb-6 shadow-xl shadow-blue-600/20">
            <FaPlane className="-rotate-45 text-4xl" />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Bienvenido</h1>
          <p className="text-zinc-500 mt-2 font-medium">Su viaje premium comienza aquí</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Correo Electrónico</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="email"
                className="pl-10 w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Contraseña</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="password"
                className="pl-10 w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full premium-btn py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <FaCircleNotch className="animate-spin" /> : (
              <>
                <FaSignInAlt />
                Acceder
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-zinc-500">
          ¿No tienes una cuenta?{' '}
          <Link to="/register" className="text-blue-500 font-semibold hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

