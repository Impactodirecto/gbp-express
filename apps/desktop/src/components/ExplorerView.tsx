/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ExplorerView.tsx - src/components/ExplorerView.tsx */
/* Vista de Exploración con markers mock y popup sólo al pulsar pin */

import { useResultsStore } from "../store/useResultsStore";
import React, { useState, ChangeEvent, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MAPS_API_KEY } from "../config/maps";
import GbpPopupManager from "../map/GbpPopupManager";

const ExplorerView: React.FC = () => {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  const mockBusinesses = [
    {
      name: "Restaurante Barcelona",
      lat: 41.3888,
      lng: 2.159,
      address: "Passeig de Gràcia 1, Barcelona",
      phone: "931234567",
      website: "https://restaurante.example.com",
    },
    {
      name: "Tienda de Zapatos",
      lat: 41.3876,
      lng: 2.168,
      address: "Rambla Catalunya 55, Barcelona",
      phone: "931111222",
      website: "https://zapatos.example.com",
    },
    {
      name: "Peluquería El Born",
      lat: 41.385,
      lng: 2.18,
      address: "Carrer del Comerç 22, Barcelona",
      phone: "933333444",
      website: "https://peluqueria.example.com",
    },
  ];

  const initMap = () => {
    if (!mapRef.current || mapInstance.current) return;

    mapInstance.current = new google.maps.Map(mapRef.current, {
      center: { lat: 41.3874, lng: 2.1686 },
      zoom: 13,
      disableDefaultUI: false,
    });

    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    mockBusinesses.forEach((biz) => {
      const marker = new google.maps.Marker({
        position: { lat: biz.lat, lng: biz.lng },
        map: mapInstance.current,
        title: biz.name,
      });

      marker.addListener("click", () => {
        GbpPopupManager.open({
          name: biz.name,
          address: biz.address,
          phone: biz.phone,
          website: biz.website,
        });
      });

      markersRef.current.push(marker);
    });
  };

  useEffect(() => {
    const existing = document.getElementById("google-maps-script");
    if (existing) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.id = "google-maps-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${MAPS_API_KEY}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = initMap;
    document.body.appendChild(script);
  }, []);

  const [zone, setZone] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [business, setBusiness] = useState("");

  const [showOrphans, setShowOrphans] = useState(false);
  const [showLowRating, setShowLowRating] = useState(false);
  const [showNoWeb, setShowNoWeb] = useState(false);
  const [showClients, setShowClients] = useState(false);
  const [showNativePins, setShowNativePins] = useState(false);
  const [showLowReviews, setShowLowReviews] = useState(false);

  const setResults = useResultsStore((state) => state.setResults);

  const handleInput =
    (setter: (v: string) => void) =>
    (e: ChangeEvent<HTMLInputElement>) =>
      setter(e.target.value);

  const handleSearch = () => {
    const payload = {
      zone,
      location,
      category,
      business,
      filters: {
        showOrphans,
        showLowRating,
        showNoWeb,
        showClients,
        showNativePins,
        showLowReviews,
      },
    };

    setResults([]);
    navigate("/resultados");
  };

  return (
    <div className="flex w-full h-full overflow-hidden bg-white text-white">
      {/* PANEL IZQUIERDO */}
      <div className="w-[340px] flex-shrink-0 flex flex-col min-h-0 px-4 py-4 bg-[#2C89A0]">
        <div className="flex items-center justify-between mb-6">
          <img
            src="/images/GBP-Express-logo-cuadrado.png"
            alt="Logo GBP Express"
            className="w-16 h-16 object-contain"
          />

          <button
            onClick={() => navigate("/panel")}
            className="border border-white px-3 py-1 rounded text-sm font-medium hover:bg-white hover:text-[#2C89A0] transition"
          >
            Ir al Panel
          </button>
        </div>

        <h1 className="text-lg font-bold mb-4 tracking-wide">
          Explorador de Negocios
        </h1>

        <div className="space-y-3 text-sm">
          <div>
            <label className="block font-semibold mb-1">Zona:</label>
            <input
              type="text"
              value={zone}
              onChange={handleInput(setZone)}
              className="w-full rounded-md border border-teal-300 bg-teal-900/40 px-2 py-1 text-white placeholder-cyan-100 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Ciudad / Zona / Dirección:
            </label>
            <input
              type="text"
              value={location}
              onChange={handleInput(setLocation)}
              className="w-full rounded-md border border-teal-300 bg-teal-900/40 px-2 py-1 text-white placeholder-cyan-100 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Categoría:</label>
            <input
              type="text"
              value={category}
              onChange={handleInput(setCategory)}
              className="w-full rounded-md border border-teal-300 bg-teal-900/40 px-2 py-1 text-white placeholder-cyan-100 text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Nombre:</label>
            <input
              type="text"
              value={business}
              onChange={handleInput(setBusiness)}
              className="w-full rounded-md border border-teal-300 bg-teal-900/40 px-2 py-1 text-white placeholder-cyan-100 text-xs"
            />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/50 text-xs">
          <div className="font-bold text-cyan-100 tracking-wide mb-2">
            Filtros:
          </div>

          <div className="space-y-1">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showOrphans}
                onChange={(e) => setShowOrphans(e.target.checked)}
                className="mr-2"
              />
              Fichas huérfanas
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showLowRating}
                onChange={(e) => setShowLowRating(e.target.checked)}
                className="mr-2"
              />
              Rating bajo (&lt;4)
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showNoWeb}
                onChange={(e) => setShowNoWeb(e.target.checked)}
                className="mr-2"
              />
              Sin web
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showClients}
                onChange={(e) => setShowClients(e.target.checked)}
                className="mr-2"
              />
              Mostrar clientes
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showLowReviews}
                onChange={(e) => setShowLowReviews(e.target.checked)}
                className="mr-2"
              />
              Pocas reseñas (&lt;20)
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showNativePins}
                onChange={(e) => setShowNativePins(e.target.checked)}
                className="mr-2"
              />
              Mostrar pins nativos
            </label>
          </div>
        </div>

        <div className="mt-4 space-y-2 text-xs">
          <label className="block font-semibold mb-1">Nombrar búsqueda</label>
          <input
            type="text"
            className="w-full rounded-md border bg-teal-900/40 px-2 py-1 text-white text-xs"
          />

          <div className="flex space-x-2">
            <button className="flex-1 rounded-md bg-white/10 border border-white px-2 py-1 font-semibold">
              Guardar
            </button>

            <button
              onClick={handleSearch}
              className="flex-1 rounded-md bg-white text-[#2C89A0] px-2 py-1 font-semibold"
            >
              Buscar
            </button>
          </div>

          <label className="block font-semibold mb-1">
            Recuperar búsqueda
          </label>
          <input
            type="text"
            className="w-full rounded-md border bg-teal-900/40 px-2 py-1 text-white text-xs"
          />

          <button
            onClick={() => navigate("/resultados")}
            className="w-full rounded-md bg-emerald-500 px-2 py-1 font-semibold"
          >
            Ver Resultados
          </button>
        </div>

        <div className="mt-auto text-xs text-white/80 text-center pt-6">
          GBP Express — Impacto Directo
        </div>
      </div>

      {/* PANEL DERECHO */}
      <div className="flex-1 flex flex-col min-h-0 bg-white">
        <div className="h-10 flex items-center justify-between px-4 border-b border-gray-200 bg-white text-gray-800 text-sm">
          <span className="font-semibold">Vista del mapa</span>
          <span className="text-xs text-gray-500">Google Maps API</span>
        </div>

        <div className="flex-1 min-h-0 p-4 bg-gray-100">
          <div className="w-full h-full border-2 border-[#2C89A0] rounded-xl overflow-hidden shadow-md">
            <div
              ref={mapRef}
              id="map"
              className="w-full h-full rounded-xl"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorerView;
