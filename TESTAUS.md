# Ilmastobudjetin testaus

## Versio 1.2.3 – 14.12.2026

Kaikki 32 automaattitestiä läpäistiin Node.js 24:llä komennolla `npm test`. Neljä testiä koskee Matomo-käynnistystä, tietojen rajaamista, paikallisen seurannan estämistä ja selosteiden linkkejä sekä versioita.

### Selaintestit

Chromium 149 ja Playwright suorittivat testit paikallisilla julkaisutiedostoilla. Testiympäristössä sivusto avattiin HTTPS-osoitteessa sekä juuresta että alikansiosta. Matomo-palvelun vastaukset simuloitiin tai estettiin. Testikäyntejä ei lähetetty Meitan palveluun.

| Leveys | Sijainti | Matomo | Tulos |
| --- | --- | --- | --- |
| 1366 px | Juuri | Testivastaus | Läpäisty |
| 320 px | Alikansio | Testivastaus | Läpäisty |
| 390 px | Juuri | Estetty | Läpäisty |
| 1366 px | Alikansio | Estetty | Läpäisty |

- Kontiolahden valinta, talousarviovuoden vaihto ja kaikki neljä näkymää toimivat. Vuosi säilyi selaimessa selostesivuilla käynnin jälkeen. Excel-lataus tuotti avattavan XLSX-paketin, jossa oli työkirjan rakenne.
- Näkymissä ja selostesivuilla ei ollut koko sivun vaakavieritystä. Tietosuojalinkki avautui näppäimistöllä, ja ohituslinkki siirsi kohdistuksen pääsisältöön. Saavutettavuuspalautteen sähköpostiosoite ja Webropol-linkki säilyivät.
- Testivastaus sai pääsivun latauksessa yhden sivukäynnin tunnuksella 171. Sisäinen navigointi ei monistanut sivukäyntejä. Webropol-linkin avaus testattiin simuloidulla linkkiseurannalla. Otsikko, sivuosoite ja lähetetyt komennot tarkistettiin. Tietosuoja- ja saavutettavuussivut eivät käynnistäneet seurantaa.

### Rajaukset

