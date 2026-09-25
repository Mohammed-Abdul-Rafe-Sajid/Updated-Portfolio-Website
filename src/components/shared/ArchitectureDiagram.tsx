import './ArchitectureDiagram.css';

interface ArchitectureDiagramProps {
  type: 'tracer' | 'multi-agent' | 'sarat' | 'alzheimers' | 'generic';
  className?: string;
}

export default function ArchitectureDiagram({ type, className = '' }: ArchitectureDiagramProps) {
  if (type === 'tracer') {
    return (
      <div className={`arch-diagram arch-diagram--tracer ${className}`}>
        <div className="arch-diagram__title text-label">
          <span>TRACER Four-Submodule Architecture</span>
          <span className="arch-diagram__tag">IEEE ICACT 2026</span>
        </div>
        <div className="arch-flow">
          <div className="arch-node arch-node--input">
            <span className="arch-node__label">Transformer Decoder</span>
            <span className="arch-node__sub">Hidden Activations</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-cluster">
            <div className="arch-node arch-node--module">
              <span className="arch-node__label">Attention Traceability</span>
              <span className="arch-node__sub">Attention Rollout</span>
            </div>
            <div className="arch-node arch-node--module">
              <span className="arch-node__label">Confidence Estimator</span>
              <span className="arch-node__sub">MC Dropout</span>
            </div>
            <div className="arch-node arch-node--module">
              <span className="arch-node__label">Policy Compliance Head</span>
              <span className="arch-node__sub">Soft-Veto Classifier</span>
            </div>
            <div className="arch-node arch-node--module">
              <span className="arch-node__label">Audit Log Generator</span>
              <span className="arch-node__sub">Provenance Trace</span>
            </div>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--fusion">
            <span className="arch-node__label">Learned Fusion Gate</span>
            <span className="arch-node__sub">&lt; 0.5% Overhead</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'multi-agent') {
    return (
      <div className={`arch-diagram arch-diagram--agent ${className}`}>
        <div className="arch-diagram__title text-label">
          <span>Self-Reflective Multi-Agent Research System</span>
          <span className="arch-diagram__tag">8 Agents · arXiv RAG</span>
        </div>
        <div className="arch-flow">
          <div className="arch-node arch-node--input">
            <span className="arch-node__label">Research Goal</span>
            <span className="arch-node__sub">Structured JSON</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--module">
            <span className="arch-node__label">Planner Agent</span>
            <span className="arch-node__sub">Sub-task Decomposition</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--module">
            <span className="arch-node__label">arXiv Retrieval</span>
            <span className="arch-node__sub">Evidence Vector Search</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--reflection">
            <span className="arch-node__label">Reflection Engine</span>
            <span className="arch-node__sub">-40% Hallucination</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--fusion">
            <span className="arch-node__label">Synthesis & Report</span>
            <span className="arch-node__sub">BibTeX Export</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'sarat') {
    return (
      <div className={`arch-diagram arch-diagram--sarat ${className}`}>
        <div className="arch-diagram__title text-label">
          <span>SARAT Ocean Drift Simulation Flow</span>
          <span className="arch-diagram__tag">INCOIS · Ministry of Earth Sciences</span>
        </div>
        <div className="arch-flow">
          <div className="arch-node arch-node--input">
            <span className="arch-node__label">Ocean Current Data</span>
            <span className="arch-node__sub">Hydrodynamic Vectors</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--module">
            <span className="arch-node__label">Adaptive Seeding</span>
            <span className="arch-node__sub">Multi-day Drift Logic</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--module">
            <span className="arch-node__label">GeoJSON Stream</span>
            <span className="arch-node__sub">Spatial Probability</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--fusion">
            <span className="arch-node__label">Leaflet Map & PDF</span>
            <span className="arch-node__sub">Operational SAR Report</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'alzheimers') {
    return (
      <div className={`arch-diagram arch-diagram--alzheimers ${className}`}>
        <div className="arch-diagram__title text-label">
          <span>Domain Mismatch Classification Pipeline</span>
          <span className="arch-diagram__tag">ICISC 2026</span>
        </div>
        <div className="arch-flow">
          <div className="arch-node arch-node--input">
            <span className="arch-node__label">Grayscale Brain MRI</span>
            <span className="arch-node__sub">6,400 Benchmark Scans</span>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-cluster">
            <div className="arch-node arch-node--accent">
              <span className="arch-node__label">Custom Lightweight 2D CNN</span>
              <span className="arch-node__sub">98.3% Accuracy (Winner)</span>
            </div>
            <div className="arch-node arch-node--muted">
              <span className="arch-node__label">ResNet18 ImageNet Transfer</span>
              <span className="arch-node__sub">40.4% Accuracy (Domain Gap)</span>
            </div>
          </div>

          <div className="arch-flow__arrow">→</div>

          <div className="arch-node arch-node--fusion">
            <span className="arch-node__label">Domain Analysis</span>
            <span className="arch-node__sub">+57.89% Improvement</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
