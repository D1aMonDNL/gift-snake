@echo off
rem Los Chrome-venster: geen tabbladen in beeld en het spel loopt door als er iets voor staat.
start "" chrome --user-data-dir="%LOCALAPPDATA%\GiftSnake" --no-first-run --window-size=560,1000 --disable-backgrounding-occluded-windows --app="https://d1amondnl.github.io/gift-snake/"
