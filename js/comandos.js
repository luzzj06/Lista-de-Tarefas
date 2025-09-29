let input = document.getElementById("inputTarefa");
let btnadd = document.getElementById("btn-add");
let main = document.getElementById("arealista");
let contador = 0;

function addTarefa() {
    let valorinput = input.value.trim();

    if (valorinput !== "") {
        ++contador;

        let novoitem = `
        <div id="${contador}" class="item">
            <div class="item-icone">
                <i id="icone_${contador}" class="mdi mdi-circle-outline"></i>
            </div>

            <div onclick="marcartarefa(${contador})" class="item-nome">${valorinput}</div>

            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete">Deletar</button>
            </div>
        </div>`;

        main.innerHTML += novoitem;

        input.value = "";
        input.focus();
    }
}

// deletar item
function deletar(id) {
    document.getElementById(id).remove();
}

// marcar tarefa
function marcartarefa(id) {
    var item = document.getElementById(id);
    var icone = document.getElementById(`icone_${id}`);

    if (!item.classList.contains("clicado")) {
        item.classList.add("clicado");
        icone.classList.remove("mdi-circle-outline");
        icone.classList.add("mdi-check-circle");
    } else {
        item.classList.remove("clicado");
        icone.classList.remove("mdi-check-circle");
        icone.classList.add("mdi-circle-outline");
    }
}

// enter também adiciona item
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        btnadd.click();
    }
});
