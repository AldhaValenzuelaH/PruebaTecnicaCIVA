import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BusDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bus, setBus] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    let mounted = true;
    fetch(`http://localhost:8080/bus/${id}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => { if (mounted) setBus(data); })
      .catch(err => {
        console.error("Error fetching bus detail:", err);
        if (mounted) setBus(null);
      })
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className="p-6 text-white">Cargando...</div>;
  if (!bus) return <div className="p-6 text-white">No se encontró el bus.</div>;

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
      >
        ← Volver
      </button>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center text-yellow-400">
          🚌 Detalle del Bus #{bus.id}
        </h1>

        <div className="space-y-2 text-sm">
          <p><b>Número:</b> {bus.numeroBus ?? "-"}</p>
          <p><b>Placa:</b> {bus.placa ?? "-"}</p>
          <p><b>Marca:</b> {bus.marca?.nombre ?? "-"}</p>
          <p><b>Características:</b> {bus.caracteristicas ?? "-"}</p>
          <p><b>Estado:</b>{" "}
            <span className={`px-2 py-1 rounded ${bus.activo ? "bg-green-600" : "bg-red-600"}`}>
              {bus.activo ? "Activo" : "Inactivo"}
            </span>
          </p>
          <p><b>Fecha de creación:</b> {bus.fechaCreacion ? new Date(bus.fechaCreacion).toLocaleString() : "-"}</p>
        </div>
      </div>
    </div>
  );
};

export default BusDetail;
