# EcoTravel - Protótipo Expo

**Aluno:** Seu Nome

## Descrição
Protótipo Expo/React Native para mostrar atrações de turismo sustentável.
Permite alternar entre atrações e ver seções: descrição, dicas, localização e curiosidades.

## Como rodar
1. Instale dependências: `npm install` ou `yarn`
2. Inicie o projeto com cache limpo: `npx expo start -c`
3. Abra no Expo Go, emulador ou use a opção web

Observação: se o comando `expo` não estiver disponível globalmente, prefira `npx expo start -c`.

## Estrutura principal
- `app/index.tsx` - tela principal
- `components/ui` - componentes reutilizáveis
- `constants/attractions.ts` - dados das atrações
- `assets/images` - imagens usadas pelo app

## Observações
- Para desenvolvimento rápido, o projeto atualmente usa imagens `react-logo.png` como placeholders para as atrações.
- Para substituir por imagens reais, coloque arquivos em `assets/images` com os nomes: `cachoeira.jpg`, `floresta.jpg`, `praia.jpg` e atualize `constants/attractions.ts` se desejar nomes diferentes.

Se o bundler reclamar de arquivos de imagem ausentes, rode o servidor com cache limpo:

```
npx expo start -c
```
