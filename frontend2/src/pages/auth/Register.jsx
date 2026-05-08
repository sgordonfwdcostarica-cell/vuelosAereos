import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FaUserPlus, FaUser, FaLock, FaEnvelope, FaPhone, FaCircleNotch } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    telefono: '',
    rol: 'cliente'
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData);
      toast.success('Cuenta creada con éxito. ¡Inicia sesión!');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.mensaje || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      <div className="glass p-8 rounded-3xl airline-shadow">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-4 text-blue-600">
            <FaUserPlus size={40} />
          </div>
          <h1 className="text-3xl font-bold">Crear Cuenta</h1>
          <p className="text-zinc-500 mt-2">Únete a VuelosAéreos hoy</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Nombre Completo</label>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                name="nombre"
                className="w-full pl-10 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Juan Pérez"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Correo Electrónico</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                name="email"
                type="email"
                className="w-full pl-10 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="ejemplo@correo.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Teléfono</label>
            <div className="relative">
              <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                name="telefono"
                className="w-full pl-10 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="+54 11 1234 5678"
                value={formData.telefono}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Contraseña</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                name="password"
                type="password"
                className="w-full pl-10 px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full premium-btn py-4 mt-6 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            {loading ? <FaCircleNotch className="animate-spin" /> : 'Registrarse'}
          </button>
        </form>

        <p className="mt-8 text-center text-zinc-500">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="text-blue-500 font-semibold hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

