import { tablazatMegjelenit } from "./tablazatMegjelenit.js";

export function rendezesEsemenykezelok(lista, tablazatElem) {
  document.querySelector("#nev_no").addEventListener("click", () => {
    lista.sort((a, b) => a.nev.localeCompare(b.nev));
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#nev_csokk").addEventListener("click", () => {
    lista.sort((a, b) => b.nev.localeCompare(a.nev));
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#nemz_no").addEventListener("click", () => {
    lista.sort((a, b) => a.nemzetiseg.localeCompare(b.nemzetiseg));
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#nemz_csokk").addEventListener("click", () => {
    lista.sort((a, b) => b.nemzetiseg.localeCompare(a.nemzetiseg));
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#gyoz_no").addEventListener("click", () => {
    lista.sort((a, b) => a.gyozelmek_szama - b.gyozelmek_szama);
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#gyoz_csokk").addEventListener("click", () => {
    lista.sort((a, b) => b.gyozelmek_szama - a.gyozelmek_szama);
    tablazatMegjelenit(lista, tablazatElem);
  });
}