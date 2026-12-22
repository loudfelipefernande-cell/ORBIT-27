# ORBIT-27

Repositório do projeto PIXVERSE LAB: um estúdio local de vídeo com Node.js e FFmpeg. O nome do repositório é ORBIT-27; a interface e o servidor mantêm a identidade PIXVERSE LAB.

## Requisitos

- Termux atualizado
- Node.js LTS
- FFmpeg (o pacote do Termux também fornece `ffprobe`)
- Git, para clonar o repositório

## Instalação e execução no Termux

```sh
pkg update
pkg install git nodejs-lts ffmpeg
cd ~
git clone https://github.com/loudfelipefernande-cell/ORBIT-27.git
cd ORBIT-27
npm test
npm start
```

Abra `http://127.0.0.1:3000` no navegador do aparelho. O servidor escuta apenas em loopback; não fica exposto à rede local.

## Uso atual

- **Texto → vídeo:** cria uma animação gráfica procedural com FFmpeg; o prompt é usado como texto, não interpretado semanticamente por IA.
- **Imagem → vídeo:** aplica zoompan e texto à imagem; não gera movimento semântico por IA.
- Formatos vertical (9:16), horizontal (16:9) e quadrado (1:1); duração configurável de 3 a 30 segundos.
- O MP4 fica em `videos/`; o histórico local é mantido em `history.json`.
- As rotas de geração e limpeza exigem uma origem local correspondente e recusam requisições sem `Origin`. Uma geração por vez é permitida.

**Este projeto ainda não integra modelos reais de geração de vídeo por IA.** Wan, LTX Video e outros modelos não estão instalados nem conectados; não há dependência de API paga.

## Testes e validação de MP4

Os testes de geometria e segurança não precisam de FFmpeg:

```sh
npm test
```

Para validar uma renderização real no Termux, gere vídeos nos três formatos e com 3, 8 e 30 segundos pela interface. Depois confira um arquivo:

```sh
ffprobe -v error \
  -show_entries stream=codec_name,width,height,r_frame_rate:format=duration \
  -of default=noprint_wrappers=1 videos/NOME_DO_VIDEO.mp4
```

## Estrutura

```text
server.js
public/        Interface web
services/      Geometria dos filtros e validação de origem
tests/         Testes automatizados sem dependências externas
uploads/       Imagens temporárias (ignoradas pelo Git)
videos/        MP4s gerados; saídas futuras ignoradas pelo Git
history.json   Histórico local
```

Veja [ROADMAP.md](ROADMAP.md), [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md) e [CHANGELOG.md](CHANGELOG.md) para o estado e as limitações conhecidas.
