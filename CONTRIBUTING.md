# Miten voit auttaa Pojua

Kiitos, että haluat auttaa! Poju on yhteinen projekti, ja jokainen korjaus auttaa seuraavaa aloittelijaa.

## Helpoimmat tavat auttaa

- **Kerro, missä jumituit.** Avaa [Issue](../../issues) tai kirjoita sivun alla olevaan keskusteluun. Kerro, millä sivulla ja missä askeleessa jumituit. Tämä on arvokkain palaute.
- **Korjaa kirjoitusvirhe tai epäselvä kohta.** Jokaisella sivulla on ✏️-painike, josta pääset muokkaamaan sivua suoraan GitHubissa.
- **Lähetä kuvakaappaus.** Jos jonkin ohjelman näkymä on muuttunut, uusi kuva auttaa paljon. Lue ensin kohta *Kuvat* alta.

## Isommat muutokset

1. Avaa ensin Issue ja kerro, mitä haluaisit tehdä, esimerkiksi uusi polku tai uusi sivu. Näin kukaan ei tee samaa työtä turhaan.
2. Tee muutokset omaan haaraasi ja avaa pull request.
3. Ylläpitäjä lukee muutoksen ja yhdistää sen, kun se on valmis. Mikään ei mene sivustolle ilman tarkistusta.

## Kirjoitusohje

**Kirjoita aloittelijalle.** Kuvittele lukijaksi ihminen, joka ei ole koskaan avannut komentoriviä ja jännittää vähän.

- **Selkeä suomi.** Lyhyet lauseet. Yksi asia kerrallaan. Polku 1 kirjoitetaan [selkokielellä](https://selkokeskus.fi/selkokieli/).
- **Selitä jokainen vieras sana** ensimmäisellä kerralla ja lisää se [sanastoon](docs/sanasto.md). Englanninkielinen termi kirjoitetaan sulkuihin: *näytönohjaimen muisti (VRAM)*.
- **Älä oleta mitään.** ”Avaa terminaali” ei riitä. Kerro, miten se avataan, ja näytä kuva.
- **Selitä jokainen komento.** Kerro, mitä komento tekee ja miksi se on turvallinen. Ei koskaan `curl ... | bash` -tyyppisiä komentoja, joiden sisältöä lukija ei näe.
- **Kerro rehellinen aika-arvio.** ”Varaa ilta” on parempi kuin ”5 minuuttia”, jos aloittelijalta oikeasti kuluu ilta.
- **Jaa omat jumiutumisesi.** ”Tämä jumitti minuakin, ja ratkaisu oli…” rohkaisee lukijaa.
- **Ole puolueeton.** Kun esittelet tekoälypalveluita tai ohjelmia, kerro useammasta vaihtoehdosta äläkä mainosta yhtä.
- **Pidä sivut lyhyinä.** Jos sivu kasvaa pitkäksi, jaa se kahdeksi.

Jokainen askel noudattaa pohjaa [`Templates/askel.md`](Templates/askel.md).

## Asettelu: mobiili ensin

Suunnittele ensin puhelimelle. Leveä näyttö saa saman sisällön levitettynä.

- **Suora ketju (A → B → C):** käytä kuvakeriviä, älä Mermaid-kaaviota. Se näkyy puhelimessa allekkain ja tietokoneella yhtenä rivinä:

    ```markdown
    <div class="ketju" markdown>

    - 🎤 Mikrofoni
    - 🌐 Selain
    - 🤖 Tekoäly

    </div>
    ```

    Pidä tekstit lyhyinä (1–3 sanaa) ja laatikoita enintään viisi.

- **Haarautuva kaavio (kyllä/ei-valintoja, paluunuolia):** Mermaid, aina pystysuunnassa (`flowchart TD`). Tietokoneella sen leveys rajataan automaattisesti.
- **Askelsivu: kaksi paneelia.** Jokainen askelsivu jakautuu 🖼️ kuvapaneeliin ja 📝 ohjepaneeliin (pohja: `Templates/askel.md`). Kuva pysyy aina näkyvissä: vaakanäytöllä vasemmalla, pystynäytöllä ruudun yläosassa. Ohjeet vierivät sen vieressä tai alla, ja ↓-nuoli näyttää, että tekstiä on lisää. Vieritettävää aluetta on vain yksi, koko sivu, jotta kukaan ei eksy laatikon sisään.
    - Kuvapaneeliin tulee **yksi kuva**, joka näyttää, miltä ruudun pitäisi askeleen aikana näyttää. Neliön tai pystykuvan muotoinen kuva sopii parhaiten.
- **Puhelimesta otettu kuvakaappaus muualla sivulla:** lisää perään `{ .puhelinkuva }`, niin kuva näkyy tietokoneellakin puhelimen kokoisena:

    ```markdown
    ![Selain kysyy lupaa mikrofonille](../kuvat/polku-1/mikrofonilupa.png){ .puhelinkuva }
    ```

- **Tietokoneen kuvakaappaus:** tavalliseen tapaan, ilman luokkaa.

## Kuvat

- Kuvat tallennetaan kansioon `docs/kuvat/<polku>/`. Käytä kuvaavia nimiä, esimerkiksi `open-webui-kirjautuminen.png`.
- **Peitä kuvista kaikki tunnistettava:** IP-osoitteet, MAC-osoitteet, käyttäjä- ja konenimet, sähköpostit ja salasanakentät. Käytä peittämiseen yhtenäistä laatikkoa, ei sumennusta, koska sumennuksen voi joskus purkaa.
- Lisää jokaiseen kuvaan vaihtoehtoinen teksti (alt-teksti), joka kertoo, mitä kuvassa näkyy. Ruudunlukijaa käyttävä lukija tarvitsee sitä.
- Mieluummin kaavio kuin pitkä selitys.

## Turvallisuus

- **Ei salaisuuksia:** ei salasanoja, avaimia, tokeneita eikä julkisia IP-osoitteita.
- **Esimerkkiosoitteet:** käytä vain yleisiä esimerkkiosoitteita, kuten `192.168.10.x`. Älä käytä oman verkkosi osoitteita.
- **Varoitukset:** jos askeleessa voi rikkoa jotain tai menettää tietoja, kirjoita varoitus ennen askelta, ei sen jälkeen.

## Käytösohje

Ole ystävällinen. Kukaan ei ole tyhmä, koska ei osaa jotain. Poju on olemassa juuri siksi.
