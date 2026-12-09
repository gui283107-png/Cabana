# Cabana do Pai Miguel das Almas

Código-fonte da página inicial da Cabana do Pai Miguel das Almas. O site reúne os destaques da casa, a seção Blog, o convite para se tornar sócio e a localização no Pechincha.

## Como abrir

Extraia os arquivos para a mesma pasta e abra `index.html` no navegador. O site é estático e funciona sem instalação ou etapa de compilação. O mapa incorporado e os links externos precisam de conexão com a internet.

## Estrutura

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Página inicial. |
| `cpma.webp` | Logo exibida no cabeçalho. |
| `favicon.ico` | Logo exibida na aba do navegador. |
| `banner-cabana-amanhecer-v3.webp` | Banner principal da página inicial. |
| `campanhas.html`, `trabalhos.html`, `agenda.html`, `cursos.html` | Páginas do menu. |
| `site.css` | Estilos compartilhados. |
| `theme.js` | Controle do tema. |
| `README.md` | Instruções para abrir e manter o site. |

## Como atualizar

- Edite os textos e links no HTML da página correspondente e os estilos em `site.css`.
- Ao trocar uma imagem, mantenha o arquivo na mesma pasta e ajuste o atributo `src` no HTML se o nome mudar.
- A programação da agenda, as instruções para contribuir com as campanhas, as publicações do Blog e o processo de inscrição de sócios ainda usam textos provisórios.

## Como colocar no Git

Extraia o ZIP na raiz do repositório e faça o commit dos arquivos. Para hospedar o site em um serviço de páginas estáticas, configure a raiz do repositório como origem da publicação.

## Agenda de eventos

Edite `agenda-dados.js` para cadastrar eventos. Cada evento tem um título, uma data no formato AAAA-MM-DD e, opcionalmente, um horário no formato HH:MM. A página Agenda lista os eventos cadastrados e a página inicial mostra até dois próximos eventos da semana corrente, incluindo os do dia, no fuso de São Paulo. Use `exibirNoBanner: false` nos eventos que devem aparecer somente na Agenda.
