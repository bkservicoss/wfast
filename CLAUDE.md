# wFAST (site) — instruções para o Claude

Site de apresentação do **wFAST**, o bot de respostas automatizadas e rápidas para o WhatsApp (código no repositório privado `bkservicoss/wfast-app`). Publicação prevista pelo GitHub Pages em https://bkservicoss.com.br/wfast/. Projeto da **BK Serviços & Sistemas**.

## Como o dono trabalha
- **Não instala nada no computador.** Edições por aqui ou pelo navegador no GitHub; o Pages publica sozinho a cada commit na `main`.
- Fala português do Brasil. Textos do site, README e commits em português.
- Prefere passo a passo curto e direto, com o caminho exato dos menus, e decisões em checklist com opções clicáveis.

## Mapa
- `index.html` (aviso de desenvolvimento, topo, herói com conversa de exemplo, como vai funcionar, recursos previstos, etapas, quem faz, perguntas, chamada, rodapé), `estilo.css`, `site.js` (WhatsApp `ZAP_NUMERO`/`ZAP_MENSAGEM`, altura do aviso em `--aviso`, menu, surgir na rolagem, conversa).
- `assets/` (arte e `fontes/`), `.github/divulgacao.py` + `.github/workflows/divulgacao.yml` (módulo `wfast`), `.nojekyll`.

## Regras
- **Produto em desenvolvimento:** enquanto o dono não lançar, o site deixa claro em todo lugar (faixa do topo, selo, etapas, perguntas, rodapé) que o wFAST está em desenvolvimento e não está à venda. Nada de "contrate agora" nem data de lançamento inventada.
- **Link para a BK:** a barra superior leva **"BK Serviços ↗"** para `https://bkservicoss.com.br/`, com `target="_blank" rel="noopener"`, no menu do computador e no menu do celular.
- **Link de divulgação para WhatsApp:** tags `og:`/`twitter:` escritas no `index.html` (título, texto, `og:url` e imagem 1200 × 630 com endereço completo, logo do wFAST sobre o fundo da marca). Editadas só na Área da Equipe (*Comunicação → Link de divulgação*, tabela `equipe.divulgacao`, módulo `wfast` em `SITES` de `equipe/telas/comunicacao.js` do `bkservicoss.github.io`). A rotina **Prévia do WhatsApp** (`.github/workflows/divulgacao.yml` + `.github/divulgacao.py`, cópia igual de `ferramentas/divulgacao.py` do `bkservicoss.github.io`) roda a cada 30 min, sem token.
- **Voz de equipe:** a BK fala como time especializado ("a gente", "nossa equipe"). Nunca dizer que a BK é MEI.
- **Sem preços:** o serviço é sob orçamento; contato pelo WhatsApp (27) 99807-5772 e bkservicoss@gmail.com.
- Não inventar depoimentos, clientes nem números. Falar da API oficial do WhatsApp só como ela é (sem prometer "sem custo da Meta").
- Repositório público: nunca guardar segredos, tokens ou senhas.
- Imagens e mockups só quando o dono pedir (a imagem de prévia 1200 × 630 é a exceção, faz parte do padrão).
- **Identidade visual:** logo na construção do dFAST, nas cores do WhatsApp: verde `#25D366`, petróleo `#128C7E`, escuro `#075E54`, balão claro `#DCF8C6`, fundo noite `#0B141A`. Arte em `assets/` (logos verde, branco e escuro, ícones, `og-wfast.jpg`); o gerador fica em `ferramentas/arte.py` do `wfast-app`.
- Testar em 390 px de largura e com `prefers-reduced-motion`. Sem Google Fonts: fontes locais em `assets/fontes/`.
- Toda mudança entra no README no mesmo trabalho.
