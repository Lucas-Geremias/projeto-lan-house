# Estrutura de Páginas e Fluxo de Navegação

## Árvore de páginas principal

- `index.html` — Home premium da plataforma
- `dashboard.html` — Área logada do usuário
- `perfil.html` — Página de perfil e configurações
- `recuperar-senha.html` — Solicitação de redefinição de senha
- `resetar-senha.html` — Redefinição de senha com token
- `verificar-email.html` — Tela de confirmação de e-mail
- `login.html` — Login com social sign-in
- `cadastro.html` — Cadastro de novo usuário
- `agenda.html` — Agendamento de PCs, cabines e horários
- `campeonatos.html` — Lista de campeonatos
- `campeonato-detalhes.html` — Página de detalhe do campeonato
- `live-stream.html` — Página de transmissão ao vivo
- `pagamento.html` — Checkout e pagamentos
- `faq.html` — FAQ e base de conhecimento
- `termos.html` — Termos, LGPD e políticas
- `sobre.html` — Missão, diferenciais e identidade do projeto

## Fluxo de navegação recomendado

1. Usuário chega em `index.html`
2. Visualiza hero, campeonatos em destaque, lives, ranking e benefícios
3. Clica em reservar ou entrar para se autenticar
4. Se não possui conta, vai para `cadastro.html`
5. Se possui conta, vai para `login.html`
6. Após login segue para `dashboard.html`
7. No dashboard acessa: perfil, histórico, reservas, campeonatos e carteira
8. Para agendar, usa `agenda.html`
9. Para acompanhar competição, usa `campeonatos.html` e `campeonato-detalhes.html`
10. Para assistir ao vivo, usa `live-stream.html`
11. Para dúvidas, usa `faq.html` ou `termos.html`

## Componentes principais

- Navbar fixa com marca, links principais e CTA
- Seção Hero com visual de transmissão e estatísticas
- Cards de reservas, campeonatos e ranking
- Painel de dashboard com módulo de perfil, histórico e carteira
- Seção de live com player, chat e próximas partidas
- Lista de patrocinadores e depoimentos
- Formulários de autenticação e recuperação de conta
- Tabelas de reservas e histórico de torneios
- Acordeão FAQ e bloco de ajuda

## Wireframes textuais

### Home
- Top bar com logo, navegação e botão de login/cadastro
- Hero grande com headline, texto, CTAs e mini cartão de estatísticas
- Banners de campeonatos e live em destaque
- Seção de recursos gamificada
- Cards de próximas partidas e ranking
- Seção de benefícios da LAN House
- Seção de patrocinadores e depoimentos
- Footer com links e contato

### Dashboard
- Cabeçalho com saudação e status da conta
- Cartões resumo de saldo, reservas e ranking
- Tabela de histórico de reservas e torneios
- Seção de conquistas e progresso
- Ações rápidas para agendar, pagar e entrar na live

### Agenda
- Barra de filtros de tipo de equipamento
- Cards de PCs e consoles disponíveis
- Calendário + seleção de horário
- Resumo de checkout e estado do agendamento
- Chamadas de ação para confirmar e pagar

### Campeonatos
- Lista de eventos com status de inscrição
- Cards de jogos, prêmio e data
- Página de detalhes com bracket, classificação e tabela de prêmios

### Live Streaming
- Player principal em alto contraste
- Painel lateral de chat e próximas partidas
- Blocos de estatísticas em tempo real
- Status de patrocinadores e clipes

### Autenticação
- Login moderno com integração social
- Cadastro com seleção de plano e avatar
- Recuperação com UX clara e progressiva
- Verificação de e-mail com mensagem de confiança

## Paleta visual usada

- Fundo escuro: `#060012`, `#0c0421`
- Neon roxo: `#9932CC`
- Neon pink: `#FF4FD8`
- Azul secundário: `#19B7FF`
- Texto claro: `#EDEBFF`
- Superfícies glass: `rgba(255,255,255,0.06)`

## Diretrizes UX

- Mobile first: layout fluido e colapsável
- Feedback visual para botões e hover
- Transições suaves em cards e botões
- Acessibilidade de contraste e foco
- Skeleton loading para componentes futuros
- Navegação clara com seção de ajuda e FAQ
