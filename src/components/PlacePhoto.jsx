import React, { useState } from 'react';

export default function PlacePhoto({ photo, alt, compact = false }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (!photo) return null;

  return (
    <figure className="mb-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60">
      {imageUnavailable ? (
        <div className={`flex items-center justify-center text-xs text-slate-500 ${compact ? 'h-28' : 'h-44'}`}>
          Photo unavailable
        </div>
      ) : (
        <img
          src={photo.url}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setImageUnavailable(true)}
          className={`w-full object-cover ${compact ? 'h-28' : 'h-44'}`}
        />
      )}
      <figcaption className="px-2 py-1.5 text-[10px] leading-relaxed text-slate-400">
        Photo: <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">{photo.credit}</a>
        {' · '}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">{photo.license}</a>
      </figcaption>
    </figure>
  );
}
