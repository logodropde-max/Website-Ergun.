# Quellen des Scroll-Films (v59)

Beide Videos: Pixabay-Lizenz (gratis, auch gewerblich, keine Namensnennung noetig).

- Hoehle -> Milchstrasse: https://pixabay.com/videos/cave-cave-opening-milky-way-star-169757/
  Datei: hoehle.mp4  (Original 3840x2160, 24 fps, 33,3 s)
- Erde mit Sonnenaufgang: https://pixabay.com/videos/earth-planet-space-globe-sunrise-41559/
  Datei: erde.mp4  (Original 1920x1080, 24 fps, 10,4 s)

Durchgehender Film (film.mp4, 1600x900, ohne Ton, 1 s xfade an der Naht):
ffmpeg -i hoehle.mp4 -i erde.mp4 -filter_complex \
"[0:v]scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,fps=24,setsar=1[a];\
 [1:v]scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,fps=24,setsar=1[b];\
 [a][b]xfade=transition=fade:duration=1:offset=32.333,format=yuv420p[v]" -map "[v]" -an film.mp4

Bildsequenz (12 fps): bilder/d (1600x900) und bilder/m (1024x576), WebP q72.
Hinweis: Die grossen Original-/Film-mp4 liegen lokal in quelle/, sind aber per .gitignore
nicht im Repo (werden nicht ausgeliefert, nur die WebP-Bilder). So bleibt das Repo schlank.
