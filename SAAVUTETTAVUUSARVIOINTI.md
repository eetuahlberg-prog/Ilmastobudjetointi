# Ilmastobudjetti – versio 1.2.1: tekninen saavutettavuuden itsearviointi

**Päivä:** 11.12.2026  
**Palveluntarjoaja:** Pohjois-Karjalan maakuntaliitto, Ilmastovisio-hanke.  
**Vaihe:** tekninen itsearviointi, korjausten uusintatestaus ja käyttäjän yleinen hyväksyntä kokeilujen jälkeen. Yksittäisiä täydentäviä testituloksia ei ole dokumentoitu. Ei ulkopuolinen auditointi eikä todistus WCAG- tai EN 301 549 -vaatimustenmukaisuudesta.  
**Arviointikohde:** versio 1.2.1, joka on koottu toimitetusta version 1.2 julkaisu-ZIP:stä (alkuperäisen ZIP:n SHA-256 `e0132e2a9b628dde8516933f7e971df29df0f1f1910437c2bf67347d2703051f`).

## 1. Menetelmä ja rajaus

Aiempi 11.12.2026 version 1.2 tekninen arviointi oli kriteerikohtainen WCAG 2.1 A/AA -itsearviointi. Tähän dokumenttiin on koottu sen havainnot sekä version 1.2.1 korjaukset ja uusintatestien tulokset. Matriisissa on kaikki 50 A- ja AA-kriteeriä; **OK otannassa** ei tarkoita koko palvelun vaatimustenmukaisuuden todistamista.

- Lähdekoodi ja dokumentit: korjausten kohdennettu tarkastus, vertailu alkuperäiseen ZIP-tiedostoon.
- Toiminnalliset Node.js-testit: 28/28 läpäisty: alkuperäiset 25 testiä sekä kolme uutta saavutettavuuden regressiotestiä. Kuntien päästöaineisto ja laskentakoodi säilyivät.
- Chromium 144 / Playwright: 14 aluevalintaa (maakunta ja 13 kuntaa), neljä näkymää, kaksi näyttöleveyttä (1366/320 CSS px). Lisäksi Kontiolahden asetusten 683/390 px leveydet, molemmat laskentatilat, teksti- ja näppäimistökokeet, varmuuskopion palautus, muun kunnan ALas-rakenteinen testituonti, kaavion vuositaulukot, Excel-raportti ja PDF-tulostus.
- Chromiumin saavutettavuuspuu: kentän nimi, invalid-tila, virheen kuvaus, live-alueiden rooli ja ominaisuudet sekä sektorivuositaulukon otsikot. Tämä on selaimen ohjelmallisen tiedon tarkastus, ei ruudunlukijan kuuntelemista.
- Todellisen HTTP-osoitteen avaaminen estyi selaimen ympäristörajoituksen vuoksi (`ERR_BLOCKED_BY_ADMINISTRATOR`). Siksi testaus tehtiin version lähdekoodista koostetulla itsenäisellä HTML-versiolla, ei julkaistulla GitHub Pages -sivulla. Itsenäisen version palautesivu avataan dialogina; julkaisuversiossa se on erillinen HTML-sivu. Julkaisuympäristön lataus, tallennuksen pysyvyys ja selainten väliset erot jäävät tarkistettaviksi.
- Axe-core/WAVE/Accessibility Insights ei ollut käytettävissä. Käyttäjä voi täydentää arvioinnin omassa Edgessä. Windowsin Lukijaa/NVDA:ta ei käytetty tässä ympäristössä. Käyttäjä ilmoitti 11.12.2026, että kokeilut olivat kunnossa. Yksittäisiä testituloksia ei saatu; matriisin avoimia kohtia ei siksi merkitä läpäistyiksi tämän yleisen palautteen perusteella.

## 2. Todetut puutteet, korjaukset ja uusintatestit

