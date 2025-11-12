// Tipos de estabelecimentos do Rotalize
export type TipoEstabelecimento =
  | 'pizzaria'
  | 'hamburgueria'
  | 'lanchonete'
  | 'restaurante'
  | 'marmitaria'
  | 'churrascaria'
  | 'pastelaria'
  | 'sorveteria'
  | 'acai'
  | 'padaria'
  | 'cafeteria'
  | 'temakeria'
  | 'creperia'
  | 'adega'
  | 'conveniencia'
  | 'distribuidora_bebidas'
  | 'agua_gas'
  | 'farmacia'
  | 'perfumaria'
  | 'pet_shop'
  | 'loja_roupas'
  | 'loja_tenis'
  | 'loja_bolsas'
  | 'oficina_mecanica'
  | 'autopecas'
  | 'loja_celulares'
  | 'loja_informatica'
  | 'vidracaria'
  | 'material_construcao'
  | 'barbearia'
  | 'salao_beleza'
  | 'estudio_tatuagem'
  | 'supermercado'
  | 'hortifruti'
  | 'acougue'
  | 'mercearia'
  | 'floricultura'
  | 'papelaria'
  | 'loja_presentes'
  | 'grafica'
  | 'loja_suplementos'
  | 'lavanderia'
  | 'pet_shop_movel'
  | 'restaurante_fit'
  | 'transportadora';

export interface Estabelecimento {
  id: string;
  nome: string;
  tipo: TipoEstabelecimento;
  latitude: number;
  longitude: number;
  endereco?: string;
  telefone?: string;
  horario?: string;
}

// Configuração de ícones para cada tipo
export interface IconeConfig {
  emoji: string;
  cor: string;
  label: string;
  categoria: string;
}

