# Poju 🧑‍🔧

**Tekoäly tutuksi suomeksi, askel kerrallaan.**

Poju on avoin, suomenkielinen ja visuaalinen opas kaikille, jotka haluavat aloittaa tekoälyn käytön tai rakentaa oman tekoälyn. Lähtötaso ei ratkaise: Poju sopii koululaiselle, pelaajalle, isovanhemmalle ja kotilabran rakentajalle.

Poju on apuri, jolta uskaltaa kysyä. Missä tahansa vaiheessa saa pysähtyä ja kysyä lisää.

> Sivusto: `poju.fi` (tulossa). Siihen asti GitHub Pages -osoitteessa.

---

## Miksi Poju?

Tekoäly- ja kotilabraoppaat ovat yleensä englanniksi ja kokeneille kirjoitettuja. Ne olettavat, että lukija osaa komentorivin, tietää mitä VRAM tarkoittaa ja uskaltaa ajaa komentoja, joita ei ymmärrä. Moni jättää aloittamatta, koska kynnys tuntuu liian korkealta.

Poju madaltaa kynnystä. Se on kirjoitettu aloittelijan näkökulmasta, ja sen on kirjoittanut ihminen, joka oli itse aloittelija vasta äsken.

Poju on tarkoituksella **kevyt vastapaino** raskaammille projekteille (hl-hq-kotilabra ja Saija):

| | Poju |
|---|---|
| **Visuaalinen** | Kuva tai kaavio jokaisessa askeleessa |
| **Kevyt** | Yksi sivu luetaan muutamassa minuutissa, yksi asia kerrallaan |
| **Nopeasti käytettävissä** | Ei rekisteröitymistä, ei asennuksia sivuston käyttöön |
| **Hyödyllinen** | Jokainen polku vie lukijan johonkin, mikä oikeasti toimii |
| **Avoin** | Kuka tahansa voi ehdottaa korjauksia ja kirjoittaa uusia polkuja |

---

## Kenelle?

Etusivu kysyy muutaman kysymyksen isoilla painikkeilla, eikä kirjoittamista tarvita. Vastausten perusteella Poju ehdottaa sopivaa polkua.

| Polku | Kenelle | Esimerkkikäyttäjä | Mihin päästään |
|---|---|---|---|
| **1. Tekoäly selaimessa** | Ei halua asentaa mitään | Isoäiti, joka ei koske näppäimistöön eikä puhu englantia | Puhuu tekoälylle suomeksi ja kuulee vastauksen |
| **2. Tekoäly peruskoneella** | Tavallinen kannettava ilman näytönohjainta | Koululainen, joka käyttää pilvitekoälyä | Käyttää tekoälyä fiksusti ja turvallisesti ja kokeilee pientä omaa mallia |
| **3. Oma tekoäly pelikoneella** | Tehokas PC ja näytönohjain | Pelaaja | Ajaa kielimallia omalla koneella ilman pilveä |
| **4. Oma kotilabra** | Haluaa rakentaa enemmän | Harrastaja, joka uskaltaa | Oma AI-palvelin, eristetty verkko, varmuuskopiot |

---

## Miltä yksi askel näyttää

Jokainen askel noudattaa samaa kaavaa (pohja: [`Templates/askel.md`](Templates/askel.md)):

1. **Mitä teemme ja miksi:** yksi tai kaksi lausetta.
2. **Kuva:** kuvakaappaus tai kaavio.
3. **Tee näin:** lyhyet, numeroidut ohjeet.
4. **✅ Tarkista:** näin tiedät, että askel onnistui.
5. **🆘 Jos jumitut:** yleisimmät ongelmat ja korjaukset.
6. **💬 Kysy tekoälyltä:** valmis kysymys, jonka voi kopioida tekoälyavustajalle.

---

## Tekniikka

- **[MkDocs Material](https://squidfunk.github.io/mkdocs-material/):** sivut kirjoitetaan Markdownina, ja teemassa on suomenkielinen käyttöliittymä ja haku.
- **Mermaid-kaaviot** kirjoitetaan suoraan Markdowniin, joten niitä on helppo muokata.
- **GitHub Pages ja GitHub Actions:** jokainen hyväksytty muutos julkaistaan automaattisesti.
- **Ei seurantaa eikä mainoksia:** sivustolla ei ole analytiikkaa, evästeitä eikä kirjautumista.

## Rakenne

```
docs/
  index.md            Etusivu: "Voiko Poju auttaa sinua?"
  polku-1-selain/     Tekoäly selaimessa
  polku-2-peruskone/  Tekoäly peruskoneella
  polku-3-pelikone/   Oma tekoäly pelikoneella
  polku-4-kotilabra/  Oma kotilabra
  sanasto.md          Suomi–englanti-sanasto
  kuvat/              Kuvat ja kuvakaappaukset
Templates/            Sivupohjat
```

---

## Haluatko auttaa?

Kiva! Lue [CONTRIBUTING.md](CONTRIBUTING.md). Sinun ei tarvitse olla asiantuntija. Itse asiassa juuri aloittelijan huomiot ovat arvokkaimpia: jos jokin kohta jumitti sinut, se jumittaa muitakin.

## Lisenssi

- Teksti ja kuvat: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fi). Saat käyttää ja muokata, kunhan mainitset lähteen ja jaat samalla lisenssillä.
- Koodi ja komentoesimerkit: MIT.
