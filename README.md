<p align="center"><img src="assets/logo-wfast.png" alt="wFAST" width="360"></p>

<p align="center"><strong>wFAST: site de apresentação do bot de respostas automatizadas e rápidas para o WhatsApp.</strong><br>
HTML, CSS e JavaScript puros · GitHub Pages</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-em%20prepara%C3%A7%C3%A3o-25D366" alt="status">
  <img src="https://img.shields.io/badge/GitHub-Pages-1A1A1A" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/uso-privado-5E5850" alt="uso privado">
</p>

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Estado do projeto](#2-estado-do-projeto)
3. [Padrões obrigatórios](#3-padrões-obrigatórios)
4. [Publicação](#4-publicação)
5. [Segurança](#5-segurança)
6. [Pendências](#6-pendências)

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
| Página inicial | A fazer |
| Prévia do link para o WhatsApp | A fazer, junto com a página |

## 3. Padrões obrigatórios

| Padrão | Como fica |
|---|---|
| Link para a BK | **BK Serviços ↗** na barra superior, para `https://bkservicoss.com.br/`, em nova aba, no menu do computador e do celular |
| Prévia do link | Tags `og:`/`twitter:` no `index.html` com imagem 1200 × 630 (endereço completo), editáveis na Área da Equipe em *Comunicação → Link de divulgação*, gravadas pela rotina **Prévia do WhatsApp** (`.github/workflows/divulgacao.yml` + `.github/divulgacao.py`, cópia de `ferramentas/divulgacao.py` do `bkservicoss.github.io`) |
| Voz | Equipe especializada ("a gente", "nossa equipe"), sem preços |
| Acessibilidade | Testar em 390 px de largura e com `prefers-reduced-motion` |

## 4. Publicação

Quando a página existir: **bkservicoss/wfast → Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**. Cada commit na `main` publica de novo.

## 5. Segurança

- Repositório **público**: nada de tokens, senhas ou chaves aqui. Segredos do bot ficam no `wfast-app` (Secrets do Supabase e do GitHub).
- O site não coleta dados: o contato é pelo WhatsApp e por e-mail.

## 6. Pendências

- [ ] Página inicial no padrão dos sites da BK
- [ ] Rotina Prévia do WhatsApp (a imagem `assets/og-wfast.jpg` já existe)
- [ ] Incluir o módulo `wfast` em `SITES` de `equipe/telas/comunicacao.js` e a linha em `equipe.divulgacao`
- [ ] Ligar o GitHub Pages

<p align="center"><sub>Projeto privado · BK Serviços &amp; Sistemas</sub></p>
