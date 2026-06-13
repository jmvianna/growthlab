Status: completed

# 04 — Integração Groq API com fallback

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar a chamada à Groq API ao submeter a Simulação, com hierarquia de 3 níveis de fallback. O Empreendedor Digital informa a chave de API em runtime (campo na UI ou variável de ambiente de desenvolvimento — nunca hardcoded). Ao submeter, exibir loading screen em overlay com 5 etapas sequenciais (800ms cada).

**Hierarquia de chamada:**
1. `POST https://api.groq.com/openai/v1/chat/completions` com modelo `gpt-oss-120b`
2. Se erro ou timeout → retentar com modelo `gpt-oss-20b`
3. Se ambos falharem → ativar fallback local hardcoded por perfil:
   - B2B → Google 45% + LinkedIn 35% + Meta 20%
   - Orçamento < R$1.500 → Meta 65% + Google 35%
   - Público jovem (<25 anos) → TikTok 35% + Meta 40% + Google 25%
   - Padrão → Meta 40% + Google 35% + TikTok 15% + YouTube 10%

O prompt montado dinamicamente deve conter as seções NEGÓCIO, PÚBLICO, OBJETIVO E ORÇAMENTO (+ MODO AVANÇADO se preenchido). A resposta é JSON puro; parsear com `JSON.parse()`. Os Cenários no JSON devem usar os nomes `conservador`, `moderado` e `ousado`.

## Acceptance criteria

- [ ] Ao clicar em "Gerar recomendação", loading screen aparece sobre a tela com overlay e as 5 etapas aparecem sequencialmente a 800ms
- [ ] Chamada feita ao modelo `gpt-oss-120b` primeiro
- [ ] Se o primário retorna erro (4xx, 5xx ou timeout), a chamada é repetida com `gpt-oss-20b`
- [ ] Se ambos falham, o fallback local gera um Plano de Mídia válido baseado no perfil da Simulação
- [ ] O prompt montado contém os dados de todos os campos preenchidos nas seções corretas
- [ ] A resposta JSON é parseada sem erro para o estado da UI
- [ ] Loading screen desaparece após obter resposta (API ou fallback)
- [ ] Teste com mock: modelo primário com erro → chamada ao fallback de modelo é feita
- [ ] Teste com mock: ambos os modelos com erro → fallback local ativa e retorna objeto de Plano de Mídia válido
- [ ] Teste com mock: JSON válido retornado → mapeado corretamente para o estado da UI
- [ ] Teste: prompt contém seção NEGÓCIO com Segmento e Ticket Médio preenchidos

## Blocked by

- `03-formulario-completo.md`
