/**
 * Calcula a distância entre dois pontos geográficos usando a fórmula de Haversine
 * @param lat1 Latitude do ponto 1
 * @param lon1 Longitude do ponto 1
 * @param lat2 Latitude do ponto 2
 * @param lon2 Longitude do ponto 2
 * @returns Distância em quilômetros
 */
export function calcularDistancia(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Raio da Terra em km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distancia = R * c;
  
  return distancia;
}

/**
 * Converte graus para radianos
 */
function toRad(graus: number): number {
  return (graus * Math.PI) / 180;
}

/**
 * Calcula o tempo estimado de viagem baseado na distância e modo de transporte
 * @param distanciaKm Distância em quilômetros
 * @param modo Modo de transporte: 'carro', 'moto', 'pe'
 * @returns Tempo estimado em minutos
 */
export function calcularTempoEstimado(
  distanciaKm: number,
  modo: 'carro' | 'moto' | 'pe' = 'carro'
): number {
  // Velocidades médias em km/h
  const velocidades = {
    carro: 40, // Considerando trânsito urbano
    moto: 45,
    pe: 5,
  };

  const velocidade = velocidades[modo];
  const tempoHoras = distanciaKm / velocidade;
  const tempoMinutos = tempoHoras * 60;

  return Math.round(tempoMinutos);
}

/**
 * Formata tempo em minutos para string legível
 * @param minutos Tempo em minutos
 * @returns String formatada (ex: "1h 30min" ou "45min")
 */
export function formatarTempo(minutos: number): string {
  if (minutos < 60) {
    return `${minutos}min`;
  }

  const horas = Math.floor(minutos / 60);
  const minutosRestantes = minutos % 60;

  if (minutosRestantes === 0) {
    return `${horas}h`;
  }

  return `${horas}h ${minutosRestantes}min`;
}

/**
 * Gera URL do Google Maps para navegação
 * @param origem Coordenadas de origem
 * @param destino Coordenadas de destino
 * @returns URL do Google Maps
 */
export function gerarUrlGoogleMaps(
  origem: { latitude: number; longitude: number },
  destino: { latitude: number; longitude: number }
): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${origem.latitude},${origem.longitude}&destination=${destino.latitude},${destino.longitude}&travelmode=driving`;
}

/**
 * Gera URL do Waze para navegação
 * @param destino Coordenadas de destino
 * @returns URL do Waze
 */
export function gerarUrlWaze(destino: { latitude: number; longitude: number }): string {
  return `https://www.waze.com/ul?ll=${destino.latitude},${destino.longitude}&navigate=yes`;
}
