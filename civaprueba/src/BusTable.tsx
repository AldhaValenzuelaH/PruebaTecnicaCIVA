import React, { useState, useEffect } from "react";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const itemsPerPage = 10;

const BusTable: React.FC = () => {
  const [buses, setBuses] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    fetch("http://localhost:8080/bus")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (mounted) setBuses(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        console.error("Error fetching buses:", err);
        if (mounted) setBuses([]);
      });
    return () => { mounted = false; };
  }, []);

  const totalPages = Math.max(1, Math.ceil(buses.length / itemsPerPage));
  const currentItems = buses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleView = (id: number | string) => {
    navigate(`/bus/${id}`);
  };

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-2">Sistema de Gestión de Buses</h1>
      <p className="mb-6">Administra y visualiza la flota de buses de CIVA</p>

      {/* Tabla */}
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Número de Bus</th>
              <th className="p-3 text-left">Placa</th>
              <th className="p-3 text-left">Marca</th>
              <th className="p-3 text-left">Características</th>
              <th className="p-3 text-left">Estado</th>
              <th className="p-3 text-left">Fecha de Creación</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-sm text-gray-300">
                  No hay buses para mostrar.
                </td>
              </tr>
            ) : (
              currentItems.map(bus => (
                <tr key={bus.id} className="border-b border-gray-700">
                  <td className="p-3">{bus.id ?? "-"}</td>
                  <td className="p-3">{bus.numeroBus ?? "-"}</td>
                  <td className="p-3">{bus.placa ?? "-"}</td>
                  <td className="p-3">{bus.marca}</td>
                  <td className="p-3">{bus.caracteristicas ?? "-"}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded ${bus.activo ? "bg-green-600" : "bg-red-600"}`}>
                      {bus.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="p-3">
                    {bus.fechaCreacion ? new Date(bus.fechaCreacion).toLocaleDateString() : "-"}
                  </td>
                  <td className="p-3">
                    <button
                      className="text-blue-400 hover:text-blue-200 flex items-center gap-1"
                      onClick={() => handleView(bus.id)}
                    >
                      <FaEye /> Ver
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación centrada */}
      <div className="flex justify-center items-center gap-6 mt-6">
        <button
          onClick={() => setCurrentPage(p => {
            const next = Math.max(p - 1, 1);
            return next;
          })}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span className="text-sm">
          Página {currentPage} de {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
          disabled={currentPage === totalPages}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default BusTable;
