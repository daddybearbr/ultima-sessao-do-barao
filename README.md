# A Última Sessão do Barão

App de mesa para o RPG de mistério e terror de 1953 no Solar de Monteluz: ficha de cada investigador, painel do mestre, tela para TV, tutorial de regras e trilha sonora por cena. Os dados são rolados na mesa, com dados de verdade.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | Página e estilos |
| `app.js` | Login, fichas, painel do mestre, tela da TV |
| `art.js`, `art2.js` | Ilustrações no estilo desenho animado anos 30 (bichos, inimigos e cenários), desenhadas em SVG |
| `audio.js` | Toca a trilha de cada cena (troca suave entre cenas) |
| `som/` | Trilhas sonoras das 11 cenas em MP3 (troque o arquivo para mudar a música) |
| `img/` | Retratos das 7 profissões, inimigos e cenários `cena-*.jpg` (troque o arquivo para mudar a imagem) |

É um site estático: não precisa de build. Publique a pasta inteira em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages). Precisa estar em **https**, senão o navegador bloqueia o login.

## Contas

Há seis usuários: `bianca`, `neto`, `mariana`, `sandra`, `william` e `mestre`. Cada jogador só abre a própria ficha. O mestre abre o painel, a tela da TV e todas as fichas.

As senhas não ficam no código: `app.js` guarda só o hash SHA-256 de `barao:<usuario>:<senha>`.

### Trocar uma senha

1. Gere o hash no terminal:

   ```
   printf 'barao:neto:NOVA-SENHA' | shasum -a 256
   ```

2. Cole o resultado no lugar do hash daquele usuário, no objeto `CONTAS` em `app.js`.

O login roda no navegador. Ele separa as fichas entre amigos, mas não é proteção de verdade: quem souber programar consegue contorná-lo.

## Sincronização

Dentro do Claude, o app usa o banco de dados compartilhado da página: o que o jogador preenche aparece no painel do mestre, e o dano que o mestre aplica aparece na ficha do jogador.

Fora do Claude esse banco não existe. Cada aparelho guarda os próprios dados (localStorage) e **nada é sincronizado** entre jogadores e mestre. Para sincronizar numa hospedagem própria é preciso ligar um banco em tempo real (por exemplo Firebase Firestore ou Supabase) nas funções `watch` e `flush` de `app.js`.
