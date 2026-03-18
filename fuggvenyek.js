import { tablazatMegjelenit } from "./tablazatMegjelenit.js";

export function rendezesEsemenykezelok(lista, tablazatElem) {
  let nevNov = true;
  let nemzNov = true;
  let gyozNov = true;

  document.querySelector("#nev").addEventListener("click", () => {
    lista.sort((a, b) => {
      if (a.nev < b.nev) return nevNov ? -1 : 1;
      if (a.nev > b.nev) return nevNov ? 1 : -1;
      return 0;
    });
    nevNov = !nevNov;
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#nemzetiseg").addEventListener("click", () => {
    lista.sort((a, b) => {
      if (a.nemzetiseg < b.nemzetiseg) return nemzNov ? -1 : 1;
      if (a.nemzetiseg > b.nemzetiseg) return nemzNov ? 1 : -1;
      return 0;
    });
    nemzNov = !nemzNov;
    tablazatMegjelenit(lista, tablazatElem);
  });

  document.querySelector("#gyozelmek").addEventListener("click", () => {
    lista.sort((a, b) =>
      gyozNov
        ? a.gyozelmek_szama - b.gyozelmek_szama
        : b.gyozelmek_szama - a.gyozelmek_szama,
    );
    gyozNov = !gyozNov;
    tablazatMegjelenit(lista, tablazatElem);
  });
}

export function poziciok() {
  let lep1Elem = document.getElementById("pozicio1");
  let lep2Elem = document.getElementById("pozicio2");

  let gombElem = document.getElementById("gomb");
  gombElem.addEventListener("click", function () {
    let lep1 = lep1Elem.value;
    let lep2 = lep2Elem.value;
    console.log(lep1, lep2);
    utesEllenorzes(lep1, lep2);
  });
}

export function utesEllenorzes(lep1, lep2) {
  let o1 = lep1[0];
  let s1 = lep1[1];
  let o2 = lep2[0];
  let s2 = lep2[1];

  switch (o1) {
    case "a":
      o2 = 1;
      break;
    case "b":
      o2 = 2;
      break;
    case "c":
      o2 = 3;
      break;
    case "d":
      o2 = 4;
      break;
    case "e":
      o2 = 5;
      break;
    case "f":
      o2 = 6;
      break;
    case "g":
      o2 = 7;
      break;
    case "h":
      o2 = 8;
      break;
  }

  if (o1 === o2) {
    return true;
  } else if (s1 === s2) {
    return true;
  } else if (Math.abs(o1 - o2) === Math.abs(s1 - s2)) {
    return true;
  } else {
    return false;
  }
  
}





