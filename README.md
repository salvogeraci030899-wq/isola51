# Isola 51

Un mondo infinito a blocchi low poly, pensato per iPhone. Scolpisci il terreno, chiedi gli oggetti a **Zeta** (l'AI della chat), che li cerca nella libreria o li costruisce al volo, e poi esplori con il tuo personaggio in terza o prima persona.

**Gioca:** https://salvogeraci030899-wq.github.io/isola51/

## Installare su iPhone
1. Apri il link in Safari.
2. Tocca Condividi → **Aggiungi alla schermata Home**.
3. Avvia Isola 51 dall'icona: si apre a schermo intero e funziona anche offline (tranne l'AI).

## Cosa si può fare
- **Mondo infinito**: terreno generato a pezzi intorno a te, con mari, spiagge, colline, montagne innevate e boschi. Alza, scava, livella e dipingi i blocchi; ogni modifica resta salvata.
- **Oggetti**: libreria di oltre 440 modelli low poly divisi in categorie (animali, persone, natura, edifici, veicoli, arredo, città e parco, cibo e oggetti), con ricerca; ogni oggetto si sposta, ruota, ridimensiona, copia ed elimina, e ogni suo colore ha una barra dedicata.
- **Animali e personaggi animati**: cane, gatto, coniglio, uccellino, pesce, abitante, robot.
- **Veicoli guidabili**: automobile, barca, UFO.
- **Personaggio** stile Roblox: viso, capelli, vestiti e colori modificabili.
- **Esplora**: il tasto centrale passa da vista isola a terza persona, poi prima persona. Metà sinistra dello schermo per camminare, metà destra per guardare, doppio tocco per saltare.
- **Mondo**: ora del giorno, colore del mare, nuovo mondo.

## L'AI di Zeta
Senza AI Zeta trova solo i modelli della libreria. Per fargli creare oggetti nuovi inserisci la tua chiave API Claude in **Mondo → AI di Zeta**. La chiave resta salvata solo nel browser del dispositivo e ogni richiesta è addebitata sul tuo account API ([console.anthropic.com](https://console.anthropic.com/settings/keys)). Non usare questa modalità su un dispositivo condiviso.

## Tecnica
Una sola pagina HTML con [three.js](https://threejs.org/) 0.160 da CDN, senza build. Il mondo è salvato in `localStorage`. `sw.js` tiene in cache gioco e libreria 3D per l'uso offline.
