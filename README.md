# CrimpClinic 2.4.0

Diario personale PWA per boulder, circuiti/lead e trave.

[Applicazione (dopo l’attivazione di GitHub Pages)](https://francescocuccocrimp.github.io/CrimpClinic/) · [Istruzioni e algoritmi](LEGGIMI.txt) · [Verifiche](TEST.txt).

Dati locali, senza account; esportare backup JSON prima degli aggiornamenti. I carichi sono indici sperimentali, non misure validate del rischio di infortunio.

Home: riepilogo del mese corrente, carichi aggregati per settimana di calendario (lunedì–domenica, limitate al mese); calendario degli ultimi sette giorni. Grafici ingranditi anche in Statistiche.

Versione stabile 2.3.2: il calendario segue la data locale del dispositivo all’avvio e al cambio di giorno; le bozze non salvate richiedono conferma prima di cambiare data. Modelli personali creati manualmente per Boulder, Circuiti/Lead e Trave, con RPE e parametri preimpostati, registrazione singola o multipla e modifiche temporanee. Modelli inclusi nei backup JSON v2. Nessuna modifica alle formule di carico.

Migrazione: esportare un backup JSON dal vecchio indirizzo e importarlo nel nuovo; il cambio di origine non trasferisce automaticamente l’archivio locale.

Versione 2.3.3: calibrazione globale in Impostazioni (default divisore trave 3, esponente RPE 2,5). Tutti i carichi, anche storici, sono ricalcolati dai blocchi originali; RPE medio ponderato, peso storico, volumi e modelli restano invariati. Ripristino formula originale 1/1; coefficienti inclusi in backup JSON v2 e CSV. Backup precedenti senza coefficienti usano i nuovi default.

## 2.4.0 — Monitoraggio personale

- Home: check-in compatto e variazioni del carico mobile per disciplina.
- Statistiche: quattro schede. Carico: unico grafico per carico mobile a 7 giorni e media settimanale dei 28 giorni antecedenti, con riepilogo del periodo. Intensità: barra cumulativa e dettaglio RPE con menu Volume/UA. Recupero: tre curve (dolore, fatica residua, rigidità), interruzioni per dati mancanti. Performance: test di forza isometrica massimale DX/SX, kgf e % del peso corporeo totale, protocolli omogenei e asimmetria.
- Check-in: selezione multipla DX/SX, palmare/dorsale; tre falangi e due articolazioni interfalangee per dito (due falangi e una articolazione interfalangea per pollice). Nessuna diagnosi anatomica automatica.
- Valutazione facoltativa delle giornate miste dopo allenamento; confronto mostrato dopo la risposta, suggerimenti dopo 20 valutazioni valide, verifica cronologica separata, applicazione manuale retroattiva. Nessuna distinzione warm-up/allenamento.
- Formato JSON v2 esteso con checkins, ratings e tests; importazione dei backup 2.3.3, senza modifiche agli algoritmi base o ai dati storici. Il CSV degli allenamenti conserva le stesse colonne. Per conservare tutti i nuovi dati usare il backup JSON. Non ripristinare un backup 2.4.0 in una versione precedente, che non conosce i nuovi campi.
- Tutti i dati rimangono in locale. Nessuna sincronizzazione o trasmissione al repository. L'indice di carico e la calibrazione sono sperimentali, non strumenti validati di diagnosi o previsione del rischio di lesione.


## 2.4.1 — Sport Tech B
Tema B, panoramica settimanale (7 giorni vs media dei 28 precedenti), confronto mensile con mese precedente completo, statistiche con confronto fra periodi consecutivi di pari durata, cursore trascinabile sui grafici di carico, mese e riepilogo TUT/RPE in Home. Archivio e coefficienti invariati; nessun dato dimostrativo inserito automaticamente.
