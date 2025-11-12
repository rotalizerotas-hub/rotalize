'use client';

import { useState, useCallback, useEffect } from 'react';
import Map, { NavigationControl, GeolocateControl, ScaleControl, Marker } from 'react-map-gl';
import { PinEstabelecimento } from './PinEstabelecimento';
import type { Estabelecimento } from '@/lib/types/estabelecimentos';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapaRotalizeProps {
  estabelecimentos: Estabelecimento[];
  onEstabelecimentoClick?: (estabelecimento: Estabelecimento) => void;
  localizacaoUsuario?: { latitude: number; longitude: number } | null;
}

export function MapaRotalize({ 
  estabelecimentos, 
  onEstabelecimentoClick,
  localizacaoUsuario 
}: MapaRotalizeProps) {
  const [viewState, setViewState] = useState({
    longitude: localizacaoUsuario?.longitude || -46.6333, // São Paulo (padrão)
    latitude: localizacaoUsuario?.latitude || -23.5505,
    zoom: 12,
  });

  // Atualizar viewState quando localização do usuário mudar
  useEffect(() => {
    if (localizacaoUsuario) {
      setViewState((prev) => ({
        ...prev,
        longitude: localizacaoUsuario.longitude,
        latitude: localizacaoUsuario.latitude,
        zoom: 13,
      }));
    }
  }, [localizacaoUsuario]);

  const handleEstabelecimentoClick = useCallback(
    (estabelecimento: Estabelecimento) => {
      // Centraliza no estabelecimento clicado
      setViewState({
        longitude: estabelecimento.longitude,
        latitude: estabelecimento.latitude,
        zoom: 15,
      });
      onEstabelecimentoClick?.(estabelecimento);
    },
    [onEstabelecimentoClick]
  );

  return (
    <div className="absolute inset-0 w-full h-full">
      <Map
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
      >
        {/* Controles de navegação */}
        <NavigationControl position="top-right" />
        <GeolocateControl
          position="top-right"
          trackUserLocation
          showUserHeading
        />
        <ScaleControl position="bottom-left" />

        {/* Marcador da localização do usuário */}
        {localizacaoUsuario && (
          <Marker
            longitude={localizacaoUsuario.longitude}
            latitude={localizacaoUsuario.latitude}
            anchor="center"
          >
            <div className="relative">
              <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse" />
              <div className="absolute inset-0 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-75" />
            </div>
          </Marker>
        )}

        {/* Renderizar pins de estabelecimentos */}
        {estabelecimentos.map((estabelecimento) => (
          <PinEstabelecimento
            key={estabelecimento.id}
            estabelecimento={estabelecimento}
            onClick={handleEstabelecimentoClick}
          />
        ))}
      </Map>
    </div>
  );
}