| Tunnus | Alkuperäinen havainto | Tehty korjaus | Uusintatestin tulos |
|---|---|---|---|
| H1 / 1.4.10 | Asetusnäkymä 388 px, kun näyttö 320 px. | Joustavat ruudukot ja kentät, tekstien rivitys; taulukoiden oma vieritys säilyy. | 112/112 näkymää ilman koko sivun vaakavieritystä 1366/320 px. Kontiolahden molemmat asetustilat myös 390/683 px. |
| H2 / 1.4.11 | Kenttärajat alle 3:1. | Reunus #6d7880; virhetila erottuu tummalla reunuksella ja tekstillä. | Reunuksen laskennallinen kontrasti valkoisella 4.52:1, vaalealla taustalla 4.22:1; CSS ja toteutunut väri tarkistettu. |
| H3 / 2.4.3 | Hyväksytyn tuonnin jälkeen kohdistus BODY-elementillä. | Yhteinen renderAfterAction-kohdistus main-alueelle. | Muun kunnan Excel-tuonti, kumoaminen ja varmuuskopion palautus: aktiivinen elementti main. |
| H4 / 4.1.3 | Maakunnan varmuuskopioesikatselusta puuttui live-alue. | aria-live=polite ja aria-atomic, pysyvä tilaviestien statusalue. | Esikatselun attribuutti ja palautuksen ilmoitus tarkistettu; ruudunlukijalla kuunteleminen avoin. |
| H5 / 1.3.1, 3.3.1, 4.1.2 | Virheellinen kenttä ei ollut ohjelmallisesti yhdistetty virheviestiin. | aria-invalid ja aria-describedby; muun kunnan tuonnissa kohdistus ensimmäiseen virheelliseen kenttään. | 101 %, liian aikainen tavoitevuosi, puuttuvat tavoitteet, virheen korjaaminen ja Chromiumin AX-puu tarkistettu. |
| H6 / 1.1.1, 1.4.1 | Pinottu kaavio perustui sektoriväreihin. | Kaikki vuosittaiset sektoritoteumat erillisessä nimetyssä HTML-taulukossa; rivi- ja sarakeotsikot. | 13 sektorisaraketta ja vuosisarake; saavutettavuuspuussa Kulutussähkö-sarake ja 2024-rivi tunnistuvat. |
| H7 / 1.4.12 | Suurennetut tekstivälit leventivät 320 px asetuksia. | Joustavat kentät sekä otsikon ja logon rivitys. | Kontiolahden neljä näkymää 320 px, avatut kaaviotaulukot ja käyttöohje, sektoridialogi: ei ulkoista vaakavieritystä. Asetukset myös 390/683/1366 px. |

### Muut uusintatestit

- Näppäimistö: Tabilla ohituslinkki, Enterillä pääsisältöön, navigointilinkillä main-alueelle. Sektori-ikkuna avautui Enterillä, Tab ja Shift+Tab toimivat, Escape sulki ja kohdistus palautui avaajaan. Kaikkia tiedostovalitsimia ei testattu pelkällä näppäimistöllä.
- Virheen tilat: kaksi samanaikaista virhettä jäävät näkyviin, yhden korjaaminen ei peitä toista. Kelvollinen syöte poistaa kentän virhetilan. Laskennan yhteenveto ilmoitetaan kohteliaalla live-alueella, kun käyttäjä vahvistaa muutoksen.
- Excel: selaimen vientitoiminto tuotti XLSX-tiedoston. Ensimmäisellä välilehdellä oli 9 nimettyä otsikkosaraketta, 13 sektoria ja yhteensä-rivi, ylin otsikkorivi kiinnitetty, ei yhdistettyjä soluja. Vientikoodia ei muutettu; Microsoft Excelin helppokäyttöisyystarkistus ja ruudunlukija vielä tehtävä.
- PDF: Chromiumin tulostusrajapinnalla `tagged=True` muodostui nelisivuinen A4-vaaka-PDF. `pdfinfo` tunnisti tagirakenteen, `pdfinfo -struct` näytti mm. otsikoita ja kuvarakenteita mutta ilmoitti myös Strong-tagien rakennevaroituksia. Tämä ei ole PDF/UA-validointi eikä osoita käyttäjän Edgen PDF-tulosteen saavutettavuutta. Käytä HTML-raporttia ja -taulukoita vaihtoehtona. Tulostus- ja Excel-vientilogiikkaa ei muutettu.

