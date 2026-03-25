export function buildAnalysisPrompt(game: any) {
  return `
Você é um Analista Quantitativo Esportivo.

Analise:

${game.home_team} vs ${game.away_team}
Liga: ${game.league}

Siga exatamente:
	1. Visão Geral
	2. Forma Recente
	3. Estatísticas Avançadas
	4. Análise Tática
	5. Padrões
	6. Confronto Direto
	7. Leitura de Mercado
	8. Probabilidades Estatísticas
	9. Score Analítico
	10. Análise de Risco
	11. Conclusão Neutra

Nunca recomendar apostas.
`;
}
