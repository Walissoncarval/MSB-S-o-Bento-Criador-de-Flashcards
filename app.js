// SISTEMA DE CRIAR FLASHCARDS
// Salva no navegador (localStorage)

let lista = JSON.parse(localStorage.getItem("flashcards")) || [];

function salvarCard() {
  const card = {
    materia: document.getElementById("materia").value,
    assunto: document.getElementById("assunto").value,
    afirmacao: document.getElementById("afirmacao").value,
    dica: document.getElementById("dica").value,
    resposta: document.getElementById("resposta").value,
    embasamento: document.getElementById("embasamento").value
  };

  lista.push(card);

  localStorage.setItem("flashcards", JSON.stringify(lista));

  alert("Flashcard salvo com sucesso!");

  mostrarLista();
}

function mostrarLista() {
  let box = document.getElementById("lista");
  box.innerHTML = "";

  lista.forEach((c, i) => {
    box.innerHTML += `
      <div class="card-box">
        <div class="preview-title">${c.materia}</div>
        <div class="assunto-box">${c.assunto}</div>
        <div class="text-box"><b>Afirmação:</b> ${c.afirmacao}</div>
        <div class="text-box"><b>Resposta:</b> ${c.resposta}</div>
        <div class="text-box"><b>Dica:</b> ${c.dica}</div>
        <div class="text-box"><b>Embasamento:</b> ${c.embasamento}</div>

        <button onclick="apagar(${i})" style="background:#ff4444">Excluir</button>
      </div>
    `;
  });
}

function apagar(i) {
  if (confirm("Deseja realmente excluir este flashcard?")) {
    lista.splice(i, 1);
    localStorage.setItem("flashcards", JSON.stringify(lista));
    mostrarLista();
  }
}

// Exportar JSON
function exportar() {
  let dados = JSON.stringify(lista, null, 4);
  let blob = new Blob([dados], { type: "application/json" });

  let url = URL.createObjectURL(blob);

  let a = document.createElement("a");
  a.href = url;
  a.download = "flashcards_metodo_sao_bento.json";
  a.click();
}

// Importar JSON
function importarArquivo(event) {
  let file = event.target.files[0];
  let reader = new FileReader();

  reader.onload = function (e) {
    let dados = JSON.parse(e.target.result);
    lista = dados;
    localStorage.setItem("flashcards", JSON.stringify(lista));
    mostrarLista();
  };

  reader.readAsText(file);
}
