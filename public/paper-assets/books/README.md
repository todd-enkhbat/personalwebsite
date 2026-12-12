# Book cover sources

## Reading list

The default collection is a snapshot of Worldview’s Bookshelf, including the wishlist, in saved order. To refresh, update `app/data/worldviewBooks.ts` with just the bibliographic information, editorial descriptions and public links. Keep personal notes and reading status out of the public data.

Twenty-three jackets are original website designs. They pair paintings and prints with type and a personal binding. The links lead to related editions or catalog records. Four books reuse existing cover images (The Prince, The Human Condition, Time and Chance, and The Souls of Black Folk).

The illustrations in `art/` are local WebP versions of the works below. The site uses details of those images on the jackets and as backgrounds.

| Local asset | Wikimedia Commons source and credits |
| --- | --- |
| `rome.webp` | [Cole Thomas The Consummation The Course of the Empire 1836](https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Consummation_The_Course_of_the_Empire_1836.jpg) |
| `spirit.webp` | [Caspar David Friedrich - Wanderer above the Sea of Fog](https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg) |
| `fountainhead.webp` | [The Metropolis of Tomorrow - 55 - New York. Wall Street](https://commons.wikimedia.org/wiki/File:The_Metropolis_of_Tomorrow_-_55_-_New_York._Wall_Street.png) |
| `alexander.webp` | [Albrecht Altdorfer, The Battle of Alexander at Issus](https://commons.wikimedia.org/wiki/File:Albrecht_Altdorfer%2C_The_Battle_of_Alexander_at_Issus.jpg) |
| `wittgenstein.webp` | [Vilhelm Hammershøi - Interior from Strandgade with Sunlight on the Floor](https://commons.wikimedia.org/wiki/File:Vilhelm_Hammersh%C3%B8i_-_Interior_from_Strandgade_with_Sunlight_on_the_Floor.jpg) |
| `physics.webp` | [Starry Night Over the Rhone](https://commons.wikimedia.org/wiki/File:Starry_Night_Over_the_Rhone.jpg) |
| `seneca.webp` | [Cole Thomas The Course of Empire Desolation 1836](https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_Desolation_1836.jpg) |
| `ethics.webp` | [Raphael-School-of-Athens](https://commons.wikimedia.org/wiki/File:Raphael-School-of-Athens.jpg) |
| `history.webp` | [Turner - The Fighting Temeraire](https://commons.wikimedia.org/wiki/File:Turner_-_The_Fighting_Temeraire.jpg) |
| `darwin.webp` | [Frederic Edwin Church - The Heart of the Andes](https://commons.wikimedia.org/wiki/File:Frederic_Edwin_Church_-_The_Heart_of_the_Andes.jpg) |
| `changes.webp` | [Xsxlt fankuan](https://commons.wikimedia.org/wiki/File:Xsxlt_fankuan.jpg) |
| `strategy.webp` | [David napoleon](https://commons.wikimedia.org/wiki/File:David_napoleon.jpg) |
| `probability.webp` | [Cellarius Harmonia Macrocosmica - Planisphaerium Copernicanum](https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Planisphaerium_Copernicanum.jpg) |
| `letters.webp` | [Giovanni Battista Piranesi - Veduta with the Temple of Jove - Google Art Project](https://commons.wikimedia.org/wiki/File:Giovanni_Battista_Piranesi_-_Veduta_with_the_Temple_of_Jove_-_Google_Art_Project.jpg) |
| `city.webp` | [Mosque of Sultan Hassan, Cairo-David Roberts](https://commons.wikimedia.org/wiki/File:Mosque_of_Sultan_Hassan%2C_Cairo-David_Roberts.jpg) |
| `morals.webp` | [Alexander Nasmyth - View of the City of Edinburgh - Google Art Project](https://commons.wikimedia.org/wiki/File:Alexander_Nasmyth_-_View_of_the_City_of_Edinburgh_-_Google_Art_Project.jpg) |
| `france.webp` | [Anonyme - Prise de la Bastille](https://commons.wikimedia.org/wiki/File:Anonyme_-_Prise_de_la_Bastille.jpg) |
| `law.webp` | [The Burning of the Houses of Lords and Commons, 16 October, 1834, by J. M. W. Turner](https://commons.wikimedia.org/wiki/File:The_Burning_of_the_Houses_of_Lords_and_Commons%2C_16_October%2C_1834%2C_by_J._M._W._Turner.jpg) |
| `panopticon.webp` | [The Drawbridge, from Carceri d'invenzione (Imaginary Prisons) MET DP828200](https://commons.wikimedia.org/wiki/File:The_Drawbridge%2C_from_Carceri_d'invenzione_%28Imaginary_Prisons%29_MET_DP828200.jpg) |
| `mother.webp` | [ElminaCastle1668](https://commons.wikimedia.org/wiki/File:ElminaCastle1668.jpg) |
| `spinoza.webp` | [Jacob Isaacksz. van Ruisdael - View of Haarlem](https://commons.wikimedia.org/wiki/File:Jacob_Isaacksz._van_Ruisdael_-_View_of_Haarlem.jpg) |
| `anti.webp` | [Wassily Kandinsky Composition VIII](https://commons.wikimedia.org/wiki/File:Wassily_Kandinsky_Composition_VIII.jpg) |
| `nomad.webp` | [Albert Bierstadt - The Rocky Mountains, Lander's Peak](https://commons.wikimedia.org/wiki/File:Albert_Bierstadt_-_The_Rocky_Mountains%2C_Lander's_Peak.jpg) |
| `himalaya.webp` | [Edward Lear - Kangchenjunga from Darjeeling - Google Art Project](https://commons.wikimedia.org/wiki/File:Edward_Lear_-_Kangchenjunga_from_Darjeeling_-_Google_Art_Project.jpg) |
| `duBois.webp` | [Winslow Homer - The Cotton Pickers, 1876](https://commons.wikimedia.org/wiki/File:Winslow_Homer_-_The_Cotton_Pickers%2C_1876.jpg) |

## Columbia and featured covers

The Columbia collection uses the verified edition artwork in `curated/`. The earlier mapping is in `index.json`. Exact ISBNs, binding, publisher, image dimensions, selected-edition links, proportions and rendering finishes are in `app/data/bookEditions.json`.

The October 14, 2026 audit selected 20 hardcover editions and 15 paperbacks, preserving the correct works and distinguishing collected editions and abridgments. Images were optimized to WebP at their native aspect ratios, with a maximum height of 1800 pixels and no enlargement. Three original sources remain modest: Deliverance from Error (318 × 500), City of Ladies (430 × 648), and Second Treatise (328 × 500). Their native size is preserved.

The complete per-book provenance is recorded in `cover-audit.json`. Some flat jackets use matching publisher-supplied digital artwork; the selected physical editions were separately verified. The earlier cover assets and historical `manifest.json` remain for reference.

The featured books use the curated edition of *What Is Art?* and these four covers.

- `dispossessed-featured.jpg`: [Ursula K. Le Guin’s official site](https://www.ursulakleguin.com/novels-and-collections), 50th anniversary edition.
- `nomos-of-the-earth.jpg`: [Telos Press](https://www.telospress.com/store/-p17898060), original publisher artwork.
- `human-condition-featured.jpg`: [University of Chicago Press](https://press.uchicago.edu/ucp/books/book/chicago/H/bo29137972.html), 60th anniversary edition.
- `time-and-chance-featured.jpg`: [ThriftBooks](https://www.thriftbooks.com/w/time-and-chance_david-z-albert/1782431/), illustrated Harvard University Press edition.

The top header’s original transparent `ink-mark.png` is used for the personal foil/deboss treatment on the book backs and endpapers. Back-cover treatments are personal library designs, rather than reproductions of the publishers’ back covers.
