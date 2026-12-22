# Roadmap

## Concluído nesta etapa

- Corrigidas as expressões `drawbox` para manter retângulos dentro dos três formatos.
- Barra de progresso limitada a uma largura entre 1 px e a largura do quadro.
- Tamanho do texto ajustado para caber na largura disponível.
- Servidor limitado a `127.0.0.1`; verificações de `Host` e `Origin` nas rotas que alteram estado.
- Geração concorrente limitada a uma tarefa; modo de imagem sem arquivo retorna erro explícito.
- Testes automatizados de limites geométricos, largura da barra, texto, Host e Origin.

## Pendente

- Validar renderização real com FFmpeg/ffprobe no Termux em 9 combinações (3 proporções × 3 durações).
- Registrar teste de reprodução e download dos MP4s no aparelho.
- Integrar geração Text-to-Video real com modelo local, sem afirmar compatibilidade antes de executar e testar o modelo.
- Integrar Image-to-Video real com condicionamento de imagem; zoompan atual não é geração por IA.
- Avaliar modelos, licenças, requisitos de memória/GPU e caminhos otimizados antes de oferecer seletores.
- Criar planejamento/editor de cenas, continuidade visual e regeneração de cenas.
- Implementar progresso de tarefa e cancelamento reais, com estado persistente.
- Avaliar áudio, narração, legendas, transições e biblioteca de projetos.

## Critério de IA funcional

Uma integração de vídeo por IA só será considerada concluída quando um modelo instalado processar o prompt ou imagem, gerar frames correspondentes, produzir um MP4 reproduzível e passar por teste documentado. Renderizações procedurais não contam como geração por IA.
