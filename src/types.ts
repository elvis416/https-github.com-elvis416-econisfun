export type ElasticityType = 'elastic' | 'inelastic' | 'unitary' | 'perfectly-elastic' | 'perfectly-inelastic';

export interface SimulationState {
  quotaValue: number; // 0 to 100
  demandElasticity: ElasticityType;
  demandShift: number; // -30 to 30
  supplyShift: number; // -30 to 30
  selectedArea: 'cs' | 'ps' | 'quota-rent' | 'dwl' | null;
}

export interface PitfallCard {
  id: string;
  title: string;
  misconception: string;
  truth: string;
  dseContext: string;
  category: 'effectiveness' | 'elasticity' | 'surplus' | 'shifts';
}

export interface QuestionOption {
  value: string;
  text: string;
}

export interface MCQuestion {
  id: string;
  source: string; // e.g., "CE1994/P2/Q12"
  text: string;
  options: QuestionOption[];
  correctAnswer: string;
  explanation: string;
  graphState?: Partial<SimulationState>; // Custom simulation state to illustrate the answer
  tableData?: {
    headers: string[];
    rows: any[][];
  };
}

export interface StructuredQuestion {
  id: string;
  source: string; // e.g., "CE2001/P1/Q9"
  marks: number;
  questionText: string;
  steps: {
    title: string;
    text: string;
    diagramHint: string;
    modelGraphState: Partial<SimulationState>;
  }[];
}