export const ICONES_ESTABELECIMENTOS: Record<TipoEstabelecimento, IconeConfig> = {
  pizzaria: { emoji: '🍕', cor: '#FF6B6B', label: 'Pizzaria', categoria: 'Alimentação' },
  hamburgueria: { emoji: '🍔', cor: '#FFB84D', label: 'Hamburgueria', categoria: 'Alimentação' },
  lanchonete: { emoji: '🥪', cor: '#F4A261', label: 'Lanchonete', categoria: 'Alimentação' },
  restaurante: { emoji: '🍽️', cor: '#E76F51', label: 'Restaurante', categoria: 'Alimentação' },
  marmitaria: { emoji: '🍱', cor: '#2A9D8F', label: 'Marmitaria', categoria: 'Alimentação' },
  churrascaria: { emoji: '🍖', cor: '#8B4513', label: 'Churrascaria', categoria: 'Alimentação' },
  pastelaria: { emoji: '🥟', cor: '#FFD93D', label: 'Pastelaria', categoria: 'Alimentação' },
  sorveteria: { emoji: '🍦', cor: '#A8DADC', label: 'Sorveteria', categoria: 'Alimentação' },
  acai: { emoji: '🍧', cor: '#6A4C93', label: 'Açaí', categoria: 'Alimentação' },
  padaria: { emoji: '🥐', cor: '#D4A574', label: 'Padaria', categoria: 'Alimentação' },
  cafeteria: { emoji: '☕', cor: '#6F4E37', label: 'Cafeteria', categoria: 'Alimentação' },
  temakeria: { emoji: '🍣', cor: '#FF6B9D', label: 'Temakeria', categoria: 'Alimentação' },
  creperia: { emoji: '🥞', cor: '#FFE66D', label: 'Creperia', categoria: 'Alimentação' },
  restaurante_fit: { emoji: '🥗', cor: '#8BC34A', label: 'Restaurante fit', categoria: 'Alimentação' },
  
  adega: { emoji: '🍺', cor: '#FFA500', label: 'Adega', categoria: 'Bebidas' },
  distribuidora_bebidas: { emoji: '🍾', cor: '#95E1D3', label: 'Distribuidora de bebidas', categoria: 'Bebidas' },
  agua_gas: { emoji: '💧', cor: '#3498DB', label: 'Água e Gás', categoria: 'Bebidas' },
  
  conveniencia: { emoji: '🏪', cor: '#4ECDC4', label: 'Conveniência', categoria: 'Comércio' },
  supermercado: { emoji: '🛒', cor: '#27AE60', label: 'Supermercado', categoria: 'Comércio' },
  hortifruti: { emoji: '🥬', cor: '#2ECC71', label: 'Hortifrúti', categoria: 'Comércio' },
  acougue: { emoji: '🥩', cor: '#C0392B', label: 'Açougue', categoria: 'Comércio' },
  mercearia: { emoji: '🍞', cor: '#E59866', label: 'Mercearia', categoria: 'Comércio' },
  
  farmacia: { emoji: '💊', cor: '#E74C3C', label: 'Farmácia', categoria: 'Saúde e Beleza' },
  perfumaria: { emoji: '🧴', cor: '#FF69B4', label: 'Perfumaria', categoria: 'Saúde e Beleza' },
  barbearia: { emoji: '💈', cor: '#E74C3C', label: 'Barbearia', categoria: 'Saúde e Beleza' },
  salao_beleza: { emoji: '💅', cor: '#FF1493', label: 'Salão de beleza', categoria: 'Saúde e Beleza' },
  estudio_tatuagem: { emoji: '🖋️', cor: '#2C3E50', label: 'Estúdio de tatuagem', categoria: 'Saúde e Beleza' },
  loja_suplementos: { emoji: '🏋️', cor: '#FF5722', label: 'Loja de suplementos', categoria: 'Saúde e Beleza' },
  
  pet_shop: { emoji: '🐾', cor: '#8B6F47', label: 'Pet shop', categoria: 'Animais' },
  pet_shop_movel: { emoji: '🚐', cor: '#795548', label: 'Pet shop móvel', categoria: 'Animais' },
  
  loja_roupas: { emoji: '👕', cor: '#9B59B6', label: 'Loja de roupas', categoria: 'Moda' },
  loja_tenis: { emoji: '👟', cor: '#3498DB', label: 'Loja de tênis', categoria: 'Moda' },
  loja_bolsas: { emoji: '👜', cor: '#E67E22', label: 'Loja de bolsas', categoria: 'Moda' },
  
  oficina_mecanica: { emoji: '🔧', cor: '#34495E', label: 'Oficina mecânica', categoria: 'Automotivo' },
  autopecas: { emoji: '🛠️', cor: '#7F8C8D', label: 'Autopeças', categoria: 'Automotivo' },
  transportadora: { emoji: '🚛', cor: '#FF9800', label: 'Transportadora', categoria: 'Automotivo' },
  
  loja_celulares: { emoji: '📱', cor: '#1ABC9C', label: 'Loja de celulares', categoria: 'Tecnologia' },
  loja_informatica: { emoji: '💻', cor: '#2C3E50', label: 'Loja de informática', categoria: 'Tecnologia' },
  
  vidracaria: { emoji: '🪟', cor: '#5DADE2', label: 'Vidraçaria', categoria: 'Construção' },
  material_construcao: { emoji: '🧱', cor: '#A04000', label: 'Material de construção', categoria: 'Construção' },
  
  floricultura: { emoji: '🌹', cor: '#FF69B4', label: 'Floricultura', categoria: 'Diversos' },
  papelaria: { emoji: '✏️', cor: '#3498DB', label: 'Papelaria', categoria: 'Diversos' },
  loja_presentes: { emoji: '🎁', cor: '#E91E63', label: 'Loja de presentes', categoria: 'Diversos' },
  grafica: { emoji: '🖨️', cor: '#607D8B', label: 'Gráfica', categoria: 'Diversos' },
  lavanderia: { emoji: '🧺', cor: '#00BCD4', label: 'Lavanderia', categoria: 'Diversos' },
};
