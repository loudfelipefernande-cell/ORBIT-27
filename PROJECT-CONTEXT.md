# Contexto do projeto

## Identidade e objetivo

ORBIT-27 é o repositório do projeto cuja interface se chama PIXVERSE LAB. O objetivo é evoluir o estúdio local procedural para uma plataforma modular com geração real de vídeo por IA, sem tornar APIs pagas obrigatórias.

## Arquitetura atual

- `server.js`: servidor HTTP em Node.js, entrega `public/`, recebe pedidos de geração e chama FFmpeg com `spawn` (sem shell).
- `public/`: interface HTML/CSS/JavaScript existente.
- `services/render-geometry.js`: dimensões, filtros procedurais limitados ao quadro e ajuste do texto.
- `services/security.js`: validação de Host loopback e Origin da mesma origem.
- `tests/`: testes Node nativos, sem bibliotecas de terceiros.
- `history.json`: histórico local.
- `uploads/`: arquivos temporários de imagem.
- `videos/`: MP4s de saída.

Não há dependências npm externas. FFmpeg é uma dependência do sistema e precisa estar instalado no Termux.

## Decisões técnicas

- O servidor escuta em `127.0.0.1` por padrão para não expor as rotas à rede local.
- Requisições de geração e limpeza do histórico exigem Host local e Origin correspondente.
- Apenas uma renderização pode rodar por vez para limitar o uso de CPU/armazenamento.
- Geometrias dos filtros são verificadas por testes numéricos para os formatos 720×1280, 1280×720 e 720×720.
- Saídas MP4 futuras e imagens temporárias não devem ser adicionadas ao Git.

## Estado real dos motores

- Procedural Text-to-Video: animação gráfica com texto; não interpreta a semântica do roteiro.
- Imagem com zoompan: movimento de câmera sobre a imagem; não gera novos movimentos por IA.
- Motor local de IA: indisponível, nenhum modelo/runtime está instalado ou conectado.

## Problemas e validação pendentes

- O ambiente de desenvolvimento desta etapa não tinha `ffmpeg` nem `ffprobe`; portanto, as expressões foram cobertas por testes numéricos, mas ainda não houve renderização de vídeo com FFmpeg.
- Executar no Termux a matriz de proporções/durações descrita em `README.md` antes de declarar o erro de renderização definitivamente resolvido.
- Não há progresso real nem cancelamento de tarefa; o pedido HTTP aguarda a conclusão da renderização.
- O histórico é local e não representa um sistema completo de projetos editáveis.
