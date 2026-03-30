// Array de objetos com nome e nota dos alunos
const alunos = [
  { nome: 'Nick', nota: 10 },
  { nome: 'Aby', nota: 10 },
  { nome: 'Ares', nota: 8 },
  { nome: 'Morgan', nota: 9 },
  { nome: 'Minhau', nota: 5 },
  { nome: 'Ulla', nota: 10 },
  { nome: 'Oton', nota: 2 }
];


const filtrarAprovados = (alunos) => {
  return alunos.filter(aluno => aluno.nota >= 6);
};


const aprovados = filtrarAprovados(alunos);
console.log('Alunos aprovados (nota ≥ 6):');
console.log(aprovados);


console.log('\nNomes dos aprovados:');
aprovados.forEach(aluno => console.log(`${aluno.nome} - nota ${aluno.nota}`));