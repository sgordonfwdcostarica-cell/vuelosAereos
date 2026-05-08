import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FaUsers, FaPlane, FaCalendarAlt, FaChartLine, FaCircleNotch } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    usuarios: 0,
    vuelos: 0,
    reservas: 0,
    ingresos: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [u, v, r] = await Promise.all([
        api.get('/usuarios'),
        api.get('/vuelos'),
        api.get('/reservas')
      ]);
      
      const totalIngresos = r.data.reduce((acc, current) => acc + parseFloat(current.precioFinal || 0), 0);

      setStats({
        usuarios: u.data.length,
        vuelos: v.data.length,
        reservas: r.data.length,
        ingresos: totalIngresos
      });
    } catch (error) {
      toast.error('Error al cargar estadísticas');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Total Usuarios', value: stats.usuarios, icon: FaUsers, color: 'blue' },
    { title: 'Vuelos Activos', value: stats.vuelos, icon: FaPlane, color: 'purple' },
    { title: 'Reservas Totales', value: stats.reservas, icon: FaCalendarAlt, color: 'green' },
    { title: 'Ingresos Totales', value: `$${stats.ingresos.toFixed(2)}`, icon: FaChartLine, color: 'orange' },
  ];

  if (loading) return (
    <div className="flex justify-center py-40">
      <FaCircleNotch className="animate-spin text-blue-500 text-5xl" />
    </div>
  );

  return (
    <div className="space-y-12 animate-fade-in text-zinc-900 dark:text-zinc-100">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold">Panel Administrativo</h1>
          <p className="text-zinc-500">Bienvenido de nuevo. Aquí tienes el resumen de hoy.</p>
        </div>
        <button 
          onClick={fetchStats}
          className="px-6 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors font-semibold"
        >
          Sincronizar Datos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="glass rounded-3xl p-6 border-zinc-100 dark:border-zinc-800 relative overflow-hidden group">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600 inline-flex mb-4">
              <stat.icon size={28} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-zinc-500 uppercase tracking-tight">{stat.title}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-black">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-6">Actividad Reciente</h3>
          <div className="space-y-6">
             {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800">
                  <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-600 font-bold">
                    U{i}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">Usuario {i} realizó una nueva reserva</p>
                    <p className="text-xs text-zinc-400">Hace {i * 15} minutos</p>
                  </div>
                </div>
             ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-8 bg-zinc-950 text-white relative overflow-hidden">
           <h3 className="text-xl font-bold mb-6 relative z-10">Estado del Sistema</h3>
           <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-zinc-500">
                  <span>Carga del Servidor</span>
                  <span className="text-green-500">24%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[24%]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-zinc-500">
                  <span>Base de Datos</span>
                  <span className="text-blue-500">Estable</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[100%]"></div>
                </div>
              </div>
           </div>
           <FaPlane className="absolute -bottom-10 -left-10 text-white/5 rotate-12 text-[150px]" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
