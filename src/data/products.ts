
export type Product = {
  id: number;
  nome: string;
  preco: number;
  descontoPercent?: number | null;
  tipo: string;
  descricao: string;
  validade: string;
}

export const productsSeed: Product[] = [
  { id: 1, nome: "Arroz Branco 1kg", preco: 10.0, descontoPercent: 15, tipo: "Alimento", descricao: "Arroz branco tipo 1.", validade: "2025-12-30" },
  { id: 2, nome: "Leite Integral 1L", preco: 6.5, descontoPercent: null, tipo: "Bebida", descricao: "Leite integral.", validade: "2025-05-15" }
]
