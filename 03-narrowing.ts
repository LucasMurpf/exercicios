// 1. Implemente a função de validação e conversão segura
function normalizarCodigo(valor: unknown): number | null {
  // Passo 1: Verifique se 'valor' já é um número válido
  // Dica: typeof valor === "number" && !Number.isNaN(valor)
  // Se for, retorne 'valor'.
  if(typeof valor === "number" && !Number.isNaN(valor)){
     return valor
  }

  if(typeof valor === "string"){
     const validaValor =  valor.trim()
     if(validaValor.length === 0){
         return null
     }else if(validaValor.length > 0){
         const transformaValor = Number(validaValor)
         if(!Number.isNaN(transformaValor)){
             return transformaValor           
         }
     }

  }

  return null;
}

// 2. Testes (rode com: npx tsx 03-narrowing.ts)
const colunaPlanilha: unknown[] = [
  123456,
  " 789012 ",
  "erro",
  "",
  "   ",
  null,
  undefined,
  true,
  "004512",
  NaN,
];

const codigosLimpos = colunaPlanilha.map((item) => normalizarCodigo(item));
console.log("Todos mapeados:", codigosLimpos);
// Esperado: [ 123456, 789012, null, null, null, null, null, null, 4512, null ]

// Bônus: filtrando apenas os números válidos (Type Predicate)
const apenasValidos = codigosLimpos.filter((cod): cod is number => cod !== null);
console.log("Apenas válidos:", apenasValidos);
// Esperado: [ 123456, 789012, 4512 ]