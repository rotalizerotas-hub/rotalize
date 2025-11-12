'use client';

import { useEffect, useState, useMemo } from 'react';
import { MapaRotalize } from '@/components/mapa/MapaRotalize';
import { BarraBusca } from '@/components/mapa/BarraBusca';
import { PainelLateral } from '@/components/mapa/PainelLateral';
import { carregarEstabelecimentos } from '@/lib/services/estabelecimentos';
import type { Estabelecimento, TipoEstabelecimento } from '@/lib/types/estabelecimentos';
import { MapPin, Loader2 } from 'lucide-react';

export default function Home() {
  const [estabelecimentos, setEstabelecimentos] = useState<Estabelecimento[]>([]);
  const [loading, setLoading] = useState(true);
  const [estabelecimentoSelecionado, setEstabelecimentoSelecionado] = useState<Estabelecimento | null>(null);
  const [termoBusca, setTermoBusca] = useState('');
  const [tiposFiltrados, setTiposFiltrados] = useState<TipoEstabelecimento[]>([]);
  const [localizacaoUsuario, setLocalizacaoUsuario] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await carregarEstabelecimentos();
        setEstabelecimentos(dados);
      } catch (error) {
        console.error('Erro ao carregar estabelecimentos:', error);
      } finally {
        setLoading(false);
      }
    }
    carregar();

    // Obter localização do usuário
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocalizacaoUsuario({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Erro ao obter localização:', error);
        }
      );
    }
  }, []);

  // Filtrar estabelecimentos
  const estabelecimentosFiltrados = useMemo(() => {
    let resultado = estabelecimentos;

    // Filtrar por termo de busca
    if (termoBusca) {
      resultado = resultado.filter((est) =>
        est.nome.toLowerCase().includes(termoBusca.toLowerCase())
      );
    }

    // Filtrar por tipos selecionados
    if (tiposFiltrados.length > 0) {
      resultado = resultado.filter((est) => tiposFiltrados.includes(est.tipo));
    }

    return resultado;
  }, [estabelecimentos, termoBusca, tiposFiltrados]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
        <p className="text-lg text-gray-600 dark:text-gray-300">Carregando mapa...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-700 z-20">
        <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Rotalize
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Mapa de Estabelecimentos
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                {estabelecimentosFiltrados.length} estabelecimento(s)
              </span>
            </div>
          </div>

          {/* Barra de Busca e Filtros */}
          <BarraBusca
            onBuscar={setTermoBusca}
            onFiltrar={setTiposFiltrados}
            totalEstabelecimentos={estabelecimentosFiltrados.length}
          />
        </div>
      </header>

      {/* Mapa Principal */}
      <main className="flex-1 relative">
        <MapaRotalize
          estabelecimentos={estabelecimentosFiltrados}
          onEstabelecimentoClick={setEstabelecimentoSelecionado}
          localizacaoUsuario={localizacaoUsuario}
        />

        {/* Painel Lateral */}
        <PainelLateral
          estabelecimentos={estabelecimentosFiltrados}
          onEstabelecimentoClick={setEstabelecimentoSelecionado}
          localizacaoUsuario={localizacaoUsuario}
        />
      </main>
    </div>
  );
}
