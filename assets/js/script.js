//Atribuição de elementos HTML para uma variável
let contador = 0;
let input = document.getElementById('input-tarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista');

//Função para adicionar tarefa
function addTarefa() {

    //Pegar o valor digitado no input
    let valorInput = input.value;

    //validacao do input
    if((valorInput !=="") && (valorInput!==null)&&(valorInput!==undefined)) {
        
        ++contador;

        let novoItem = `<div id="${contador}" class="item">
            <div onclick="marcarTarefa(${contador})" class="item-icone">
                <i id= "icone_${contador}" class="material-symbols-outlined">circle</i>
            </div>
            <div onclick="(marcarTarefa(${contador}))" class="item-nome">
                ${valorInput}
            </div>
            <div class="item-botao">
                <button onclick="deletar(${contador})" class="delete"><i class="material-symbols-outlined">delete</i></button>
            </div>
        </div>`;
        
        //adiciona novo item no main
        main.innerHTML += novoItem;

        //limpar o campo logo após novo item for adicionado
        input.value = "";
        input.focus();

    } else {
        alert("Não deixe o campo em branco!");
    }
}

//Função para deletar tarefa
function deletar(id) {
    var tarefa = document.getElementById(id);
    tarefa.remove();
}

//Função que marca e desmarca tarefa
function marcarTarefa(id) {
    var item = document.getElementById(id);
    var icone = document.getElementById('icone_' + id);

    item.classList.toggle('clicado');

    if (icone.innerHTML == "circle") {
        icone.innerHTML = "check_circle";

        item.parentNode.appendChild(item);
    } else {
        icone.innerHTML = "circle";
    }
}

//Evento que permite o 'Enter' de acionar o botão de adicionar tarefa
input.addEventListener("keyup", function(event) {
    if(event.key === 'Enter') {
        event.preventDefault();
        btnAdd.click();
    }
});