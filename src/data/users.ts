
export type User = {
  id: number;
  nome: string;
  email: string;
  cpf: string;
  senha?: string;
  idade?: number;
  tempoCliente?: string;
}

export const usersSeed: User[] = [
  { id: 1, nome: "Admin", email: "admin@supermarket.com", cpf: "000.000.000-00", senha: "1234", idade: 30 },
  { id: 2, nome: "Funcionario", email: "func@supermarket.com", cpf: "111.111.111-11", senha: "senha", idade: 25 }
]
