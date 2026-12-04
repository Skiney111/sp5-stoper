import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.css";
const KLUCZ_PAMIECI = "stopwatch";
function wczytajStanZPamieci() {
 const zapisanyTekst = localStorage.getItem(KLUCZ_PAMIECI);
 if (zapisanyTekst !== null) {
   try {
     const zapisaneDane = JSON.parse(zapisanyTekst);
     const odczytaneSekundy =
       typeof zapisaneDane.seconds === "number" ? zapisaneDane.seconds : 0;
     const odczytaneOkrazenia = Array.isArray(zapisaneDane.laps)
       ? zapisaneDane.laps
       : [];
     console.log(
       `Przywrócono: ${odczytaneSekundy} s, okrążeń: ${odczytaneOkrazenia.length}`
     );
     return {
       seconds: odczytaneSekundy,
       laps: odczytaneOkrazenia,
     };
   } catch {
     return {
       seconds: 0,
       laps: [],
     };
   }
 }
 return {
   seconds: 0,
   laps: [],
 };
}
function App() {
 const [stanPoczatkowy] = useState(wczytajStanZPamieci);
 const [sekundy, setSekundy] = useState(stanPoczatkowy.seconds);
 const [czyDziala, setCzyDziala] = useState(false);
 const [okrazenia, setOkrazenia] = useState(stanPoczatkowy.laps);
 useEffect(() => {
   if (!czyDziala) {
     return;
   }
   const identyfikatorInterwalu = setInterval(() => {
     setSekundy((poprzednieSekundy) => poprzednieSekundy + 1);
   }, 1000);
   return () => {
     clearInterval(identyfikatorInterwalu);
   };
 }, [czyDziala]);
 function zapiszStanWPamieci(aktualneSekundy, aktualneOkrazenia) {
   const obiektDoZapisu = {
     seconds: aktualneSekundy,
     laps: aktualneOkrazenia,
   };
   localStorage.setItem(KLUCZ_PAMIECI, JSON.stringify(obiektDoZapisu));
 }
 function uruchomStoper() {
   setCzyDziala(true);
 }
 function zatrzymajStoper() {
   setCzyDziala(false);
   zapiszStanWPamieci(sekundy, okrazenia);
 }
 function resetujStoper() {
   setCzyDziala(false);
   setSekundy(0);
   setOkrazenia([]);
   console.log([]);
   zapiszStanWPamieci(0, []);
 }
 function zapiszOkrazenie() {
   const noweOkrazenia = [...okrazenia, sekundy];
   setOkrazenia(noweOkrazenia);
   console.log(noweOkrazenia);
   zapiszStanWPamieci(sekundy, noweOkrazenia);
 }
 function wyczyscPamiec() {
   setCzyDziala(false);
   setSekundy(0);
   setOkrazenia([]);
   localStorage.removeItem(KLUCZ_PAMIECI);
   console.log("Pamięć wyczyszczona");
 }
 return(
<div className="container mt-4">
<h2>Stoper</h2>
<h1 className="display-4">{sekundy} s</h1>
<div className="btn-group mb-3" role="group" aria-label="Sterowanie stoperem">
  <button type="button" className="btn btn-success" onClick={uruchomStoper} disabled={czyDziala}>Start</button>
  <button type="button" className="btn btn-danger" onClick={zatrzymajStoper} disabled={!czyDziala}>Stop</button>
  <button type="button" className="btn btn-secondary" onClick={resetujStoper}>Reset</button>
  <button type="button" className="btn btn-info" onClick={zapiszOkrazenie} disabled={!czyDziala}>Okrążenie</button>
</div>
<div className="mb-3">
  <button type="button" className="btn btn-outline-danger"onClick={wyczyscPamiec}>Wyczyść pamięć</button>
</div>
<ol className="list-group list-group-numbered">
       {okrazenia.map((czasOkrazenia, indeks) => (
  <li key={indeks} className="list-group-item">
            {czasOkrazenia} s
  </li>
       ))}
</ol>
</div>
 );
}
export default App;
 