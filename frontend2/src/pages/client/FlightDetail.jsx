import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FaPlane, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaCircleNotch, FaArrowLeft, FaShieldAlt, FaCreditCard } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const FlightDetail = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchFlight();
  }, [id]);

  const fetchFlight = async () => {
    try {
      const response = await api.get(`/vuelos/${id}`);
      setFlight(response.data);
    } catch (error) {
      toast.error('Error al cargar detalles del vuelo');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    const result = await Swal.fire({
      title: '¿Confirmar Reserva?',
      text: `Estás por reservar el vuelo ${flight.numero_vuelo} hacia ${flight.destino.ciudad}.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Sí, reservar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      setBooking(true);
      try {
        await api.post('/reservas/crear', {
          usuarioId: user.id,
          vueloId: flight.id,
          asiento: `A-${Math.floor(Math.random() * 30) + 1}`,
          precioFinal: flight.precio
        });
        
        await Swal.fire({
          title: '¡Reserva Exitosa!',
          text: 'Tu vuelo ha sido reservado correctamente.',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
        
        navigate('/mis-reservas');
      } catch (error) {
        toast.error(error.response?.data?.mensaje || 'Error al procesar la reserva');
      } finally {
        setBooking(false);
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
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <FaArrowLeft size={20} />
        <span>Volver a la lista</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass rounded-3xl p-8">
            <div className="flex justify-between items-center mb-8 pb-8 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl text-blue-600">
                  <FaPlane className="text-4xl -rotate-45" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{flight.numero_vuelo}</h1>
                  <p className="text-zinc-500">Operado por VuelosAéreos Premium</p>
                </div>
              </div>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-600 px-4 py-2 rounded-full text-sm font-bold">
                Disponible
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div className="flex-1 text-center md:text-left">
                <p className="text-4xl font-black mb-2">{flight.origen.codigo_iata}</p>
                <p className="text-xl font-semibold">{flight.origen.nombre}</p>
                <p className="text-zinc-500">{flight.origen.ciudad}</p>
              </div>
              
              <div className="flex flex-col items-center gap-2 flex-1">
                <p className="text-sm font-bold text-blue-600 uppercase">Directo</p>
                <div className="w-full flex items-center gap-2">
                  <div className="h-0.5 flex-1 bg-zinc-200 dark:bg-zinc-800"></div>
                  <FaPlane className="text-blue-500 rotate-90" />
                  <div className="h-0.5 flex-1 bg-zinc-200 dark:bg-zinc-800"></div>
                </div>
              </div>

              <div className="flex-1 text-center md:text-right">
                <p className="text-4xl font-black mb-2">{flight.destino.codigo_iata}</p>
                <p className="text-xl font-semibold">{flight.destino.nombre}</p>
                <p className="text-zinc-500">{flight.destino.ciudad}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-zinc-400">
                  <FaCalendarAlt />
                  <span className="text-sm font-medium">Fecha</span>
                </div>
                <p className="font-semibold">{new Date(flight.fecha_salida).toLocaleDateString()}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-zinc-400">
                  <FaClock />
                  <span className="text-sm font-medium">Hora</span>
                </div>
                <p className="font-semibold">{new Date(flight.fecha_salida).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-zinc-400">
                  <FaMapMarkerAlt />
                  <span className="text-sm font-medium">Puerta</span>
                </div>
                <p className="font-semibold">Gate 12</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 bg-zinc-900 text-white overflow-hidden relative">
             <div className="relative z-10">
               <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                 <FaShieldAlt className="text-green-400" />
                 Beneficios Premium Incluidos
               </h3>
               <ul className="space-y-3 text-zinc-400">
                 <li className="flex items-center gap-2">✓ Selección de asiento gratuita</li>
                 <li className="flex items-center gap-2">✓ Seguro de viaje Flexi-Fly</li>
                 <li className="flex items-center gap-2">✓ Catering gourmet a bordo</li>
                 <li className="flex items-center gap-2">✓ Maleta de mano + Bodega (23kg)</li>
               </ul>
             </div>
             <FaPlane className="absolute -bottom-10 -right-10 text-white/5 -rotate-45 text-[150px]" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-8 sticky top-24 border-blue-500/20">
            <h3 className="text-xl font-bold mb-6">Resumen de Pago</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-zinc-500">Tarifa Base</span>
                <span>${(flight.precio * 0.8).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Impuestos y Tasas</span>
                <span>${(flight.precio * 0.2).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-end">
                <span className="text-lg font-bold">Total</span>
                <span className="text-3xl font-black text-blue-600">${flight.precio}</span>
              </div>
            </div>

            <button
              onClick={handleBooking}
              disabled={booking}
              className="premium-btn w-full py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-500/30"
            >
              {booking ? <FaCircleNotch className="animate-spin" /> : (
                <>
                  <FaCreditCard />
                  Confirmar Reserva
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetail;

