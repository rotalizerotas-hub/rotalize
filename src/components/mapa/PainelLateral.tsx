'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Navigation } from 'lucide-react';
import { ICONES_ESTABELECIMENTOS, type Estabelecimento } from '@/lib/types/estabelecimentos';
import { calcularDistancia } from '@/lib/utils/rotas';

interface PainelLateralProps {
  estabelecimentos: Estabelecimento[];
  onEstabelecimentoClick: (estabelecimento: Estabelecimento) => void;
  localizacaoUsuario?: { latitude: number; longitude: number } | null;
}

export function PainelLateral({
  estabelecimentos,
  onEstabelecimentoClick,
  localizacaoUsuario,
}: PainelLateralProps) {
  const [aberto, setAberto] = useState(true);
  const [ordenacao, setOrdenacao] = useState<'nome' | 'distancia'>('nome');

  const estabelecimentosOrdenados = useMemo(() => {
    const lista = [...estabelecimentos];

    if (ordenacao === 'distancia' && localizacaoUsuario) {
      return lista.sort((a, b) => {
        const distA = calcularDistancia(
          localizacaoUsuario.latitude,
          localizacaoUsuario.longitude,
          a.latitude,
          a.longitude
        );
        const distB = calcularDistancia(
          localizacaoUsuario.latitude,
          localizacaoUsuario.longitude,
          b.latitude,
          b.longitude
        );
        return distA - distB;
      });
    }

    return lista.sort((a, b) => a.nome.localeCompare(b.nome));
  }, [estabelecimentos, ordenacao, localizacaoUsuario]);

  return (
    <>
      {/* Botão de Toggle (Mobile) */}
      <button
        onClick={() => setAberto(!aberto)}
        className="fixed top-24 right-4 z-20 lg:hidden bg-white dark:bg-gray-800 p-3 rounded-full shadow-xl border border-gray-200 dark:border-gray-700"
      >
        {aberto ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>

      {/* Painel */}
      <div
        className={`fixed top-20 right-0 h-[calc(100vh-5rem)] bg-white dark:bg-gray-800 shadow-2xl border-l border-gray-200 dark:border-gray-700 transition-all duration-300 z-10 ${
          aberto ? 'w-full sm:w-96' : 'w-0'
        } overflow-hidden`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Estabelecimentos
              </h2>
              <button
                onClick={() => setAberto(false)}
                className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Ordenação */}
            <div className="flex gap-2">
              <button
                onClick={() => setOrdenacao('nome')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  ordenacao === 'nome'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Nome
              </button>
              <button
                onClick={() => setOrdenacao('distancia')}
                disabled={!localizacaoUsuario}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  ordenacao === 'distancia'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                } ${!localizacaoUsuario && 'opacity-50 cursor-not-allowed'}`}
              >
                Distância
              </button>
            </div>
          </div>

          {/* Lista de Estabelecimentos */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {estabelecimentosOrdenados.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Nenhum estabelecimento encontrado
              </div>
            ) : (
              estabelecimentosOrdenados.map((estabelecimento) => {
                const config = ICONES_ESTABELECIMENTOS[estabelecimento.tipo];
                const distancia = localizacaoUsuario
                  ? calcularDistancia(
                      localizacaoUsuario.latitude,
                      localizacaoUsuario.longitude,
                      estabelecimento.latitude,
                      estabelecimento.longitude
                    )
                  : null;

                return (
                  <button
                    key={estabelecimento.id}
                    onClick={() => onEstabelecimentoClick(estabelecimento)}
                    className="w-full bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl p-4 transition-all hover:shadow-lg group"
                  >
                    <div className="flex items-start gap-3">
                      {/* Ícone */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md flex-shrink-0"
                        style={{
                          background: `linear-gradient(145deg, ${config.cor}dd, ${config.cor}88)`,
                        }}
                      >
                        {config.emoji}
                      </div>

                      {/* Informações */}
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {estabelecimento.nome}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {config.label}
                        </p>
                        
                        {distancia !== null && (
                          <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                            <Navigation className="w-3 h-3" />
                            <span>{distancia.toFixed(1)} km</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </>
  );
}
