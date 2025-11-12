'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { ICONES_ESTABELECIMENTOS, type TipoEstabelecimento } from '@/lib/types/estabelecimentos';

interface BarraBuscaProps {
  onBuscar: (termo: string) => void;
  onFiltrar: (tipos: TipoEstabelecimento[]) => void;
  totalEstabelecimentos: number;
}

export function BarraBusca({ onBuscar, onFiltrar, totalEstabelecimentos }: BarraBuscaProps) {
  const [termoBusca, setTermoBusca] = useState('');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [tiposSelecionados, setTiposSelecionados] = useState<TipoEstabelecimento[]>([]);

  const categorias = useMemo(() => {
    const cats = new Map<string, TipoEstabelecimento[]>();
    
    Object.entries(ICONES_ESTABELECIMENTOS).forEach(([tipo, config]) => {
      const categoria = config.categoria || 'Outros';
      if (!cats.has(categoria)) {
        cats.set(categoria, []);
      }
      cats.get(categoria)!.push(tipo as TipoEstabelecimento);
    });
    
    return Array.from(cats.entries());
  }, []);

  const handleBuscar = (valor: string) => {
    setTermoBusca(valor);
    onBuscar(valor);
  };

  const toggleTipo = (tipo: TipoEstabelecimento) => {
    const novostipos = tiposSelecionados.includes(tipo)
      ? tiposSelecionados.filter((t) => t !== tipo)
      : [...tiposSelecionados, tipo];
    
    setTiposSelecionados(novostipos);
    onFiltrar(novostipos);
  };

  const limparFiltros = () => {
    setTiposSelecionados([]);
    onFiltrar([]);
  };

  return (
    <div className="w-full space-y-3">
      {/* Barra de Busca */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar estabelecimento..."
            value={termoBusca}
            onChange={(e) => handleBuscar(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          {termoBusca && (
            <button
              onClick={() => handleBuscar('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <button
          onClick={() => setMostrarFiltros(!mostrarFiltros)}
          className={`px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
            tiposSelecionados.length > 0
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          <Filter className="w-5 h-5" />
          {tiposSelecionados.length > 0 && (
            <span className="bg-white text-blue-600 px-2 py-0.5 rounded-full text-xs font-bold">
              {tiposSelecionados.length}
            </span>
          )}
        </button>
      </div>

      {/* Painel de Filtros */}
      {mostrarFiltros && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 border border-gray-200 dark:border-gray-700 animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Filtrar por Tipo
            </h3>
            {tiposSelecionados.length > 0 && (
              <button
                onClick={limparFiltros}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Limpar filtros
              </button>
            )}
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {categorias.map(([categoria, tipos]) => (
              <div key={categoria}>
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {categoria}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {tipos.map((tipo) => {
                    const config = ICONES_ESTABELECIMENTOS[tipo];
                    const selecionado = tiposSelecionados.includes(tipo);
                    
                    return (
                      <button
                        key={tipo}
                        onClick={() => toggleTipo(tipo)}
                        className={`flex items-center gap-2 p-2 rounded-lg transition-all ${
                          selecionado
                            ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500'
                            : 'bg-gray-50 dark:bg-gray-700/50 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <span className="text-xl">{config.emoji}</span>
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">
                          {config.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contador de Resultados */}
      <div className="text-sm text-gray-600 dark:text-gray-400 text-center">
        {totalEstabelecimentos} estabelecimento(s) encontrado(s)
      </div>
    </div>
  );
}
