'use client';

import { Marker } from 'react-map-gl';
import { ICONES_ESTABELECIMENTOS, type Estabelecimento } from '@/lib/types/estabelecimentos';

interface PinEstabelecimentoProps {
  estabelecimento: Estabelecimento;
  onClick: (estabelecimento: Estabelecimento) => void;
}

export function PinEstabelecimento({ estabelecimento, onClick }: PinEstabelecimentoProps) {
  const config = ICONES_ESTABELECIMENTOS[estabelecimento.tipo];

  return (
    <Marker
      longitude={estabelecimento.longitude}
      latitude={estabelecimento.latitude}
      anchor="bottom"
      onClick={(e) => {
        e.originalEvent.stopPropagation();
        onClick(estabelecimento);
      }}
    >
      <div className="relative group cursor-pointer">
        {/* Pin 3D com ícone */}
        <div
          className="w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-200 hover:scale-110 hover:-translate-y-1 border-4 border-white"
          style={{
            backgroundColor: config.cor,
            boxShadow: `0 8px 16px rgba(0,0,0,0.3), 0 0 0 2px ${config.cor}40`,
          }}
        >
          <span className="text-2xl filter drop-shadow-md">{config.emoji}</span>
        </div>

        {/* Ponta do pin */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent"
          style={{
            borderTopColor: config.cor,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
          }}
        />

        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-xl">
            {estabelecimento.nome}
            <div className="text-xs text-gray-300 mt-1">{config.label}</div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
          </div>
        </div>
      </div>
    </Marker>
  );
}
