/**
 * Tipos TypeScript Globais
 */

// ============================================================================
// Dados de Sensores
// ============================================================================

export interface SensorData {
  timestamp: string;
  weight: number;
  height: number;
  position_x: number;
  position_y: number;
  speed: number;
  sway_angle: number;
  temperature: number;
  vibration: number;
  latency: number;
  packet_loss: number;
  signal_strength: number;
  motor_status: string;
  brake_status: string;
  communication_status: string;
}

// ============================================================================
// Status e Comandos
// ============================================================================

export interface SystemStatus {
  system_status: string;
  timestamp: string;
  simulator_running: boolean;
  active_connections: number;
  database_status: string;
  network_5g: Network5GStatus;
}

export interface Network5GStatus {
  status: string;
  latency_ms: number;
  availability: number;
  jitter_ms: number;
  packet_loss_percent: number;
  throughput_mbps: number;
  qos: string;
}

export interface CommandMessage {
  type: string;
  direction: string;
  intensity?: number;
  timestamp?: string;
}

// ============================================================================
// Alertas e Segurança
// ============================================================================

export interface Alert {
  type: string;
  severity: string;
  title: string;
  message: string;
  timestamp?: string;
  acknowledged?: boolean;
  id?: string;
}

export interface CollisionRisk {
  collision_risk_percent: number;
  minimum_distance_m: number;
  closest_obstacle: string;
  status: string;
  sway_angle: number;
  load_position: Position3D;
  safe_zone: boolean;
  reactor_distance_m: number;
}

export interface Position3D {
  x: number;
  y: number;
  z: number;
}

// ============================================================================
// Analytics
// ============================================================================

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  confidence: number;
  action?: string;
}

export interface AnalyticsData {
  status: string;
  recommendations: Recommendation[];
  alerts: Alert[];
  timestamp: string;
}

// ============================================================================
// KPIs e Métricas
// ============================================================================

export interface KPIMetrics {
  cycles_per_hour: number;
  average_cycle_time_s: number;
  movement_time_s: number;
  idle_time_s: number;
  human_exposure_minutes: number;
  incidents_count: number;
  near_misses_count: number;
  collision_alerts_count: number;
  average_latency_ms: number;
  availability_percent: number;
  packet_loss_percent: number;
  operation_time_reduction_percent: number;
  risk_exposure_reduction_percent: number;
  productivity_increase_percent: number;
  timestamp: string;
}

export interface ROIData {
  initial_investment: number;
  monthly_operational_cost_current: number;
  monthly_operational_cost_new: number;
  operations_per_month: number;
  average_value_per_operation: number;
  time_reduction_percent: number;
  incident_reduction_percent: number;
  monthly_savings: number;
  annual_savings: number;
  roi_percent: number;
  payback_months: number;
  break_even_date: string;
}

// ============================================================================
// Operações
// ============================================================================

export interface OperationRecord {
  id?: string | number;
  timestamp: string;
  event: string;
  status: string;
  description?: string;
}

// ============================================================================
// Gêmeo Digital
// ============================================================================

export interface DigitalTwinState {
  crane_position: Position3D;
  load_position: Position3D;
  load_weight: number;
  crane_angle: number;
  cable_length: number;
  obstacles: DangerZone[];
  safe_zones: SafeZone[];
  risk_zones: RiskZone[];
  timestamp: string;
}

export interface DangerZone {
  name: string;
  x: number;
  y: number;
  radius: number;
}

export interface SafeZone extends DangerZone {
  type: 'safe';
}

export interface RiskZone extends DangerZone {
  type: 'risk';
}

// ============================================================================
// Demonstração
// ============================================================================

export interface DemoScenario {
  scenario_name: string;
  total_steps: number;
  current_step: number;
  step_description: string;
  progress_percent: number;
  estimated_remaining_seconds: number;
  is_running: boolean;
  timestamp: string;
}

// ============================================================================
// Estado da Aplicação
// ============================================================================

export interface AppState {
  // Dados
  sensorData: SensorData | null;
  systemStatus: SystemStatus | null;
  collisionRisk: CollisionRisk | null;
  analyticsData: AnalyticsData | null;
  kpis: KPIMetrics | null;
  roi: ROIData | null;
  operationHistory: OperationRecord[];
  activeAlerts: Alert[];
  
  // UI
  selectedTab: string;
  isConnected: boolean;
  isDemo: boolean;
  showAlerts: boolean;
  
  // Ações
  sendCommand: (direction: string, intensity?: number) => void;
  startDemo: () => void;
  resetSystem: () => void;
  emergencyStop: () => void;
}
