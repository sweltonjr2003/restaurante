# DESIGN.md · Sabor de Casa

> Se este arquivo e o código divergirem, o código vence até a pessoa decidir. Registrar o conflito em Open questions.

## Product
Restaurante angolano “Sabor de Casa”. Site one-page em pt-AO para clientes mobile e desktop. Trabalho principal da tela: ver destaques do cardápio e pedir pelo WhatsApp ou reservar mesa rapidamente.

## Audience and voice
Público amplo em Luanda/Angola, incluindo famílias e clientes locais. Voz acolhedora, direta e apetitosa. Português (Angola). Formatos locais: moeda AOA (ex.: 3,500 AOA), datas/horas locais (assumed).

## Mood
Words: acolhedor, artesanal, contemporâneo. Never like: template genérico, neon, dashboard SaaS, layout escuro agressivo.

## Brand
- Nome: **Sabor de Casa** (substitui “Acciyou Restaurante” no site).
- Identidade atual preservada: laranja quente como cor de ação/marca, fundos claros/neutros quentes, fotografia gastronômica quente. (assumed a partir do site atual)
- Tipografia: display expressiva + sans legível para UI; a definir na implementação com bom fallback. (assumed)
- Logo: wordmark tipográfico “Sabor de Casa” no header. (assumed)
- Contato preservado: Shopping Millennium; +244 929380982; jenilsonfernandes23@gmail.com; WhatsApp 244929380982.
- Horário preservado: Seg-Sex 8h-22h, Sáb 10h-23h, Dom 10h-20h.

## References
- Direção editorial gastronômica quente — take: hierarquia tipográfica forte, espaçamento generoso, fotografia protagonista, CTAs claros; avoid: blocos genéricos, gradientes agressivos, excesso de bordas/sombras.
- Referência de serviço local simples — take: caminho rápido para cardápio/reserva/WhatsApp; avoid: fluxo complexo ou muitas etapas.

## Constraints
- Plataformas: mobile-first (390px) e desktop (1280px), responsivo.
- Acessibilidade: contraste AA, texto legível, targets >= 44px, foco visível, labels/aria em controles.
- Tema claro apenas. Motion discreta para feedback/confirmações.
- Manter funcionalidades: navegação mobile, carrinho, adicionar item, total/badge, finalizar pedido por WhatsApp, reserva por WhatsApp, CTA WhatsApp flutuante, smooth scroll, ano dinâmico.
- Conteúdo/cardápio atual preservado como base: Moamba de Galinha (3,500 AOA), Calulu à Moda do Chefe (4,200 AOA), Doce de Ginguba (1,800 AOA). (assumed que podem ser ajustados depois)

## Decisions log
- 2026-12-03 — Recriar layout mantendo identidade base e funcionalidades, saída HTML/CSS/JS, apagar código existente — pedido explícito do usuário.
- 2026-12-03 — Nome do site/empresa: “Sabor de Casa” — correção explícita do usuário.
- 2026-12-03 — Mood/referências definidos por critério do agente e aceitos como default — usuário autorizou seguir.

## Open questions
- Links reais de Facebook/Instagram? (atuais são placeholders `#`)
- Manter apenas os 3 pratos em destaque ou expandir cardápio?
- Endereço completo além de “Shopping Millennium”? (assumed incompleto)
- Email de contato deve permanecer `jenilsonfernandes23@gmail.com`?
- Usar imagens Unsplash atuais/novas ou assets próprios?
- Tipografia final: escolher par expressivo + sans acessível no build. (assumed)
