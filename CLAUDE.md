# Ohjeet Claudelle (Kalle): Poju

Poju on Kain avoin, suomenkielinen tekoälyopas aloittelijoille. Sivusto on MkDocs Material GitHub Pagesissa, ja tavoitteena on osoite poju.fi. Lue ensin `README.md` (visio ja polut) ja `CONTRIBUTING.md` (kirjoitusohje, kuvat ja turvallisuus). Ne ovat tämän projektin säännöt myös sinulle.

## Tärkeimmät periaatteet

- **Kevyt ja visuaalinen.** Poju on tarkoituksella vastapaino Kain raskaammille projekteille (hl-hq ja Saija). Jos ratkaisu tuntuu raskaalta, etsi kevyempi.
- **Kieli on suomi.** Kaikki sivut, kommentit ja commit-viestit kirjoitetaan suomeksi. Polku 1 kirjoitetaan selkokielellä.
- **Lukija on aloittelija.** Kirjoita aloittelijalle, joka jännittää. Selitä jokainen komento ja jokainen vieras sana, ja lisää termit `docs/sanasto.md`:hen.
- **Jokainen askel noudattaa pohjaa** `Templates/askel.md`: Mitä ja miksi → Kuva → Tee näin → ✅ Tarkista → 🆘 Jos jumitut → 💬 Kysy tekoälyltä.
- **Ota kaaviot Mermaidilla** ja pidä ne yksinkertaisina, enintään noin seitsemän laatikkoa.
- **Ole puolueeton.** Esittele useita tekoälypalveluita ja ohjelmia. Älä suosi yhtä, äläkä suosi Claudea.

## hl-hq:n sisällön käyttö

Polku 4 perustuu Kain yksityiseen hl-hq-vaultiin. Sieltä **ei kopioida mitään sellaisenaan**:

- Sisältö yleistetään esimerkkiosoitteilla (`192.168.10.x`) ja geneerisillä konenimillä (`ai-palvelin`, `palomuuri`).
- Pois jätetään MAC-osoitteet, todelliset IP-osoitteet, sarjanumerot, Kain nimi ja käyttäjätunnukset, kotitalouden laitteet, Backlog, Changelog sekä tiedot tunnetuista heikkouksista tai vuotaneista tunnuksista.
- Jos olet epävarma, kysy Kailta ennen kuin kirjoitat.

## Ei koskaan

- Salasanoja, avaimia, tokeneita tai julkisia IP-osoitteita.
- Kain kuvakaappauksia, joista tunnisteita ei ole peitetty.
- Seurantaa, analytiikkaa, evästeitä tai mainoksia sivustolle.
- `curl ... | bash` -tyyppisiä asennusohjeita.

## Git-työnkulku (Kai päättää, mitä `main`-haaraan menee)

- Älä koskaan pushaa `main`-haaraan, yhdistä sitä tai muuta sitä GitHub-työkaluilla.
- Tee commitit lyhyin, kuvaavin viestein session `claude/...`-haaraan, pushaa haara ja avaa pull request `main`-haaraan Kain tarkistettavaksi.
- Älä koskaan yhdistä pull requestia itse.
- Ennen pull requestia aja `mkdocs build --strict`, jotta rikkinäiset linkit ja kuvat löytyvät.
