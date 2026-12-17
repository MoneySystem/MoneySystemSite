# Vídeo e GIFs (fora do bundle do site)

Ver PLANO-MELHORIA.md, seção 7.3. Nada daqui é importado pelo site.

| Peça | Como gerar | Status |
|---|---|---|
| GIF do hero ("a soma") para o comercial | `npm run build && npm run start`, depois `node video/hero-gif.mjs http://localhost:3000/` | Pronto (gera `video/out/hero-soma.gif`) |
| Loops das telas do bento (WebM + MP4 + pôster AVIF, ≤ 400 KB) | Shotreel Pro ou premotio, a partir das gravações de tela | Falta: gravações 1080p de cada módulo com dados fictícios |
| Demo da `/ad` (< 1 MB) | Shotreel/premotio, ou Remotion se a licença couber | Falta: gravação + decisão de licença do Remotion |
| Still 3D da logo (OG, avatar) | Blender, modelo CC0 + logo | Falta: arte |
| Vinheta de 3 s (haste desenhando o "$") | Manim ou Motion Canvas | Falta: roteiro aprovado |

Regras na página: `muted playsinline loop preload="none"`, nunca como LCP, botão de pausa,
`.vtt` quando houver fala e JSON-LD `VideoObject`. Vídeos em `public/videos/` já recebem cache `immutable`.
