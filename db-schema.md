# Modelo de Dados para Plataforma Gamer / LAN House

## Tabelas principais

### users
- id: UUID
- nome: string
- usuario: string
- email: string
- senha_hash: string
- avatar: string
- plano: string
- telefones: string
- data_nascimento: date
- email_verificado: boolean
- verificado_em: datetime
- criado_em: datetime
- atualizado_em: datetime
- social_provider: enum('google','discord','twitch',null)
- social_id: string
- saldo_bruto: decimal
- carteira_ativa: boolean

### reservas
- id: UUID
- usuario_id: UUID -> users.id
- tipo: enum('PC','Cabine','Console','Evento')
- equipamento: string
- console_modelo: string
- data_reserva: date
- hora_inicio: time
- hora_fim: time
- duracao_horas: integer
- status: enum('pendente','confirmada','em andamento','cancelada','finalizada')
- valor_total: decimal
- localizacao: string
- notas: text
- criado_em: datetime
- atualizado_em: datetime

### campeonatos
- id: UUID
- nome: string
- slug: string
- descricao: text
- data_inicio: date
- data_fim: date
- premio: string
- status: enum('inscricoes','aguardando','ativo','encerrado')
- tipo: enum('solo','dupla','equipe')
- jogo: string
- max_equipe: integer
- ingressos_disponiveis: integer
- imagem: string
- criado_em: datetime
- atualizado_em: datetime

### inscricoes_camp
- id: UUID
- usuario_id: UUID -> users.id
- campeonato_id: UUID -> campeonatos.id
- equipe_nome: string
- status: enum('inscrito','aguardando','eliminado','vencedor')
- inscrito_em: datetime

### partidas
- id: UUID
- campeonato_id: UUID -> campeonatos.id
- rodada: integer
- bracket_posicao: string
- jogador_a_id: UUID -> users.id
- jogador_b_id: UUID -> users.id
- horario: datetime
- resultado: string
- status: enum('pendente','em andamento','finalizada')
- transmissao_url: string
- criado_em: datetime
- atualizado_em: datetime

### ranking
- id: UUID
- usuario_id: UUID -> users.id
- pontos: integer
- nivel: string
- partidas_vencidas: integer
- partidas_perdidas: integer
- medalhas: integer
- posicao_atual: integer
- atualizado_em: datetime

### historico_eventos
- id: UUID
- usuario_id: UUID -> users.id
- tipo: enum('reserva','campeonato','pagamento','adicao_saldo')
- descricao: text
- valor: decimal
- data_evento: datetime
- metadata: json

### transmissoes
- id: UUID
- campeonato_id: UUID -> campeonatos.id
- titulo: string
- descricao: text
- url_live: string
- url_clips: json
- status: enum('planejada','ao vivo','encerrada')
- seguidores: integer
- criado_em: datetime
- atualizado_em: datetime

### notificacoes
- id: UUID
- usuario_id: UUID -> users.id
- tipo: enum('sistema','promo','evento','seguranca')
- titulo: string
- mensagem: text
- lida: boolean
- criada_em: datetime

## Relacionamentos chave
- `users` 1:N `reservas`
- `users` 1:N `inscricoes_camp`
- `users` 1:N `ranking`
- `users` 1:N `historico_eventos`
- `campeonatos` 1:N `inscricoes_camp`
- `campeonatos` 1:N `partidas`
- `campeonatos` 1:N `transmissoes`

## Observações de implementação
- Use UUID para identificar de forma confiável e padronizada.
- Armazene senhas com hashing seguro (bcrypt / argon2).
- Separe os dados de pagamentos em tabela de transações quando a plataforma for integrável com gateway.
- Planeje índices por `usuario_id`, `campeonato_id`, `status` e `data_reserva` para consultas rápidas.
- Para suporte a múltiplas sessões, adicione `sessions` ou `auth_tokens` em outro módulo.
