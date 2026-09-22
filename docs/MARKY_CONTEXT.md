# Marky — contexto do produto

Documento vivo do estado do Marky. Atualizado em 21/09/2026 com decisões da sessão de grilling de produto/arquitetura e o estado visual da landing.

> Persistência real ainda **não** está implementada — decisões abaixo são de produto/domínio, não de schema final.

---

## 1. Posicionamento

- **Nome:** Markly
- **Proposta:** SaaS de gestão de leads, clientes, agenda e atendimento para microempresas de serviço.
- **Origem:** começou focado em tatuadores.
- **Pivô atual:** múltiplos nichos de serviço, com UI adaptada por nicho.
- **Estágio:** telas e fluxos mockados no Cursor. Sem banco ainda — modelagem de domínio antes do schema.

A identidade visual é neutra o suficiente para vários públicos: clara, leve, profissional — sem parecer software exclusivo de um nicho.

---

## 2. Nichos e adaptação (v1)

### Nichos confirmados

- Tatuagem
- Cílios
- Unhas
- Barbearia

### Adaptação por nicho

- A UI **se adapta** por nicho (termos e campos mudam).
- Mecanismo v1: **campos pré-definidos por nicho**, codificados manualmente (não configurável pelo usuário).
- Motivo: velocidade de lançamento (dev solo) > flexibilidade total.
- Recomendação: centralizar a definição de campos por nicho num único config no código, para facilitar migração futura.

### Campos específicos (mapeamento em andamento)

| Nicho | Campos / notas |
|-------|----------------|
| Tatuagem | Possível **anamnese** (ficha saúde/alergia) — a confirmar |
| Cílios | **Lembrete de manutenção**, prazo definido pelo profissional (sujeito à permissão do líder) |
| Unhas | Ainda não mapeado |
| Barbearia | Ainda não mapeado; nicho mais de preço fixo/recorrência — pode compartilhar menos campos com os outros |

**Hipótese aberta:** anamnese pode ser compartilhada entre Tatuagem, Cílios e Unhas (procedimento no corpo / alergias).

---

## 3. Estrutura de conta e papéis

Toda conta é uma **Empresa** (não usuário solo), com múltiplos membros.

### Papéis v1

| Papel | Escopo |
|-------|--------|
| **Dono** | Vê e gerencia tudo (agendamentos e clientes de todos) |
| **Recepcionista** | Organiza (agenda/distribui clientes); não necessariamente atende |
| **Profissional** | Recorte próprio (seus clientes, pendências, agenda do dia) |

### Cadastro de funcionário

- Feito pelo **líder (dono)**, com o **email real** da pessoa.
- Sistema gera **senha temporária**.
- Entrega da senha: **manual** — líder vê na tela e repassa por fora (WhatsApp etc.). Sem email transacional no v1.
- Risco registrado (não bloqueador): senha em texto puro; no futuro expirar rápido ou forçar troca no 1º login.
- Login Google suportado (compatível com email real).

### Gap de UI

A tela “Criar conta” mockada hoje cobre só a **primeira conta**. Falta fluxo/tela de **convite/cadastro de membro pelo líder**.

### Permissões

- Além dos 3 papéis: **permissões por funcionalidade e por pessoa** (ex.: lembrete de manutenção em Cílios só para quem o líder autorizou).
- Implementável como flags booleanas por usuário/feature — não exige sistema configurável pesado.

---

## 4. Precificação

- Modelo: **cobrança por assento/usuário**, não plano fixo único.
- **2 usuários** inclusos no valor base; a partir do **3º**, valor adicional por usuário.
- Ao adicionar além do limite: sistema **mostra o valor extra e pede confirmação do dono** antes de efetivar.

**⚠️ Landing desatualizada:** a seção de preços ainda mostra plano único (Mensal R$49 / Anual R$39) sem menção a assentos. Revisar quando o produto avançar.

---

## 5. Telas mockadas (estado atual)

### 5.1 Landing (`src/app/App.tsx`)

