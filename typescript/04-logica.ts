function validarSenha(senha: string): boolean {
  // 1. Garante exatamente 6 caracteres (usando !== 6 para simplificar)
  if (senha.length !== 6) {
    return false;
  }

  const listaNumeros: number[] = [];

  for (const caracter of senha) {
    if (caracter === ' ' || isNaN(Number(caracter))) {
      return false;
    }

    const numeroAtual = Number(caracter);

    if (listaNumeros.length > 0 && listaNumeros[listaNumeros.length - 1] === numeroAtual) {
      return false;
    }

    listaNumeros.push(numeroAtual);
  }

  for (let i = 0; i < listaNumeros.length - 2; i++) {
    const atual = listaNumeros[i];
    const proximo = listaNumeros[i + 1];
    const terceiro = listaNumeros[i + 2];

    const isCrescente = proximo === atual + 1 && terceiro === atual + 2;
    const isDecrescente = proximo === atual - 1 && terceiro === atual - 2;

    if (isCrescente || isDecrescente) {
      return false;
    }
  }
  const total = listaNumeros.reduce((acc, n) => acc + n, 0);
  if (total <= 20) {
    return false;
  }

  return true;
}

// --- Testes ---
console.log(validarSenha("492817"));  // true  -> válida (soma 31)
console.log(validarSenha("908750"));  // true  -> válida com zeros (soma 29)
console.log(validarSenha("123456"));  // false -> sequência crescente (123)
console.log(validarSenha("987123"));  // false -> sequência decrescente (987)
console.log(validarSenha("448921"));  // false -> repetidos seguidos (44)
console.log(validarSenha("102030"));  // false -> soma é 6 (<= 20)
console.log(validarSenha("49a817"));  // false -> contém letra
console.log(validarSenha("1020306")); // false -> 7 caracteres