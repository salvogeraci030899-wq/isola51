# Isola 51

Un'isola low poly da scolpire e popolare, pensata per iPhone. Chiedi gli oggetti all'alieno **Zeta**: li cerca nella libreria o li costruisce al volo, e tu li metti dove vuoi. Poi entri nell'isola in prima persona, cammini e guidi i veicoli.

**Gioca:** https://salvogeraci030899-wq.github.io/isola51/

## Installare su iPhone
1. Apri il link in Safari.
2. Tocca Condividi → **Aggiungi alla schermata Home**.
3. Avvia Isola 51 dall'icona: si apre a schermo intero e funziona anche offline (tranne l'AI).

## Cosa si può fare
- **Terreno**: alza, scava, livella e dipingi blocchi; estendi l'isola nel mare. 10 tipi di terreno.
- **Oggetti**: libreria di oltre 30 modelli low poly; ogni oggetto si sposta, ruota, ridimensiona, copia ed elimina, e ogni suo colore ha una barra dedicata.
- **Animali e personaggi animati**: cane, gatto, coniglio, uccellino, pesce, abitante, robot.
- **Veicoli guidabili**: automobile, barca, UFO.
- **Esplora**: prima persona con joystick, salto e guida dei veicoli.
- **Mondo**: ora del giorno, colore del mare, nuove forme dell'isola.

## L'AI di Zeta
Senza AI Zeta trova solo i modelli della libreria. Per fargli creare oggetti nuovi inserisci la tua chiave API Claude in **Mondo → AI di Zeta**. La chiave resta salvata solo nel browser del dispositivo e ogni richiesta è addebitata sul tuo account API ([console.anthropic.com](https://console.anthropic.com/settings/keys)). Non usare questa modalità su un dispositivo condiviso.

## Tecnica
Una sola pagina HTML con [three.js](https://threejs.org/) 0.160 da CDN, senza build. Il mondo è salvato in `localStorage`. `sw.js` tiene in cache gioco e libreria 3D per l'uso offline.
