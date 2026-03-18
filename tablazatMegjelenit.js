export function tablazatMegjelenit(lista, tablazatElem) {
  tablazatElem.innerHTML = "";

  lista.forEach((s) => {
    tablazatElem.innerHTML += `
      <tr>
        <td>${s.nev}</td>
        <td>${s.nemzetiseg}</td>
        <td>${s.gyozelmek_szama}</td>
      </tr>
    `;
  });
}