## 3. WCAG 2.1 A/AA – kriteerikohtainen matriisi

**OK otannassa:** tarkastetussa sisällössä ei todettu kyseisen kriteerin puutetta. Ei tarkoita kaikkien tilojen täydellistä hyväksyntää.  
**Puute:** todettu korjattava havainto.  
**Avoin:** tarkistusta ei ole tehty riittävästi tai havainto vaatii lisätestiä.  
**Ei sovellu otannassa:** kriteerin edellyttämää sisältöä tai toimintoa ei havaittu.

| Kriteeri | Taso | Tila | Perustelu / jatkotarkistus |
|---|---|---|---|
| 1.1.1 Ei-tekstuaalinen sisältö | A | OK otannassa | Logojen alt-tekstit, kaavion nimi sekä kokonais- ja sektorivuositaulukot saatavilla. PNG- ja PDF-viennit erikseen. |
| 1.2.1 Pelkkä audio tai video | A | Ei sovellu otannassa | Ei ääni- tai videosisältöä. |
| 1.2.2 Tekstitys (tallennettu) | A | Ei sovellu otannassa | Ei videoita. |
| 1.2.3 Kuvailutulkkaus tai mediavastine | A | Ei sovellu otannassa | Ei videoita. |
| 1.2.4 Tekstitys (suora lähetys) | AA | Ei sovellu otannassa | Ei suoria lähetyksiä. |
| 1.2.5 Kuvailutulkkaus (tallennettu) | AA | Ei sovellu otannassa | Ei videoita. |
| 1.3.1 Informaatio ja suhteet | A | OK otannassa | Kentän nimi, virheviitteen kuvaus ja invalid-tila vahvistettu Chromiumin saavutettavuuspuussa; uuden vuositaulukon rivi- ja sarakeotsikot tunnistuvat. Asiakirjat erikseen. |
| 1.3.2 Merkitykseen vaikuttava järjestys | A | Avoin | DOM-rakenne ja reitit otannassa; ruudunlukijan todellinen lukujärjestys varmistamatta. |
| 1.3.3 Aistinvaraiset ominaispiirteet | A | OK otannassa | Ohjeet eivät perustu vain väriin tai sijaintiin; liikennevalot nimetty. |
| 1.3.4 Näytön suunta | AA | OK otannassa | Ei suuntalukitusta; eri näkymäleveydet kokeiltu. Laitetestit avoinna. |
| 1.3.5 Syötteen tarkoitus | AA | Ei sovellu otannassa | Ei henkilökohtaisten tunniste- tai yhteystietojen syöttökenttiä. |
| 1.4.1 Värien käyttö | A | OK otannassa | Liikennevalojen tekstivastineet ja erillinen HTML-taulukko kaikille kaavion sektoritoteumille. Kaavion visuaalinen kontrasti ja asiakirjat erikseen. |
| 1.4.2 Audion kontrollointi | A | Ei sovellu otannassa | Ei automaattista ääntä. |
| 1.4.3 Kontrasti (minimi) | AA | OK otannassa | Rajattu normaalitilan tekstikontrastitesti ei löytänyt alituksia. Muut tilat ja kuvatekstit tarkistettava. |
| 1.4.4 Tekstin koon muuttaminen | AA | Avoin | Leveyksiä testattu; aito 200 % selaimen zoom ja kaikki toiminnot varmistamatta. |
| 1.4.5 Tekstiä esittävät kuvat | AA | OK otannassa | Logot tunnuksia; muu käyttöliittymä HTML-tekstiä. PNG-vientien vaihtoehdot erikseen. |
| 1.4.10 Responsiivisuus | AA | OK uusintatestin otannassa | Maakunta ja 13 kuntaa, neljä reittiä, leveydet 1366 ja 320 px: 112/112 ilman koko sivun vaakavieritystä. Kontiolahden automaattinen ja sektoritila lisäksi 683/390 px. Taulukot ja kaavio vierivät omissa alueissaan. |
| 1.4.11 Ei-tekstimuotoisen sisällön kontrasti | AA | Korjattu, otanta | Kenttien reunus #6d7880: kontrasti valkoiseen 4.52:1, vaaleaan #f7f7f7-taustaan 4.22:1. Kaaviot, natiiviohjainten tilat ja pakotetut värit vielä erikseen. |
| 1.4.12 Tekstin muotoilun muutokset | AA | OK uusintatestin otannassa | Kontiolahden neljä reittiä 320 px: riviväli 1,5, kirjainväli 0,12 em, sanaväli 0,16 em, kappaleväli 2 em; avatut taulukot ja sektori-ikkuna eivät leventäneet sivua/dialogia. Myös asetukset 390/683/1366 px. Kaikkia tiloja ei testattu. |
| 1.4.13 Sisältö osoitettaessa tai kohdistettaessa | AA | Avoin | Kaavion selaimen omien SVG-vihjeiden sekä mahdollisten muiden hover/focus-sisältöjen tarkistus. |
| 2.1.1 Näppäimistö | A | Avoin | Keskeisiä ohjaimia ja sektori-ikkunaa kokeiltu; kaikkia polkuja ei suoritettu vain näppäimistöllä. |
| 2.1.2 Ei näppäimistöansaa | A | OK otannassa | Sektori-ikkuna: Enter, Shift+Tab, Tab ja Escape; kohdistus palautui sektoripainikkeeseen. Muut polut Windowsissa. |
| 2.1.4 Yhden merkin pikanäppäimet | A | Ei sovellu otannassa | Ei tällaisia pikanäppäimiä. |
| 2.2.1 Säädettävä ajoitus | A | Avoin | Ei havaittu aikarajoitettua tehtävää; lyhyt toast-ilmoitus ja mahdollinen tiedon menetys tarkistettava. |
| 2.2.2 Keskeytä, pysäytä, piilota | A | Ei sovellu otannassa | Ei pitkäkestoista automaattisesti liikkuvaa sisältöä. |
| 2.3.1 Kolme välähdystä tai alle | A | OK otannassa | Ei havaittu välähdyksiä tai vilkkuvaa sisältöä. |
| 2.4.1 Ohita lohkot | A | OK otannassa | Ohituslinkki näkyy ensimmäisellä Tabilla ja toimii. |
| 2.4.2 Sivuotsikot | A | OK otannassa | Dokumentin nimi muuttuu valitun kunnan/vuoden mukaan; palautesivulla oma title. |
| 2.4.3 Kohdistusjärjestys | A | OK uusintatestin otannassa | Muun kunnan Excel-tuonnin hyväksyntä, kumoaminen ja varmuuskopion palautus siirtävät kohdistuksen main-alueelle. Sama korjaus yhteisessä aineiston tuonnissa ja vahvistetuissa palautustoiminnoissa. |
| 2.4.4 Linkin tarkoitus (kontekstissa) | A | OK otannassa | Navigaation, lähteen ja palautteen linkkitekstit kuvaavat tarkoitusta. |
| 2.4.5 Useita tapoja | AA | Avoin | Neljä näkymää samassa sovelluksessa; arvioi navigointi ja prosessipoikkeusten soveltuvuus. |
| 2.4.6 Otsikot ja nimilaput | AA | OK otannassa | Kunta, talousarviovuosi, navigaatio, sektoriotsikot ja dialogin nimi tunnistuvat. |
| 2.4.7 Näkyvä kohdistus | AA | OK otannassa | Ohituslinkki ja main-kohdistus toimivat; CSS määrittää 3 px kohdistusrajan. Kaikkia tiloja ei testattu. |
| 2.5.1 Osoitineleet | A | OK otannassa | Tiedoston pudottamiselle on tavallinen tiedostovalitsin. |
| 2.5.2 Osoittimen peruutus | A | Avoin | Natiivit ohjaimet; pudotus- ja hyväksyntätoiminnot tarkistettava kokonaan. |
| 2.5.3 Nimilappu nimessä | A | OK otannassa | Tarkastettujen ohjainten näkyvät nimet sisältyvät saavutettaviin nimiin. |
| 2.5.4 Liikkeen aktivointi | A | Ei sovellu otannassa | Ei laitteen liikkeeseen perustuvaa toimintoa. |
| 3.1.1 Sivun kieli | A | OK otannassa | `lang="fi"`. |
| 3.1.2 Osien kieli | AA | OK otannassa | Pääsisältö suomeksi; ei havaittu pitkää vieraskielistä sisältöä. |
| 3.2.1 Kohdistettaessa | A | OK otannassa | Kohdistaminen ei itsessään vaihtanut näkymää testipoluissa. |
| 3.2.2 Syöte | A | Avoin | Tavoitteiden muutokset tallentuvat automaattisesti; syötteen aiheuttamien muutosten ennakoitavuus varmistettava. |
| 3.2.3 Johdonmukainen navigointi | AA | OK otannassa | Päävalikko pysyy samana neljässä näkymässä. |
| 3.2.4 Johdonmukainen merkitseminen | AA | OK otannassa | Päästöbudjetin ja vientien nimitykset johdonmukaisia otannassa. |
| 3.3.1 Virheen tunnistaminen | A | OK uusintatestin otannassa | 101 % ja virheellinen tavoitevuosi antavat sanalliset virheet ja aria-invalid/aria-describedby-viittauksen. Muu kunta: puuttuvat tavoitteet ilmoitetaan ja kohdistus siirtyy virheelliseen kenttään. |
| 3.3.2 Nimilaput tai ohjeet | A | OK otannassa | Valintojen ja pääasiallisten syöttökenttien ohjeet/nimet olemassa. |
| 3.3.3 Virheen korjausehdotus | AA | OK uusintatestin otannassa | Virheviesteissä sallittu tavoitevuosi/vähennys, puuttuvat tiedot ja korjausohje. Korjattu kenttä vapautuu virhetilasta. |
| 3.3.4 Virheiden ennaltaehkäisy | AA | OK otannassa | Excelin esikatselu, hyväksyntä, palautuksen vahvistus ja kumoaminen testattu; kaikkia tuotantokäytön muutospolkuja ei suoritettu ruudunlukijalla. |
| 4.1.1 Jäsentäminen | A | OK otannassa | Päällekkäisiä tunnisteita ei havaittu. WCAG 2.1:n nykyinen huomautus: kriteeri on vanhentunut HTML/XML-sisällöissä. |
| 4.1.2 Nimi, rooli, arvo | A | OK uusintatestin otannassa | Chromiumin saavutettavuuspuu: nimet, virheellinen tila ja virheen kuvaus. Ruudunlukijan toiminta vielä testattava. |
| 4.1.3 Tilasta kertovat viestit | AA | Korjattu, käyttäjätesti avoin | Maakunnan varmuuskopioesikatselun live-alue, pysyvä role=status onnistumisviesteille ja asetusten yhteenveto syötön vahvistuessa. Chromiumissa live- ja atomic-ominaisuudet sekä ilmoitusten tekstit näkyvät; ääneen ilmoittamista ei vielä todettu. |

