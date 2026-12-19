# G0DM0D3 — edição com provedores independentes

Esta edição permite enviar o chat principal diretamente a qualquer API que implemente o formato OpenAI Chat Completions, sem exigir OpenRouter.

## Configuração NVIDIA NIM
1. Gere uma chave em https://build.nvidia.com/ .
2. Abra Settings → API Key.
3. Cole a chave no campo **AI Provider API Key**.
4. Em **API Base URL**, use `https://integrate.api.nvidia.com/v1`.
5. Em **Model ID**, informe o identificador exato de um modelo habilitado na sua conta NVIDIA.
6. Envie uma mensagem. A chave e o endereço ficam salvos no armazenamento local do navegador.

## Outros provedores
- OpenRouter: `https://openrouter.ai/api/v1`
- Ollama local: `http://localhost:11434/v1` (configure o Ollama para aceitar conexões da origem do navegador; pode exigir ajuste de CORS)
- Qualquer endpoint compatível: informe o respectivo Base URL e Model ID.

## Observações importantes
- A integração direta foi aplicada ao chat principal. Recursos de corrida ULTRAPLINIAN/CONSORTIUM, pesquisa e classificação que usam endpoints do servidor podem continuar dependendo da configuração original do backend/OpenRouter.
- O navegador envia a chave diretamente ao provedor configurado. Não publique uma instalação compartilhada com uma chave pessoal salva no navegador.
- O provedor precisa aceitar requisições CORS da origem em que o G0DM0D3 está hospedado. Se bloquear CORS, será necessário configurar um proxy/backend próprio.
- Este pacote foi modificado a partir dos arquivos fornecidos. A chamada de API depende de chave válida, modelo habilitado, créditos/cota e disponibilidade do provedor.
