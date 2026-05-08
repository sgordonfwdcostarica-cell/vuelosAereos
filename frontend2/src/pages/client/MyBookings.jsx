import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FaPlane, FaCalendarAlt, FaMapMarkerAlt, FaCircleNotch, FaTrashAlt, FaTag, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get(`/reservas/usuario/${user.id}`);
      setBookings(response.data);
    } catch (error) {
      toast.error('Error al cargar tus reservas');
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    const result = await Swal.fire({
      title: '¿Cancelar Reserva?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'Mantener reserva'
    });

    if (result.isConfirmed) {
      try {
        await api.put(`/reservas/cancelar/${id}`);
        setBookings(bookings.filter(b => b.id !== id));
        toast.success('Reserva cancelada');
      } catch (error) {
        toast.error('Error al cancelar la reserva');
      }
    }
  };

  if (loading) return (
    <div className="flex justify-center py-40">
      <FaCircleNotch className="animate-spin text-blue-500 text-5xl" />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <h1 className="text-4xl font-bold">Mis Reservas</h1>
          <p className="text-zinc-500 mt-1">Gestiona tus próximos viajes y consultas tu historial</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-6 py-3 rounded-2xl flex items-center gap-2 font-bold">
          <FaPlane className="-rotate-45" />
          {bookings.length} {bookings.length === 1 ? 'Viaje' : 'Viajes'}
        </div>
      </div>

      <div className="space-y-6">
        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div key={booking.id} className="glass rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <FaPlane className="text-9xl -rotate-45" />
              </div>
              
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl">
                    {booking.vuelo?.origen?.codigo_iata}
                  </div>
                  <div className="h-px w-8 bg-zinc-200 dark:bg-zinc-800"></div>
                  <div className="h-12 w-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center font-bold text-xl">
                    {booking.vuelo?.destino?.codigo_iata}
                  </div>
                  <span className="ml-4 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <FaCheckCircle /> Confirmado
                  </span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Vuelo</p>
                    <p className="font-semibold">{booking.vuelo?.numero_vuelo}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Asiento</p>
                    <p className="font-semibold">{booking.asiento}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-400 font-bold uppercase">Salida</p>
                    <p className="font-semibold">{new Date(booking.vuelo?.fecha_salida).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-zinc-100 dark:border-zinc-800 pt-6 md:pt-0 md:pl-8 min-w-[150px]">
                <div className="text-right">
                  <p className="text-xs text-zinc-400 font-bold uppercase">Total Pagado</p>
                  <p className="text-2xl font-black text-blue-600">${booking.precioFinal}</p>
                </div>
                <button
                  onClick={() => cancelBooking(booking.id)}
                  className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-colors flex items-center gap-2 font-semibold"
                >
                  <FaTrashAlt />
                  <span className="md:hidden lg:inline">Cancelar</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-24 glass rounded-3xl">
            <FaPlane className="mx-auto text-zinc-200 mb-6 text-6xl" />
            <h3 className="text-2xl font-bold mb-2">No tienes reservas activas</h3>
            <p className="text-zinc-500 mb-8">¿Qué esperas para planear tu próxima aventura?</p>
            <Link to="/" className="premium-btn px-8 py-3 rounded-xl font-bold inline-block">Buscar Vuelos</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;

