export interface Registro {
  id: number;
  nome?: string;
  altura: number;
  peso: number;
  imc: number;
  classificacao? : string;
  dataCriacao: string;
}