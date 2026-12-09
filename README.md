<p align="center"><img src="assets/logo-wfast.png" alt="wFAST" width="360"></p>

<p align="center"><strong>wFAST: site de apresentação do bot de respostas automatizadas e rápidas para o WhatsApp.</strong><br>
HTML, CSS e JavaScript puros · GitHub Pages</p>

<p align="center">
  <img src="https://img.shields.io/badge/produto-em%20desenvolvimento-F2B53C" alt="produto em desenvolvimento">
  <img src="https://img.shields.io/badge/GitHub-Pages-1A1A1A" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/uso-privado-5E5850" alt="uso privado">
</p>

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Estado do projeto](#2-estado-do-projeto)
3. [Seções da página](#3-seções-da-página)
4. [Padrões obrigatórios](#4-padrões-obrigatórios)
5. [Publicação](#5-publicação)
6. [Estrutura do repositório](#6-estrutura-do-repositório)
7. [Segurança](#7-segurança)
8. [Pendências](#8-pendências)

---

## 1. Visão geral

| Item | Detalhe |
|---|---|
| Produto | wFAST, bot de respostas rápidas para WhatsApp, mantido pela BK Serviços &amp; Sistemas |
| Endereço previsto | https://bkservicoss.com.br/wfast/ (projeto do GitHub Pages sob o domínio da BK) |
| Código do bot | Repositório privado `bkservicoss/wfast-app` |
| Gestão | Área da Equipe da BK, item **wFAST** |
| Contato | WhatsApp da BK (27) 99807-5772 e bkservicoss@gmail.com |
| Preços | Não aparecem: o serviço é sob orçamento |

## 2. Estado do projeto

| Parte | Estado |
|---|---|
| Repositório, README e CLAUDE.md | Prontos |
| Arte (logos, ícones e prévia 1200 × 630 em `assets/`) | Pronta, nas cores do WhatsApp (verde `#25D366`, petróleo `#128C7E`, escuro `#075E54`) |
| Página inicial (`index.html`) | Pronta, avisando em todas as partes que o bot está **em desenvolvimento** |
| Prévia do link (tags `og:`/`twitter:` e `assets/og-wfast.jpg`) | Pronta |
| Rotina Prévia do WhatsApp (módulo `wfast`) | Pronta; lê a Área da Equipe quando a migração `012_divulgacao_wfast.sql` do `bkservicoss.github.io` for aplicada |
| Celular (390 px), menu e `prefers-reduced-motion` | Conferidos |

## 3. Seções da página

| Seção | O que mostra |
|---|---|
| Aviso no topo | Faixa âmbar fixa: "Em desenvolvimento. O wFAST ainda não está disponível para contratação." |
| Topo | Logo, menu, **BK Serviços ↗** (nova aba) e "Quero ser avisado" (WhatsApp); menu hambúrguer no celular |
| Herói | Selo "Em desenvolvimento", título, chamada e uma conversa de exemplo animada (ilustração própria, marcada como exemplo) |
| Como vai funcionar | Três passos: cadastro das respostas, resposta na hora, equipe assume quando precisa |
| Recursos previstos | Nove recursos da versão em testes, com o aviso de que podem mudar |
| Etapas | Concluído → Testes no WhatsApp da BK (em andamento) → Primeiros clientes → Lançamento. Sem data |
| Quem faz | Equipe da BK, a mesma do dFAST |
| Perguntas | Seis dúvidas: contratação, prazo, API oficial, IA, custo da Meta e valor (sob orçamento) |
| Chamada final e rodapé | WhatsApp, links, aviso de marca da Meta e de produto em desenvolvimento |

Para lançar: tirar a faixa `.aviso-dev`, o selo `.selo-dev`, trocar "Quero ser avisado" pelo botão de contratação e atualizar Etapas e Perguntas.

## 4. Padrões obrigatórios

| Padrão | Como fica |
|---|---|
| Link para a BK | **BK Serviços ↗** na barra superior, para `https://bkservicoss.com.br/`, em nova aba, no menu do computador e do celular |
| Prévia do link | Tags `og:`/`twitter:` no `index.html` com imagem 1200 × 630 (endereço completo), editáveis na Área da Equipe em *Comunicação → Link de divulgação*, gravadas pela rotina **Prévia do WhatsApp** (`.github/workflows/divulgacao.yml` + `.github/divulgacao.py`, cópia de `ferramentas/divulgacao.py` do `bkservicoss.github.io`) |
| Voz | Equipe especializada ("a gente", "nossa equipe"), sem preços |
| Acessibilidade | Testar em 390 px de largura e com `prefers-reduced-motion` |

## 5. Publicação

**bkservicoss/wfast → Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**. Cada commit na `main` publica de novo.

## 6. Estrutura do repositório

```
wfast/
├── .github/
│   ├── divulgacao.py             # cópia igual de ferramentas/divulgacao.py do bkservicoss.github.io
│   └── workflows/divulgacao.yml  # rotina Prévia do WhatsApp (módulo wfast)
├── assets/                       # logos, ícones, og-wfast.jpg e fontes/ (Outfit e Inter, OFL)
├── index.html
├── estilo.css
├── site.js                       # WhatsApp (ZAP_NUMERO/ZAP_MENSAGEM), menu, aviso, rolagem e conversa de exemplo
├── .nojekyll
├── CLAUDE.md
└── README.md
```

## 7. Segurança

- Repositório **público**: nada de tokens, senhas ou chaves aqui. Segredos do bot ficam no `wfast-app` (Secrets do Supabase e do GitHub).
- O site não coleta dados: o contato é pelo WhatsApp e por e-mail.

## 8. Pendências

- [ ] Aplicar a migração `012_divulgacao_wfast.sql` do `bkservicoss.github.io` (libera a edição da prévia na Área da Equipe)
- [ ] Ligar o GitHub Pages

<p align="center"><sub>Projeto privado · BK Serviços &amp; Sistemas</sub></p>
