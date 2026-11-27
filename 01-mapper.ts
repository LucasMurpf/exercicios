interface RawPaciente {
  CD_ATENDIMENTO: number;
  NM_PACIENTE: string;
  DT_NASCIMENTO: string;
  NM_SEXO: 'M' | 'F' | null;
}

interface Paciente {
  id: number;
  nome: string;
  sexo: 'Masculino' | 'Feminino' | 'Não informado';
  maiorDeIdade: boolean;
}

function mapearPacientes(dadosBrutos: RawPaciente[]): Paciente[] {
  return dadosBrutos.map((raw) => {
    const sexoFormatado = raw.NM_SEXO === 'M' ? 'Masculino' : 
                                                    raw.NM_SEXO === 'F' ? 'Feminino'  : 'Não informado';

    const calculoIdade = (new Date().getFullYear() - (new Date(raw.DT_NASCIMENTO).getFullYear())) >= 18
    const deMaior: boolean = calculoIdade

    return {
      id: raw.CD_ATENDIMENTO,
      nome: raw.NM_PACIENTE.trim(), 
      sexo: sexoFormatado ,
      maiorDeIdade: deMaior
    };
  });
}

const dadosDoBanco: RawPaciente[] = [
  { CD_ATENDIMENTO: 102030, NM_PACIENTE: "  carlos silva  ", DT_NASCIMENTO: "1995-05-10", NM_SEXO: "M" },
  { CD_ATENDIMENTO: 102031, NM_PACIENTE: "ana souza", DT_NASCIMENTO: "2012-11-20", NM_SEXO: "F" },
  { CD_ATENDIMENTO: 102032, NM_PACIENTE: "joão santos", DT_NASCIMENTO: "1980-01-15", NM_SEXO: null }
];

// Para ver o resultado no terminal:
console.log(mapearPacientes(dadosDoBanco));