| Seção | Conteúdo |
|-------|----------|
| Header | Pill flutuante: Produto, Recursos, Clientes, Preços, FAQ · Entrar · Começar grátis |
| Hero | “Do primeiro contato. Ao atendimento concluído.” + CTAs + selo 5 dias grátis |
| Preview | Mock React do painel no hero |
| O problema | 4 pontos editoriais |
| Produto | Orçamentos, Clientes, Agenda, Portfólio, Mensagens |
| Como funciona | Novo → Contato → Em análise → Agendado → Atendimento |
| Interface | Segundo mock do dashboard |
| Para quem | Independentes, Barbearias/estúdios, Beleza e estética |
| Funcionalidades | Leads, Agenda, Clientes, Serviços, Organização, Acompanhamento |
| Planos | Teste 5 dias · Mensal/Anual · incluso (modelo de assento ainda não refletido) |
| FAQ | Accordion |
| Footer | Logo, nav, SAC, crédito Bruno Souza |

### 5.2 Autenticação (`AuthPage`)

- Login: email, senha, Google, link cadastro (“Acesso interno” / painel mockado).
- Cadastro: nome, email, senha, confirmar, termos, Google.
- Gap: sem fluxo de convite de funcionário.

### 5.3 Dashboard (`DevDashboard`)

- Sidebar: Visão geral, Orçamentos, Clientes, Agenda, Portfólio, Mensagens (+ demais módulos mock).
- Visão geral: métricas, pipeline, prioridades, agenda do dia.

---

## 6. Checklist — o que falta decidir/mapear

- [ ] Confirmar se “anamnese” é o campo de Tatuagem (e se é compartilhado com Cílios/Unhas)
- [ ] Mapear campos específicos de **Unhas**
- [ ] Mapear campos específicos de **Barbearia**
- [ ] Desenhar tela de convite/cadastro de funcionário pelo líder
- [ ] Atualizar preços da landing para o modelo por assento
- [ ] Confirmar se há mais papéis além de Dono / Recepcionista / Profissional
- [ ] Especificar matriz exata do que cada papel pode/não pode ver ou fazer

---

## 7. Sistema visual (tokens)

### Arquitetura de temas

1. **Tokens Markly (`--markly-*`)** — fonte de verdade (`src/styles/theme.css` + `src/app/theme.ts`).
2. **Tokens shadcn/Tailwind** — alinhados aos Markly para `src/app/components/ui/*`.

| Mecanismo | Papel |
|-----------|--------|
| `:root` | Default **light-first** |
| `html[data-markly-theme="light"]` | Reforço light |
| `html[data-markly-theme="dark"]` / `.dark` | Dark preservado |
| `localStorage` (`APPEARANCE_MODE_KEY`) | Preferência; default = `light` |
| `T` em `theme.ts` | API JS das CSS variables |

### Superfícies por rota

| Rota | Tema |
|------|------|
| Landing | Light-first; seções dark brand locais; header pill flutuante branco |
| Auth | Light-first |
| Painel | Light-first + toggle dark |
| Onboarding | Herda o painel |

### Paleta brand

```text
#0B3D2E  #145C46  #1E7A5D  #2E9D74  #61B795  #A7D6C0  #EAF6F0
```

Light:

```text
bg #F7FAF8 · surface #FFFFFF · surface2 #F1F7F4 · border #DFE9E4
text #17211D · muted #53625B · faint #87948E
```

- **Primary:** `#145C46` · hover `#0B3D2E` · soft `#EAF6F0`
- **Tipografia:** Poppins (UI) · Syne (display)

Status semânticos (não substituídos pela marca): sucesso verde · aviso âmbar · erro vermelho · info azul.

### Landing — ritmo

| Seção | Superfície |
|-------|------------|
| Header | Pill branca flutuante (independente do hero) |
| Hero | DARK `#0B3D2E` |
| Problema / Produto / Interface / Funcionalidades / FAQ | LIGHT |
| Como funciona / Planos | SOFT |
| Para quem / CTA / Footer | DARK brand |

Mockups são componentes React (`LaptopMockup`, `InterfaceShowcaseSection`), não PNGs. Paleta local `Brand` em `App.tsx` espelha `theme.css`.

---

## 8. Scripts

- `dev` — Vite
- `build` — Vite build

Não há `lint`, `typecheck` ou `test` neste repositório.

---

## 9. Fora do escopo deste documento

- Schema/banco (adiado de propósito)
- Detalhamento profundo de cada módulo da sidebar
- Implementação de billing real
