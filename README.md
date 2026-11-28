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

## Publicar no Render (com sincronização)

O `server.js` entrega o app e sincroniza tudo em tempo real: cena, apagão, Relógio, dano, fichas e regras na tela de todos. Não precisa de conta Claude, só os logins acima.

1. Em [render.com](https://render.com), clique em **New → Web Service** e escolha este repositório.
2. Preencha: Runtime **Node**, Build Command `npm install`, Start Command `npm start`, plano **Free**.
3. Clique em **Deploy**. O endereço fica parecido com `ultima-sessao-do-barao.onrender.com`.

O arquivo `render.yaml` já traz essas configurações (opção **New → Blueprint**).

**Plano gratuito:** o serviço dorme depois de 15 minutos sem uso e leva uns 50 segundos para acordar. Abra o site uns minutos antes de jogar. Quando ele dorme ou reinicia, as fichas e a mesa voltam ao zero.

## Permissões

| Quem | Lê | Escreve |
| --- | --- | --- |
| Jogador | Mesa e todas as fichas | Só a própria ficha |
| Mestre | Tudo, inclusive as anotações secretas | Tudo |

## Outras hospedagens

Em hospedagem só de arquivos (Vercel, Netlify, GitHub Pages) o app abre, mas cada aparelho guarda os próprios dados e nada sincroniza. Dentro do Claude, o app usa o banco de dados da própria página.
