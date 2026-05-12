// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// PlaceModal.tsx - src/components/PlaceModal.tsx
// [Modal con los detalles completos del negocio obtenido desde Google Places]

import React from 'react';

interface PlaceModalProps {
  open: boolean;
  onClose: () => void;
  data: any | null;
}

const PlaceModal: React.FC<PlaceModalProps> = ({ open, onClose, data }) => {
  if (!open || !data) return null;

  const {
    name,
    formatted_address,
    formatted_phone_number,
    website,
    opening_hours,
    rating,
    user_ratings_total,
    url,
    photos,
  } = data;

  const photoUrl =
    photos?.[0]?.photo_reference
      ? `${import.meta.env.VITE_GOOGLE_PLACES_PHOTO_ENDPOINT}?key=${
          import.meta.env.VITE_GOOGLE_PLACES_API_KEY
        }&photoreference=${photos[0].photo_reference}&maxwidth=600`
      : null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded shadow-xl w-[480px] max-h-[85vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-2">{name}</h2>

        {photoUrl && (
          <img
            src={photoUrl}
            alt={name}
            className="w-full h-56 object-cover rounded mb-4"
          />
        )}

        <p className="text-sm text-gray-700">{formatted_address}</p>

        {formatted_phone_number && (
          <p className="mt-2">
            <strong>Teléfono:</strong> {formatted_phone_number}
          </p>
        )}

        {website && (
          <p className="mt-2">
            <strong>Web:</strong>{' '}
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {website}
            </a>
          </p>
        )}

        {opening_hours?.weekday_text && (
          <div className="mt-3">
            <strong>Horario:</strong>
            <ul className="text-sm mt-1">
              {opening_hours.weekday_text.map((line: string, i: number) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}

        {rating && (
          <p className="mt-3">
            <strong>Valoración:</strong> {rating} ⭐ ({user_ratings_total})
          </p>
        )}

        <div className="mt-5 flex gap-2">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 text-white py-2 text-center rounded"
            >
              Ver en Google Maps
            </a>
          )}

          <button className="flex-1 bg-green-600 text-white py-2 rounded">
            Añadir a candidatos
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-gray-300 py-2 rounded"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default PlaceModal;