## 4. EN 301 549, avoimet tarkistukset ja seloste

- Varmista todellisessa Windows Edge -ympäristössä ruudunlukija, zoom 200 % ja tarvittaessa 400 %, pakotetut värit, näppäimistöpolut, dialogit sekä dynaamisten virheiden ja tilaviestien ääneen ilmoittaminen.
- Jos organisaatio sallii selainlaajennukset, tee Accessibility Insights for Web -tarkastus (FastPass ja Needs review, tarvittaessa Assessment) varsinaisella julkaisuosoitteella. Automatiikka ei korvaa manuaalista arviointia.
- Asiakirjojen soveltuvat EN 301 549:n vaatimukset (luku 10), mahdollinen sisällöntuotantotyökalun arviointi (11.8) sekä tuki ja dokumentaatio (luku 12) ovat edelleen osin avoimia. Tarkista Excelin helppokäyttöisyys ja käyttäjän selaimessa tallennettu PDF. Jos vienti ei ole saavutettava, kirjaa tarkka puute ja tarjoa HTML-vaihtoehto; ei automaattista poikkeusta pelkästään vaihtoehdon vuoksi.
- `saavutettavuus.html` sisältää 11.12.2026 julkaisua varten viimeistellyn saavutettavuusselosteen. Arvio on, että palvelu vastaa suurilta osin saavutettavuusvaatimuksia. Selosteessa kuvataan tiedostovientien havaitut rajoitukset ja jäljellä oleva arvioinnin epävarmuus, palautekanava sekä valvontaviranomaisen yhteystiedot. Palveluntarjoaja vastaa selosteen ajantasaisuudesta. Vahvistamattomia kohtia ei merkitä läpäistyiksi.
- Arvioinnin voi tehdä organisaation itsearviointina. Palaute käsitellään 14 vuorokauden määräajassa; saavutettavuusseloste pidetään ajan tasalla.

