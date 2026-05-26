// src/data/mapaFortaleza.ts
export type Grafo = {
  [vertice: string]: { [vizinho: string]: number };
};

export const mapaFortaleza: Grafo = {
  "Messejana (CD)": { "Cambeba": 8, "Aerolândia": 15, "José de Alencar": 10 },
  "José de Alencar": { "Messejana (CD)": 10, "Edson Queiroz": 14 },
  "Cambeba": { "Messejana (CD)": 8, "Edson Queiroz": 12, "Fátima": 20 },
  "Aerolândia": { "Messejana (CD)": 15, "Aldeota": 14, "Benfica": 18, "Montese": 12 },
  "Edson Queiroz": { "Cambeba": 12, "José de Alencar": 14, "Guararapes": 8, "Cocó": 10 },
  "Guararapes": { "Edson Queiroz": 8, "Cocó": 6, "Aldeota": 15 },
  "Cocó": { "Edson Queiroz": 10, "Guararapes": 6, "Papicu": 8, "Aldeota": 12 },
  "Papicu": { "Cocó": 8, "Varjota": 5, "Aldeota": 10 },
  "Varjota": { "Papicu": 5, "Meireles": 8, "Mucuripe": 6 },
  "Mucuripe": { "Varjota": 6, "Meireles": 10 },
  "Meireles": { "Varjota": 8, "Mucuripe": 10, "Aldeota": 7, "Praia de Iracema": 5 },
  "Praia de Iracema": { "Meireles": 5, "Centro": 8 },
  "Aldeota": { "Aerolândia": 14, "Guararapes": 15, "Cocó": 12, "Papicu": 10, "Meireles": 7, "Centro": 12, "Fátima": 10 },
  "Centro": { "Praia de Iracema": 8, "Aldeota": 12, "Benfica": 8, "Jacarecanga": 10 },
  "Benfica": { "Aerolândia": 18, "Centro": 8, "Fátima": 6, "Parquelândia": 12 },
  "Fátima": { "Cambeba": 20, "Aldeota": 10, "Benfica": 6, "Montese": 8 },
  "Montese": { "Aerolândia": 12, "Fátima": 8, "Parangaba": 10, "Aeroporto": 7 },
  "Parangaba": { "Montese": 10, "Maraponga": 12, "Serrinha": 8 },
  "Maraponga": { "Parangaba": 12 },
  "Serrinha": { "Parangaba": 8, "Aeroporto": 5 },
  "Aeroporto": { "Serrinha": 5, "Montese": 7 },
  "Parquelândia": { "Benfica": 12, "Antônio Bezerra": 15 },
  "Antônio Bezerra": { "Parquelândia": 15, "Álvaro Weyne": 10 },
  "Jacarecanga": { "Centro": 10, "Álvaro Weyne": 8 },
  "Álvaro Weyne": { "Jacarecanga": 8, "Antônio Bezerra": 10 }
};

export const bairros = Object.keys(mapaFortaleza).sort(); // Ordem alfabética para a UI