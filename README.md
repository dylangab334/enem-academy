# ENEM Academy

Plataforma pessoal de estudos para o ENEM. Site estático: não precisa instalar nada.

## Colocar no ar (GitHub Pages)
1. Crie um repositório no GitHub.
2. Use **Add file > Upload files** e envie todos os arquivos desta pasta (o `index.html` deve ficar na raiz).
3. Em **Settings > Pages**, escolha **Deploy from a branch**, ramo `main`, pasta `/ (root)`.
4. Espere alguns minutos e abra o endereço que o GitHub mostrar.

## Diferenças em relação à versão no Claude
- O progresso fica salvo só no navegador de cada aparelho. Use **Ajustes > Baixar meus dados** e **Restaurar cópia** para levar a outro.
- A correção de redação por IA e o botão **Gerar aula** não funcionam fora do Claude.

## Arquivos
- `dados.js`: disciplinas, aulas, exercícios e temas de redação
- `app.js`: telas e funções
- `pdf.js`: gerador de PDFs
- `style.css`: visual
- `manifest.webmanifest`, `sw.js`, ícones: instalação como app e uso sem internet
