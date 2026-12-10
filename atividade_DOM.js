let nome = document.getElementById("nome").value;
let email = document.getElementById("email").value;
let curso = document.getElementById("curso").value;
let telefone = document.getElementById("telefone").value;
let turma = document.getElementById("turma").value;

function cadastrar(){
    document.getElementById("alterarHeader").innerHTML = "Gerenciamento de Alunos";
    document.getElementById("alterarHeader").style.color = "#076e4f";
}