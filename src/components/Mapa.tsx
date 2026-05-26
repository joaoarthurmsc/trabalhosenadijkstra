// src/components/Mapa.tsx
import { useState } from 'react';
import { bairros, mapaFortaleza } from '../data/mapaFortaleza';
import { calcularDijkstra, type ResultadoDijkstra } from '../utils/dijkstra';
import styles from './Mapa.module.css';

export default function Mapa() {
  const [origem, setOrigem] = useState<string>("Messejana (CD)");
  const [destino, setDestino] = useState<string>("Meireles");
  const [resultado, setResultado] = useState<ResultadoDijkstra | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalcularRota = () => {
    setIsCalculating(true);
    setResultado(null);

    setTimeout(() => {
      if (origem !== destino) {
        const calculo = calcularDijkstra(mapaFortaleza, origem, destino);
        setResultado(calculo.caminho.length > 0 ? calculo : null);
      }
      setIsCalculating(false);
    }, 600); 
  };

  return (
    <div className={styles.containerGeral}>
      <div className={styles.dashboard}>
        
        {/* SIDEBAR */}
        <div className={styles.sidebar}>
          <div className={styles.brand}>
            <svg className={styles.logoSvg} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="#00E5FF" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className={styles.brandText}>
              <h2>VeloLog</h2>
              <span>Routing Engine</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Ponto de Coleta</label>
            <select value={origem} onChange={(e) => setOrigem(e.target.value)}>
              {bairros.map(bairro => <option key={`origem-${bairro}`} value={bairro}>{bairro}</option>)}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Destino da Entrega</label>
            <select value={destino} onChange={(e) => setDestino(e.target.value)}>
              {bairros.map(bairro => <option key={`destino-${bairro}`} value={bairro}>{bairro}</option>)}
            </select>
          </div>

          <button 
            className={styles.primaryButton} 
            onClick={handleCalcularRota}
            disabled={isCalculating || origem === destino}
          >
            {isCalculating ? "PROCESSANDO MATRIZ..." : "SINTETIZAR ROTA"}
          </button>

          {origem === destino && (
            <p className={styles.warningText}>Origem e destino devem ser distintos.</p>
          )}
        </div>

        {/* MAIN CONTENT */}
        <div className={styles.mainContent}>
          {!resultado && !isCalculating && (
            <div className={styles.emptyState}>
              <div className={styles.pulseRing}></div>
              <h3>Aguardando Parâmetros</h3>
              <p>Selecione os nós logísticos para gerar a rota de menor atrito.</p>
            </div>
          )}

          {isCalculating && (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <p>Calculando algoritmo de Dijkstra...</p>
            </div>
          )}

          {resultado && !isCalculating && (
            <div className={styles.resultContainer}>
              <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                  <span>Tempo de Trânsito</span>
                  <strong className={styles.highlightCyan}>{resultado.custoTotal} min</strong>
                </div>
                <div className={styles.metricCard}>
                  <span>Saltos na Rede (Nós)</span>
                  <strong>{resultado.caminho.length - 1}</strong>
                </div>
                <div className={styles.metricCard}>
                  <span>Status da Rota</span>
                  <strong className={styles.highlightGreen}>Otimizada</strong>
                </div>
              </div>

              <div className={styles.timelineContainer}>
                <h3>Itinerário de Navegação</h3>
                <div className={styles.timeline}>
                  {resultado.caminho.map((ponto, index) => (
                    <div key={index} className={styles.timelineStep}>
                      <div className={styles.stepIndicator}>
                        <div className={index === 0 || index === resultado.caminho.length - 1 ? styles.dotActive : styles.dot}></div>
                        {index !== resultado.caminho.length - 1 && <div className={styles.line}></div>}
                      </div>
                      <div className={styles.stepContent}>
                        <h4>{ponto}</h4>
                        {index === 0 && <span className={styles.tagStart}>Coleta</span>}
                        {index === resultado.caminho.length - 1 && <span className={styles.tagEnd}>Entrega</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PAINEL TÉCNICO - DIJKSTRA EXPLICITADO */}
      {resultado && !isCalculating && (
        <div className={styles.telemetryPanel}>
          <div className={styles.telemetryHeader}>
            <div className={styles.terminalIcon}>&gt;_</div>
            <h3>Dijkstra Engine Telemetry</h3>
            <span className={styles.techBadge}>{resultado.iteracoesCpu} Ciclos de Varredura</span>
          </div>
          
          <div className={styles.telemetryBody}>
            <div className={styles.codeSection}>
              <h4>Matemática Aplicada (Função de Relaxamento)</h4>
              <p className={styles.techExplanation}>
                O algoritmo garante a rota ótima avaliando continuamente os vizinhos do nó atual. 
                Se a distância acumulada até o vizinho for menor que a distância registrada anteriormente, 
                o sistema substitui a rota (relaxamento da aresta).
              </p>
              <pre className={styles.codeBlock}>
                <code>
{`// d[u] = custo da origem até nó atual
// w(u,v) = peso da aresta (tempo no trânsito)
// d[v] = menor custo conhecido até o vizinho

se (d[u] + w(u,v) < d[v]) {
  d[v] = d[u] + w(u,v);
  anterior[v] = u;
}`}
                </code>
              </pre>
            </div>

            <div className={styles.dataSection}>
              <h4>Matriz de Distâncias Computadas a partir de {origem}</h4>
              <div className={styles.tableWrapper}>
                <table className={styles.dataTable}>
                  <thead>
                    <tr>
                      <th>Vértice (Bairro)</th>
                      <th>Custo Mín. ($d$)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(resultado.distanciasCalculadas)
                      .sort(([, a], [, b]) => a - b)
                      .map(([vertice, dist]) => (
                        <tr key={vertice} className={resultado.caminho.includes(vertice) ? styles.rowHighlight : ''}>
                          <td>{vertice} {vertice === destino && "(Destino)"}</td>
                          <td>{dist} min</td>
                        </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}