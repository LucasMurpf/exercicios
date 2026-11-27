// 1. Interface genérica do envelope de resposta
interface ResultadoPaginado<T> {
  dados: T[];
  paginaAtual: number;
  totalItens: number;
  totalPaginas: number;
}

// 2. Implemente a função genérica abaixo
function paginar<T>(itens: T[], pagina: number, limitePorPagina: number): ResultadoPaginado<T> {
  // Passo 1: Totais
  const totalItens = itens.length;
  const totalPaginas = Math.ceil(totalItens / limitePorPagina);

  // Passo 2: Cálculo da fatia
  const inicio = (pagina - 1) * limitePorPagina;
  const fim = inicio + limitePorPagina;
  const dados = itens.slice(inicio, fim);

  console.log(dados)

  // Passo 3: Retorna o envelope preenchido
  return {
    dados: dados,
    paginaAtual: pagina,
    totalItens: totalItens,
    totalPaginas: totalPaginas,
  };
}


const numeros = [10, 20, 30, 40, 50, 60, 70];
console.log("Números:", paginar(numeros, 2, 3));

const pacientes = [
  { id: 1, nome: "Carlos" },
  { id: 2, nome: "Ana" },
  { id: 3, nome: "João" },
];
const resultadoPacientes = paginar(pacientes, 2, 2);
console.log("Pacientes:", resultadoPacientes);
