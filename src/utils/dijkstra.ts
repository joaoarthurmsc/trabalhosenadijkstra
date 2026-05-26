// src/utils/dijkstra.ts
import type { Grafo } from '../data/mapaFortaleza';

export interface ResultadoDijkstra {
  caminho: string[];
  custoTotal: number;
  distanciasCalculadas: { [vertice: string]: number };
  iteracoesCpu: number;
}

export function calcularDijkstra(grafo: Grafo, origem: string, destino: string): ResultadoDijkstra {
  const distancias: { [vertice: string]: number } = {};
  const anteriores: { [vertice: string]: string | null } = {};
  const naoVisitados = new Set<string>();
  let iteracoes = 0;

  for (const vertice in grafo) {
    distancias[vertice] = Infinity;
    anteriores[vertice] = null;
    naoVisitados.add(vertice);
  }
  
  distancias[origem] = 0;

  while (naoVisitados.size > 0) {
    iteracoes++;
    let verticeAtual: string | null = null;
    
    for (const vertice of naoVisitados) {
      if (verticeAtual === null || distancias[vertice] < distancias[verticeAtual]) {
        verticeAtual = vertice;
      }
    }

    if (verticeAtual === null || distancias[verticeAtual] === Infinity) {
      break; 
    }

    if (verticeAtual === destino) {
      break; 
    }

    naoVisitados.delete(verticeAtual);

    for (const vizinho in grafo[verticeAtual]) {
      const custoAresta = grafo[verticeAtual][vizinho];
      const novaDistancia = distancias[verticeAtual] + custoAresta;

      // Função de Relaxamento de Dijkstra
      if (novaDistancia < distancias[vizinho]) {
        distancias[vizinho] = novaDistancia;
        anteriores[vizinho] = verticeAtual;
      }
    }
  }

  const caminho: string[] = [];
  let atual: string | null = destino;
  
  if (anteriores[atual] !== null || atual === origem) {
    while (atual !== null) {
      caminho.unshift(atual);
      atual = anteriores[atual];
    }
  }

  // Filtramos as distâncias para mostrar apenas os bairros que foram mapeados/alcançados
  const distanciasFiltradas = Object.fromEntries(
    Object.entries(distancias).filter(([, valor]) => valor !== Infinity)
  );

  return {
    caminho: caminho.length > 1 || origem === destino ? caminho : [],
    custoTotal: distancias[destino] !== Infinity ? distancias[destino] : 0,
    distanciasCalculadas: distanciasFiltradas,
    iteracoesCpu: iteracoes
  };
}