## Over dit project

Game of Life was mijn tweede project tijdens mijn stage bij BSG, direct na de personeelsadministratie. Het was een vaste opdracht van de stage. Eerlijk gezegd zag ik er enorm tegenop. De opdracht vond ik heel abstract: ik begreep niet goed wat de bedoeling was, en zag er ook niet meteen de zin van in. Totdat ik begon. Vanaf het moment dat de eerste cellen over het scherm bewogen, was ik verkocht.

Het Game of Life is in 1970 bedacht door de wiskundige John Conway. Het is geen spel dat je kunt winnen. Het is een speelveld van cellen die leven of sterven volgens een paar eenvoudige regels. En uit die eenvoudige regels ontstaan verrassend levendige patronen.

## De regels

Elke cel kijkt naar zijn acht buren:

- Een levende cel met **twee of drie** levende buren blijft leven.
- Een lege cel met **precies drie** levende buren komt tot leven.
- Alle andere cellen sterven of blijven leeg.

## De Java-versie

Tijdens mijn stage bouwde ik het spel in Java, met een Swing-venster. Het venster opent gemaximaliseerd en past zich aan de grootte van het scherm aan. Onderin zit een bedieningspaneel, waarmee je onder andere instelt:

- de **vertraging** tussen twee generaties,
- de **celgrootte**,
- de **dichtheid** waarmee het veld willekeurig wordt gevuld,
- de **categorie** van de patronen en het **patroon** zelf.

De patronen heb ik opgeslagen in een enum-klasse, elk als een array. Met de knoppen kun je het veld willekeurig vullen, alle patronen tegelijk laten zien, of een willekeurig patroon op een willekeurige plek laten verschijnen. En je kunt tekenen met de muis: je kiest een patroon, en met een klik zet je precies dat patroon op het veld.

## De live demo

Java draait niet in de browser. Daarom heb ik het spel voor deze website vertaald naar JavaScript. Bovenaan deze pagina kun je het meteen uitproberen: cellen tekenen, een patroon kiezen, de snelheid instellen, en op Start drukken. Bij het openen staat het Gosper glider gun klaar: een beroemd patroon dat eindeloos kleine "gliders" afschiet.

## Hoe het werkt

- **Twee speelvelden:** alle cellen moeten tegelijk veranderen. Als ik het veld direct zou aanpassen, zouden de eerste cellen de berekening van de volgende beïnvloeden. Daarom bereken ik elke nieuwe generatie in een tweede veld, en wissel ik de twee daarna gewoon om.
- **Een veld zonder randen:** wat er rechts uit het veld loopt, komt links weer binnen. Zo kunnen gliders eindeloos doorvliegen.
- **Een spoor:** cellen die net zijn doodgegaan, blijven even zichtbaar als een vaag spoor. Zo zie je de beweging, ook als het spel stilstaat.

## Wat ik heb geleerd

Vooral dit: een opdracht die abstract lijkt, wordt duidelijk zodra je begint. De betekenis kwam tijdens het bouwen, niet ervoor.

**Het lastigst** vond ik het indelen van de code. Hoeveel klassen heb ik nodig? Waar sla ik de patronen op? Gebruik ik een enum, of is dat helemaal niet handig? Daar heb ik lang over nagedacht, voordat ik koos voor een enum-klasse met de patronen als arrays.

**Het leukst** vond ik het programmeren van de patronen: ze willekeurig op het veld plaatsen, en een code bedenken die alle patronen naast elkaar zet en ze toch binnen het veld houdt. Ook het tekenen met de muis vond ik heel leuk. Daarvoor schreef ik een MouseAdapter: een klik zet het gekozen patroon met zijn midden precies onder de muisaanwijzer, en tijdens het slepen wordt hooguit elke 50 milliseconden een nieuw patroon gestempeld. Anders zouden er bij één beweging tientallen patronen over elkaar heen komen.

Alles was nieuw voor mij, en juist dat maakte het zo gaaf.
