export interface Familia {
  id: number;
  nomeReferencia: string;
  bairro: string;
  microregiao: string;
  numeroMembros: number;
  prioridade: 'alta' | 'media' | 'baixa';
  situacao: 'aguardando_visita' | 'em_acompanhamento' | 'concluido';
  vinculoCras?: string;
}
