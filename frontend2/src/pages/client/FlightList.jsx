import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FaPlane, FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaCircleNotch, FaArrowRight } from 'react-icons/fa';
import { toast } from 'react-toastify';

const FlightList = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const response = await api.get('/vuelos');
      setFlights(response.data);
    } catch (error) {
      toast.error('Error al cargar los vuelos');
    } finally {
      setLoading(false);
    }
  };

  const filteredFlights = flights.filter(f => 
    f.origen?.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.destino?.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.numero_vuelo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="relative overflow-hidden rounded-[2rem] airline-shadow">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{ backgroundImage: "url('/images/hero_bg.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 p-12 md:p-20 flex flex-col md:flex-row justify-between items-center gap-8 min-h-[400px]">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight font-outfit">
              Vuela a lo más <br/>
              <span className="text-blue-400">Alto y Seguro</span>
            </h1>
            <p className="text-blue-100 text-xl font-medium">
              Experiencias de viaje premium diseñadas para tu comodidad.
            </p>
          </div>
          
          <div className="w-full md:w-auto glass p-6 rounded-3xl border-white/10">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="¿A dónde quieres ir?"
                className="pl-12 py-4 bg-white dark:bg-zinc-950 border-transparent shadow-2xl text-zinc-900 dark:text-white w-full md:w-80 rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <FaCircleNotch className="animate-spin text-blue-500 text-5xl" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFlights.length > 0 ? (
            filteredFlights.map((flight) => (
              <div key={flight.id} className="glass rounded-3xl p-6 transition-all hover:scale-[1.02] group">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600">
                    <FaPlane size={24} className="-rotate-45" />
                  </div>
                  <span className="text-2xl font-bold text-blue-500">${flight.precio}</span>
                </div>

                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Origen</p>
                    <p className="text-lg font-semibold">{flight.origen?.nombre}</p>
                    <p className="text-sm text-zinc-400">{flight.origen?.ciudad}</p>
                  </div>
                  <div className="flex-1 border-t-2 border-dashed border-zinc-200 dark:border-zinc-800 relative">
                    <FaPlane size={16} className="absolute left-1/2 -top-2 -translate-x-1/2 text-zinc-300 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Destino</p>
                    <p className="text-lg font-semibold">{flight.destino?.nombre}</p>
                    <p className="text-sm text-zinc-400">{flight.destino?.ciudad}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-zinc-500 mb-6 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt />
                    <span>{new Date(flight.fecha_salida).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    <span>{flight.numero_vuelo}</span>
                  </div>
                </div>

                <Link 
                  to={`/vuelo/${flight.id}`}
                  className="w-full premium-btn py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  Ver Detalles
                  <FaArrowRight />
                </Link>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-zinc-500 bg-zinc-100 dark:bg-zinc-900/40 rounded-3xl">
              No se encontraron vuelos que coincidan con tu búsqueda.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FlightList;

