/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

// Skriv koden for oppgave 2 her

const tilStandPlen = "Nyklippet";

const plenAntallGangerKlippet = 3;

const trengerPlenKlipping = false;

let planteSort = "Vanlig gress";

let plenStikkord = ["Grønn", "frisk", "livlig"];

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

// Skriv koden for oppgave 3 her

const ti = 5+5

const antallDagerIukenMinusHelg = 7-2

let deleRettferdig = 10/2

let månedGangerTolv = 30*12

let antallDagerLevd = 9000

antallDagerLevd += 1

antallDagerLevd++

antallDagerTil90 = 21900

antallDagerTil90 -= 1

antallDagerTil90 --

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

// Skriv koden for oppgave 4 her

//4.1

if (userName) {
    reply = "Brukernavn er ikke tomt.";
}
else {
    reply = "Brukernavn er tomt.";
}

//4.2

if (userAge >= 18) {
    reply = "Bruker er 18 år eller eldre.";
}

//4.3

if (!userIsBlocked) {
    reply = "Bruker er ikke blokkert.";
}

//4.4

if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
    userIsLoggedIn = true;
    goToPage = "/home";
    console.log("Innlogging godtatt, velkommen + userName);"
} else {
    console.log("Innlogging mislyktes. Vennligst se om informasjonen du har lagt inn fyller alle krav.");
}








/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = false;

const userTitle = userMale ? "Mr." : "Mrs.";

console.log(userTitle);
