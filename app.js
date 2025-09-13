"use strict";
console.log("APP.js funcionando");

let alunos = [
  {
    id: 1,
    nome: "Matheus",
    email: "Matheusknight@gmail.com",
    curso: "Redes",
    id: 2,
    nome: "Daniel",
    email: "Danielknight@gmail.com",
    curso: "Redes",
    id: 3,
    nome: "Lucas",
    email: "Lucasknight@gmail.com",
    curso: "Redes",
    id: 4,
    nome: "Adan",
    email: "Adanknight@gmail.com",
    curso: "Redes",
    id: 5,
    nome: "Michelli",
    email: "Michelliknight@gmail.com",
  },
];

const tbody = document.getElementById("tbody");
const formAluno = document.getElementById("formAluno");
const id = document.getElementById("id")

const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputCurso = document.getElementById("curso");

function carregarTabela() {
  tbody.innerHTML = "";
  alunos.forEach((aluno) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${aluno.id}</td>
        <td>${aluno.nome}</td>
        <td>${aluno.email}</td>
        <td>${aluno.curso}</td>
        <td>
            <button class="btn btn-sm btn-outline-primary editar">Editar</button>
<button class="btn btn-sm btn-outline-danger excluir">Excluir</button>

        </td>
        `;
    tbody.appendChild(tr);
    console.log(aluno.nome);
  });
}
const excluir = document.getElementById("excluir");

tbody.addEventListener("click", (e) => {
  if (e.target.classList.contains("excluir")) {
    const row = e.target.closest("tr");
    const id = parseInt(row.children[0].textContent); 
    alunos = alunos.filter((aluno) => aluno.id !== id); 
    carregarTabela(); 
  }
});
formAluno.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const curso = inputCurso.value.trim();
    console.log(id)
 const novoAluno = {
    id: alunos.length + 1,
    nome,
    email,
    curso,
  };
  console.log(novoAluno)
  
  alunos.push(novoAluno);
  formAluno.reset();
  

  
});

carregarTabela();
