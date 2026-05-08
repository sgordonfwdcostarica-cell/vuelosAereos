import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FaPlane, FaPlus, FaEdit, FaTrashAlt, FaCircleNotch, FaCalendarAlt, FaMapMarkerAlt, FaHashtag, FaDollarSign, FaUsers } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const ManageFlights = () => {
  const [flights, setFlights] = useState([]);
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFlight, setEditingFlight] = useState(null);
  const [formData, setFormData] = useState({
    numero_vuelo: '',
    origenId: '',
    destinoId: '',
    fecha_salida: '',
    precio: '',
    asientos_disponibles: 100
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [v, a] = await Promise.all([
        api.get('/vuelos'),
        api.get('/aeropuertos')
      ]);
      setFlights(v.data);
      setAirports(a.data);
    } catch (error) {
      toast.error('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (flight = null) => {
    if (flight) {
      setEditingFlight(flight);
      setFormData({
        numero_vuelo: flight.numero_vuelo,
        origenId: flight.origenId,
        destinoId: flight.destinoId,
        fecha_salida: flight.fecha_salida.split('.')[0],
        precio: flight.precio,
        asientos_disponibles: flight.asientos_disponibles
      });
    } else {
      setEditingFlight(null);
      setFormData({
        numero_vuelo: '',
        origenId: '',
        destinoId: '',
        fecha_salida: '',
        precio: '',
        asientos_disponibles: 100
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFlight) {
        await api.put(`/vuelos/editar/${editingFlight.id}`, formData);
        toast.success('Vuelo actualizado');
      } else {
        await api.post('/vuelos/crear', formData);
        toast.success('Vuelo creado');
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      toast.error('Error al guardar vuelo');
    }
  };

  const deleteFlight = async (id) => {
    const result = await Swal.fire({
      title: '¿Eliminar Vuelo?',
      text: 'Esta acción eliminará permanentemente el vuelo.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'Sí, eliminar',
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/vuelos/eliminar/${id}`);
        toast.success('Vuelo eliminado');
        fetchData();
      } catch (error) {
        toast.error('Error al eliminar vuelo');
      }
    }
  };

  if (loading) return (
    <div className="flex justify-center py-40">
      <FaCircleNotch className="animate-spin text-blue-500 text-5xl" />
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in text-zinc-900 dark:text-zinc-100">
      <div className="flex justify-between items-center bg-zinc-900 p-8 rounded-3xl text-white shadow-xl">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Vuelos</h1>
          <p className="text-zinc-500 mt-1">Administra la flota activa</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl flex items-center gap-2 font-bold transition-all"
        >
          <FaPlus />
          Nuevo Vuelo
        </button>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-800">
                <th className="p-6 text-xs font-bold uppercase text-zinc-400">Vuelo</th>
                <th className="p-6 text-xs font-bold uppercase text-zinc-400">Ruta</th>
                <th className="p-6 text-xs font-bold uppercase text-zinc-400">Fecha</th>
                <th className="p-6 text-xs font-bold uppercase text-zinc-400">Precio</th>
                <th className="p-6 text-xs font-bold uppercase text-zinc-400 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {flights.map((flight) => (
                <tr key={flight.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors">
                  <td className="p-6 font-bold">{flight.numero_vuelo}</td>
                  <td className="p-6 font-semibold">{flight.origen?.codigo_iata} → {flight.destino?.codigo_iata}</td>
                  <td className="p-6 text-sm">{new Date(flight.fecha_salida).toLocaleDateString()}</td>
                  <td className="p-6 font-black text-blue-600">${flight.precio}</td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleOpenModal(flight)} className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl">
                        <FaEdit />
                      </button>
                      <button onClick={() => deleteFlight(flight.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl">
                        <FaTrashAlt />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
          <div className="glass w-full max-w-2xl rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-8">{editingFlight ? 'Editar Vuelo' : 'Crear Vuelo'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-transparent">
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaHashtag /> Vuelo</label>
                <input required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.numero_vuelo} onChange={e => setFormData({...formData, numero_vuelo: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaCalendarAlt /> Fecha</label>
                <input type="datetime-local" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.fecha_salida} onChange={e => setFormData({...formData, fecha_salida: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaMapMarkerAlt /> Origen</label>
                <select required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.origenId} onChange={e => setFormData({...formData, origenId: e.target.value})}>
                  <option value="">Seleccionar...</option>
                  {airports.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaMapMarkerAlt /> Destino</label>
                <select required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.destinoId} onChange={e => setFormData({...formData, destinoId: e.target.value})}>
                  <option value="">Seleccionar...</option>
                  {airports.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaDollarSign /> Precio</label>
                <input type="number" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.precio} onChange={e => setFormData({...formData, precio: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2 text-zinc-500"><FaUsers /> Asientos</label>
                <input type="number" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-100 border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-900" value={formData.asientos_disponibles} onChange={e => setFormData({...formData, asientos_disponibles: e.target.value})} />
              </div>
              <div className="col-span-2 flex justify-end gap-4 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-3 font-bold text-zinc-500">Cancelar</button>
                <button type="submit" className="premium-btn px-10 py-3 rounded-xl font-bold">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageFlights;