Testit eivät osoita, miten Meitan todellinen Matomo-kirjasto, evästeasetukset, mahdollinen suostumuksenhallinta tai palvelimen tietojen säilytys toimivat tuotannossa. Julkaisun tarkistusohjeet ovat [README-tiedostossa](README.md#julkaisun-tarkistus). Testaus ei sisällä uutta kattavaa saavutettavuusarviointia.

---

## Versio 1.2.1 – 11.12.2026

- `npm test`: **28/28 läpäisty** (25 aiempaa toiminnallista testiä sekä 3 saavutettavuuden regressiotestiä).
- Chromium 144 / Playwright: 14 aluevalintaa × neljä näkymää × kaksi näyttöleveyttä (1366/320 px), 112/112 ilman koko sivun vaakavieritystä. Kontiolahden asetusten molemmat laskentatilat tarkistettu lisäksi 683/390 px leveydellä. Tekstivälit 1,5 / 0,12 em / 0,16 em / 2 em: kaikki neljä Kontiolahden näkymää, avatut taulukot ja sektoridialogi 320 px.
- Virheviestin kenttäyhteys ja invalid-tila, ilmoitusten live-alueet, sektorivuositaulukon otsikot selaimen saavutettavuuspuussa; tuonnin, kumoamisen ja varmuuskopion palautuksen jälkeen kohdistus main-alueelle. Ohituslinkki, navigointi sekä sektoridialogin Enter/Tab/Shift+Tab/Escape testattu.
- Excel-vienti muodostui, otsikkorivi kiinnitetty, 13 sektoria ja yhteensä-rivi, ei yhdistettyjä soluja. Chromiumin `tagged=True`-tulostus tuotti nelisivuisen A4-vaaka-PDF:n, jossa on tagirakenne; rakenteen tarkistuksessa myös varoituksia. Ei PDF/UA- tai Excel-saavutettavuuden hyväksyntää.
- Päästöaineisto, laskenta, liikennevaloraja, Excelin tuonti ja vienti, logot sekä JSZip tavutasolla ennallaan. Tarkempi raportti: `SAAVUTETTAVUUSARVIOINTI.md`; näkymä- ja AX-otannan tulokset: `tests/saavutettavuus-tulokset.json`.
- Selain esti HTTP-osoitteeseen siirtymisen. Testattu lähdekoodista koostettu itsenäinen HTML-versio. Varsinainen GitHub Pages -julkaisu, ruudunlukija, Edgen todellinen zoom ja kontrastiteema, automaattinen saavutettavuuslaajennus sekä asiakirjojen saavutettavuus tarkistettava täydentävillä testeillä. Käyttäjä ilmoitti 11.12.2026, että kokeilut olivat kunnossa; yksittäisiä testituloksia ei toimitettu. Seloste viimeisteltiin julkaisua varten siten, ettei vahvistamattomia tarkistuksia esitetä läpäistyiksi. GitHub-julkaisua ei ole tehty.

---

## Aiemman version 1.2 testaus (historia)

- `npm test`: 25/25 testiä läpäisty alkuperäisellä kuntien päästöaineistolla. Liikennevalojen rajatestit päivitetty 1 kt CO₂e:n ylitysrajaan, mukaan lukien nollatavoite ja täsmälleen 1 kt:n ylitys. Alkuperäiset laskenta- ja validointitestit säilytetty.
- Chromiumissa testattu samasta lähdekoodista koottu itsenäinen HTML-versio: kuntavalinta, neljä näkymää, sektorin dialogi, näppäimistökohdistus, lähderivi, käyttöohje, logot ja palautesivu (itsenäisessä versiossa dialogina), Excel-vienti, synteettisellä ALas-rakenteisella Excelillä muun kunnan tuonti ja kumoaminen sekä tulostus. Näytön leveydet 390 ja 320 px eivät aiheuttaneet sektorinäkymässä koko sivun vaakavieritystä.
- Kontiolahden oletusasetuksilla laaditussa A4-vaakaraportissa on neljä sivua; vuosittainen taulukko, EU-tunnus ja versiotieto ovat mukana. Tulosteen sisällön ja sivutuksen tarkistus ei osoita PDF:n saavutettavuusvaatimusten täyttymistä. Testituloste ei ollut tagitettu PDF.
- Päästöaineisto, lähdeaineiston auditointitiedot, varsinaiset laskentakaavat ja Excel-tuonti säilytetty. Lähteen tiedostonimi ja päivämäärät säilytetty sisäisessä aineistossa jäljitettävyyttä varten, mutta poistettu varsinaisista lähdetiedoista ja vientien lähdeluettelosta. Tuonnin esikatselu näyttää edelleen valittavan tiedoston nimen.
- Alkuperäisistä toimitetuista WebP-tunnuksista palautettu PNG-tiedostot sovelluksen käyttämiin nimiin. Tunnusten mittasuhteita tai värejä ei muutettu. Alatunnisteessa käytetään toimitettua mustaa, läpinäkyvää EU-tunnusta ja yläpalkissa alkuperäistä valkoista tunnusta.

- Uusi musta EU-tunnus tarkistettu Chromiumissa 1366, 390 ja 320 pikselin levyisessä näkymässä sekä tulostusmediassa: kuvat latautuvat, EU-tunnus on hankelogoa korkeampi, tausta läpinäkyvä, eikä koko sivu ylitä näkymän leveyttä.

### Version 1.2 testauksen rajaukset

Selainympäristö esti tiedosto- ja paikallispalvelinosoitteiden avaamisen. Itsenäinen HTML-versio testattiin lataamalla sama itsenäinen HTML selaimen dokumenttiin. Varsinaisen GitHub Pages -julkaisun HTTP-lataus, selaimen paikallisen tallennuksen pysyvyys, PNG-vienti, ruudunlukijakäyttö ja kattava saavutettavuusarviointi on vielä varmistettava. Testaa myös uuden verkkotunnuksen käyttöönotto: selaimen aiempi paikallinen aineisto ei siirry automaattisesti osoitteesta toiseen. Ota varmuuskopio.

GitHub-julkaisua ei ole tehty. Testaus ei osoita täydellistä WCAG-vaatimustenmukaisuutta. Ajantasainen saavutettavuusseloste on tiedostossa `saavutettavuus.html`.
