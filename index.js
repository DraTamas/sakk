import { SAKKLISTA } from "./adatok.js";
import { tablazatMegjelenit } from "./tablazatMegjelenit.js";
import { rendezesEsemenykezelok } from "./fuggvenyek.js";
import { poziciok } from "./fuggvenyek.js";
import { utesEllenorzes } from "./fuggvenyek.js";

const tbody = document.getElementById("adatok");

tablazatMegjelenit(SAKKLISTA, tbody);
rendezesEsemenykezelok(SAKKLISTA, tbody);

