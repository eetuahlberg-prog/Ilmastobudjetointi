# Ilmastobudjetti

**Versio 1.2.1** · Pohjois-Karjalan maakuntaliitto

[Avaa verkkotyökalu](https://eetuahlberg-prog.github.io/Ilmastobudjetointi/)

Ilmastobudjetti on Ilmastovisio-hankkeessa kehitetty verkkotyökalu kuntien ilmastobudjetoinnin valmisteluun ja päästökehityksen seurantaan. Työkalu perustuu Pohjois-Karjalan kunnille laadittuun ilmastobudjetoinnin malliin.

## Käyttötarkoitus

- Tarkastele Pohjois-Karjalan 13 kunnan, koko maakunnan tai Excelistä tuodun muun kunnan päästökehitystä.
- Muodosta lineaarinen päästöbudjetti valitulla lähtövuodella, tavoitevuodella ja vähennystavoitteella. Voit määritellä myös sektorikohtaiset tavoitteet.
- Vertaa päästöjen toteumaa tavoiteuraan, tarkastele sektoritaulukoita ja kaavioita sekä muodosta raportti.
- Päivitä päästöaineisto Syken Excel-tiedostoista. Lataa taulukoita Excel- ja CSV-muodossa, kaavioita PNG-kuvina ja raportteja selaimen tulostustoiminnolla PDF-tiedostoina.

Työkalu käsittelee ilmastobudjetin päästöosuutta. Siinä ei kirjata toimenpiteitä, investointeja tai talousarvion kustannuksia.

## Käyttö

1. Valitse alue ja talousarviovuosi.
2. Avaa **Asetukset ja aineisto**. Tarkista kunnan päätetty ilmastotavoite, lähtövuosi, tavoitevuosi ja vähennystavoite. Merkitse asetukset tarkistetuiksi. Pohjois-Karjalan kuntien päästötiedot ovat valmiina. Muulle kunnalle valitse **Muu kunta**, tuo sen Excel-tiedosto ja määrittele tavoitteet.
3. Tarkastele yhteenvetoa ja sektorikohtaista päästöbudjettia. Kaavion vuosittaiset luvut ja kaikkien 13 sektorin toteumat voi avata taulukkona. Sektorin nimestä avautuu sektorikohtainen tarkastelu.
4. Avaa **Raportti**. Valitse **Tulosta / tallenna PDF** ja selaimen tulostusvalikosta PDF, A4 vaaka ja taustagrafiikat. Tarvittaessa lataa myös Excel-, CSV- tai PNG-tiedostot.
5. Säilytä muutokset **Lataa päivitetty data** -toiminnolla. Varmuuskopion voi palauttaa asetuksista.

## Aineisto ja laskenta

Lähde: [Suomen ympäristökeskus / Hiilineutraalisuomi](https://paastot.hiilineutraalisuomi.fi/), Hinku-laskenta ilman päästöhyvityksiä. Käytettävä yksikkö on kt CO₂e (kilotonnia hiilidioksidiekvivalenttia). Viimeisin toteumavuosi näkyy tuloksissa.

Päästöbudjetti muodostuu lähtövuoden tallennetusta päästötasosta ja käyttäjän määrittämästä lineaarisesta vähennyksestä tavoitevuoteen. Pohjois-Karjalan kuntien 65 prosentin oletus on tekninen lähtöasetus, ei vahvistettu kuntakohtainen tavoite. Maakunnan toteumat ja tavoiteurat lasketaan kuntien summana; muun kunnan aineisto ei sisälly maakuntasummaan. Lähteen kokonaispäästö ja sektorisumma voivat poiketa pyöristysten vuoksi. Laskenta säilyttää tämän eron. Tavoiteura on suunnittelu- ja seurantaväline, ei päästöennuste.

Liikennevalot vertaavat viimeisimmän toteumavuoden päästöjä saman vuoden tavoiteuraan (myös sektoritavoitteiden vertailussa käytetään samaa rajaa):

| Tila | Ehto |
| --- | --- |
| Vihreä | Toteuma on tavoiteuralla tai sen alapuolella. |
| Keltainen | Toteuma ylittää tavoiteuran enintään 1 kt CO₂e. |
| Punainen | Toteuma ylittää tavoiteuran yli 1 kt CO₂e. |
| Harmaa | Vertailua ei voida tehdä. |

## Tietojen päivitys ja tallennus

Lataa Syken päästöpalvelusta `.xlsx`-tiedosto valinnalla Hinku-laskenta ilman hyvityksiä. Työkalu lukee KHK-päästöt-välilehden. Pohjois-Karjalan kuntien aineistoja voi tuoda enintään 13 kerrallaan, muun kunnan aineistoja yhden kerrallaan. Tarkista esikatselu ennen hyväksymistä. Uuden päästöaineiston tuonti säilyttää tallennetun tavoiteuran; lähtötason voi tarvittaessa päivittää erikseen. Viimeisimmän lisäyksen tai tuonnin voi kumota.

Sivusto toimii selaimessa ilman kirjautumista tai sovelluksen omaa tietokantaa. Tuodut aineistot ja asetukset käsitellään selaimessa. Muutokset tallentuvat selaimen paikalliseen tallennustilaan eivätkä automaattisesti päivity julkiseen aineistoon. Lataa JSON-varmuuskopio ennen selaintietojen poistamista, laitteen tai verkkotunnuksen vaihtamista. Tarkista varmuuskopion sisältö ennen mahdollista julkaisua; se voi sisältää käyttäjän lisäämää aineistoa.

## Tekninen rakenne ja ylläpito

Työkalu on staattinen HTML-, CSS- ja JavaScript-sovellus. Ulkoasu on tiedostossa `assets/styles.css`. Corbel, Segoe UI ja Arial ovat laitteella olevia fontteja; fontteja ei ladata Google Fontsista. Erillistä typografia- tai teematiedostoa ei tarvita.

| Tiedosto tai kansio | Sisältö |
| --- | --- |
| `index.html` | Käyttöliittymä ja käyttöohje |
| `assets/` | Tyylit ja tunnukset |
| `src/app.js` | Käyttöliittymä ja tapahtumankäsittely |
| `src/core.js`, `src/additions.js` | Laskenta, maakuntasummat ja liikennevalot |
| `src/importer.js`, `src/custom.js`, `src/exports.js` | Tuonti, muun kunnan tiedot, kumoaminen ja vienti |
| `data/dataset.json` | Julkaistu päästöaineisto ja tavoiteasetukset |
| `data/source-audit.json` | Aineiston tekninen jäljitettävyys |
| `vendor/` | Paikallinen JSZip 3.10.1 -kirjasto ja lisenssi |
| `tests/`, `scripts/` | Automaattitestit ja paikallinen kehityspalvelin |
| `saavutettavuus.html` | Saavutettavuusseloste ja palautekanava |

Paikalliseen testaukseen tarvitaan Node.js (suositus 20 tai uudempi). Käynnistä repositorion juuresta `npm run dev` ja avaa selaimessa `http://localhost:4173/`. Suorita automaattitestit komennolla `npm test`. Tiedostoja ei tarvitse kääntää eikä sovellus vaadi npm-riippuvuuksien asentamista. Älä avaa repositorion `index.html`-tiedostoa suoraan tiedostona, koska moduulit ja aineiston lataus tarvitsevat HTTP-palvelimen.

Julkaisu tapahtuu GitHub Pagesissa. Säilytä hakemistorakenne. Julkisen päästöaineiston päivityksessä tarkistetaan ja korvataan `data/dataset.json`. Käyttäjien aiemmat paikalliset tiedot säilyvät selaimessa; uusi julkaistu aineisto voidaan ottaa käyttöön asetuksista. Muutokset kuvataan tiedostossa `CHANGELOG.md` ja testauksen rajaukset tiedostossa `TESTAUS.md`.

## Palaute ja saavutettavuus

Käyttäjäpalaute ja kehitysehdotukset: [Webropol-palautekysely](https://link.webropolsurveys.com/S/7FD1600D7C5E4A76).

Saavutettavuuspalaute: Eetu Ahlberg, Pohjois-Karjalan maakuntaliitto · [eetu.ahlberg@pohjois-karjala.fi](mailto:eetu.ahlberg@pohjois-karjala.fi). [Saavutettavuusseloste ja saavutettavuuspalaute](saavutettavuus.html). Tekninen itsearviointi ja havaitut korjaukset on dokumentoitu tiedostossa [SAAVUTETTAVUUSARVIOINTI.md](SAAVUTETTAVUUSARVIOINTI.md). Seloste perustuu itsearviointiin. Palvelun arvioidaan vastaavan suurilta osin saavutettavuusvaatimuksia; tiedostovientien saavutettavuus ja ruudunlukijoiden toimivuus kaikissa käyttötilanteissa eivät ole kattavasti varmistettuja. Seloste pidetään ajan tasalla.

## Toteutus ja rahoitus

Ilmastovisio – Uutta kasvua ilmastotyöllä Pohjois-Karjalaan -hanke, Pohjois-Karjalan maakuntaliitto. Työkalun kehittämistä on rahoitettu Euroopan unionin oikeudenmukaisen siirtymän rahastosta (JTF).