## 5. Säilytetty alkuperäinen toiminnallisuus

Päästöaineisto, lähdeauditointitiedot, varsinainen laskenta (`src/core.js`, `src/additions.js`), tuonti (`src/importer.js`), muun kunnan tietomalli ja kumoamislogiikka (`src/custom.js`), vienti (`src/exports.js`), JSZip ja logot on verrattu tavutasolla version 1.2 ZIP-tiedostoon. Käyttöliittymäkoodi, CSS, versiotieto, testit ja dokumentaatio muuttuvat. Julkaisuversio säilyttää saman paikallisen tallennuksen avaimen ja julkaistun päästöaineiston version; itsenäinen HTML-versio käyttää erillistä testausavainta.

## Lähteet

- Traficom: [Verkkosivuston kattavan valvonnan tarkastusohje](https://www.saavutettavuusvaatimukset.fi/fi/kattavan-valvonnan-tarkastusohjeet/verkkosivuston-kattavan-valvonnan-tarkastusohje).
- Traficom: [Tietoa saavutettavuusselosteesta](https://www.saavutettavuusvaatimukset.fi/fi/tietoa-saavutettavuusselosteesta), [täytä saavutettavuusseloste](https://www.saavutettavuusvaatimukset.fi/fi/tayta-saavutettavuusseloste), [UKK](https://www.saavutettavuusvaatimukset.fi/fi/ukk-saavutettavuusseloste).
- W3C: [WCAG 2.1](https://www.w3.org/TR/WCAG21/).
- Microsoft: [Narrator, scan mode](https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-3-using-scan-mode), [Excelin helppokäyttöisyystarkistus](https://support.microsoft.com/fi-fi/accessibility/office-accessibility/improve-accessibility-with-the-accessibility-checker).
- [Accessibility Insights for Web, FastPass](https://accessibilityinsights.io/docs/web/getstarted/fastpass/).
- Version 1.2 tekninen arviointi 11.12.2026 ja version 1.2.1 uusintatestien tulokset (Chromium / Playwright ja Node.js).

## Täydennys 14.12.2026, versio 1.2.3

Tietosuojaselosteen linkit, ohituslinkin kohdistus ja sivun mahtuminen 320, 390 ja 1366 pikselin levyisiin selainikkunoihin tarkistettiin Chromiumissa. [Testausraportti](TESTAUS.md) kuvaa otannan. Alkuperäisen itsearvioinnin kohteena oli versio 1.2.1. Täydennys ei sisällä uutta koko palvelun WCAG-arviointia.
