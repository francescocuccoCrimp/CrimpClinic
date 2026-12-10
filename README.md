# CrimpClinic 2.3.3

Diario personale PWA per boulder, circuiti/lead e trave.

[Applicazione (dopo l’attivazione di GitHub Pages)](https://francescocuccocrimp.github.io/CrimpClinic/) · [Istruzioni e algoritmi](LEGGIMI.txt) · [Verifiche](TEST.txt).

Dati locali, senza account; esportare backup JSON prima degli aggiornamenti. I carichi sono indici sperimentali, non misure validate del rischio di infortunio.

Home: riepilogo del mese corrente, carichi aggregati per settimana di calendario (lunedì–domenica, limitate al mese); calendario degli ultimi sette giorni. Grafici ingranditi anche in Statistiche.

Versione stabile 2.3.2: il calendario segue la data locale del dispositivo all’avvio e al cambio di giorno; le bozze non salvate richiedono conferma prima di cambiare data. Modelli personali creati manualmente per Boulder, Circuiti/Lead e Trave, con RPE e parametri preimpostati, registrazione singola o multipla e modifiche temporanee. Modelli inclusi nei backup JSON v2. Nessuna modifica alle formule di carico.

Migrazione: esportare un backup JSON dal vecchio indirizzo e importarlo nel nuovo; il cambio di origine non trasferisce automaticamente l’archivio locale.

Versione 2.3.3: calibrazione globale in Impostazioni (default divisore trave 3, esponente RPE 2,5). Tutti i carichi, anche storici, sono ricalcolati dai blocchi originali; RPE medio ponderato, peso storico, volumi e modelli restano invariati. Ripristino formula originale 1/1; coefficienti inclusi in backup JSON v2 e CSV. Backup precedenti senza coefficienti usano i nuovi default.
