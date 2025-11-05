// src/app/models/cliente.model.ts
export interface Cliente {
  id?: number;
  cliNome: string;
  cliCpf: string;
  cliRg?: string;
  cliDataNascimento?: string; // Data de nascimento (formato: YYYY-MM-DD)
  cliSexo?: string; // Sexo do cliente (ex: "M", "F", "O")
  
  // Endereço (campos flat)
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  pais?: string;
  
  // Contato (campos flat)
  telefone?: string;
  email?: string;
  whatsapp?: string;
}