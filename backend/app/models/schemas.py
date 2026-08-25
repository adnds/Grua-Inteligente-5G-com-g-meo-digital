"""
Modelos de dados (Pydantic schemas)
Definem a estrutura de todas as mensagens e dados do sistema
"""

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# ============================================================================
# Dados de Sensores
# ============================================================================

class SensorData(BaseModel):
    """Dados simulados de sensores da grua"""
    
    timestamp: datetime = Field(default_factory=datetime.now)
    
    # Carga e Peso
    weight: float = Field(ge=0, le=2000, description="Peso em kg")
    
    # Posição e Movimento
    height: float = Field(ge=0, le=15, description="Altura em metros")
    position_x: float = Field(ge=0, le=100, description="Posição X em metros")
    position_y: float = Field(ge=0, le=100, description="Posição Y em metros")
    
    # Velocidade e Balanço
    speed: float = Field(ge=0, le=2, description="Velocidade em m/s")
    sway_angle: float = Field(ge=-15, le=15, description="Ângulo de balanço em graus")
    
    # Ambiente
    temperature: float = Field(ge=0, le=100, description="Temperatura em °C")
    vibration: float = Field(ge=0, le=2, description="Vibração em G")
    
    # Rede 5G
    latency: int = Field(ge=0, le=100, description="Latência em ms")
    packet_loss: float = Field(ge=0, le=1, description="Perda de pacotes em %")
    signal_strength: int = Field(ge=0, le=100, description="Força do sinal em %")
    
    # Status
    motor_status: str = Field(default="NORMAL")
    brake_status: str = Field(default="NORMAL")
    communication_status: str = Field(default="NORMAL")
    
    class Config:
        json_schema_extra = {
            "example": {
                "weight": 850,
                "height": 7.4,
                "position_x": 42.5,
                "position_y": 18.2,
                "speed": 0.8,
                "sway_angle": 3.2,
                "temperature": 38.4,
                "vibration": 0.18,
                "latency": 8,
                "packet_loss": 0.01,
                "signal_strength": 96,
                "motor_status": "NORMAL",
                "brake_status": "NORMAL",
                "communication_status": "NORMAL",
            }
        }


# ============================================================================
# Status e Comandos
# ============================================================================

class OperationStatus(BaseModel):
    """Status geral da operação"""
    
    system_status: str = Field(default="OPERACIONAL")
    crane_state: str = Field(default="OPERANDO")
    timestamp: datetime = Field(default_factory=datetime.now)
    active_connections: int = 0
    
    class Config:
        json_schema_extra = {
            "example": {
                "system_status": "OPERACIONAL",
                "crane_state": "OPERANDO",
                "active_connections": 1,
            }
        }


class CommandMessage(BaseModel):
    """Comando do operador via joystick"""
    
    type: str = Field(default="CONTROL")
    direction: str = Field(description="up, down, left, right, forward, backward")
    intensity: float = Field(default=1.0, ge=0, le=1.0)
    timestamp: datetime = Field(default_factory=datetime.now)
    
    class Config:
        json_schema_extra = {
            "example": {
                "type": "CONTROL",
                "direction": "up",
                "intensity": 0.8,
            }
        }


# ============================================================================
# Alertas e Segurança
# ============================================================================

class AlertMessage(BaseModel):
    """Mensagem de alerta do sistema"""
    
    type: str = Field(description="ERRO, ATENÇÃO, INFO")
    severity: str = Field(description="CRÍTICO, ALTO, MÉDIO, BAIXO")
    title: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.now)
    acknowledged: bool = False
    
    class Config:
        json_schema_extra = {
            "example": {
                "type": "ATENÇÃO",
                "severity": "ALTO",
                "title": "BALANÇO EXCESSIVO",
                "message": "Ângulo da carga acima do limite operacional.",
                "acknowledged": False,
            }
        }


class SecurityEvent(BaseModel):
    """Evento de segurança"""
    
    event_type: str
    severity: str
    description: str
    action_taken: str
    timestamp: datetime = Field(default_factory=datetime.now)


# ============================================================================
# Analytics e IA
# ============================================================================

class Recommendation(BaseModel):
    """Recomendação de IA"""
    
    category: str = Field(description="safety, efficiency, quality")
    title: str
    description: str
    confidence: float = Field(ge=0, le=1)
    action: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "category": "safety",
                "title": "Reduzir velocidade",
                "description": "Aumento progressivo do balanço detectado.",
                "confidence": 0.92,
                "action": "reduce_speed_to_0.5",
            }
        }


class CollisionRiskAnalysis(BaseModel):
    """Análise de risco de colisão"""
    
    collision_risk_percent: float = Field(ge=0, le=100)
    minimum_distance_m: float
    closest_obstacle: str
    status: str = Field(description="SEGURO, ATENÇÃO, PERIGO")
    recommended_action: str
    timestamp: datetime = Field(default_factory=datetime.now)


# ============================================================================
# KPIs e Métricas
# ============================================================================

class KPIMetrics(BaseModel):
    """Indicadores operacionais"""
    
    # Produtividade
    cycles_per_hour: float
    average_cycle_time_s: float
    movement_time_s: float
    idle_time_s: float
    
    # Segurança
    human_exposure_minutes: float
    incidents_count: int
    near_misses_count: int
    collision_alerts_count: int
    
    # Rede
    average_latency_ms: float
    availability_percent: float
    packet_loss_percent: float
    
    # Eficiência
    operation_time_reduction_percent: float
    risk_exposure_reduction_percent: float
    productivity_increase_percent: float
    
    timestamp: datetime = Field(default_factory=datetime.now)


class ROICalculation(BaseModel):
    """Cálculo de retorno financeiro"""
    
    # Inputs
    initial_investment: float
    monthly_operational_cost_current: float
    monthly_operational_cost_new: float
    operations_per_month: int
    average_value_per_operation: float
    time_reduction_percent: float
    incident_reduction_percent: float
    
    # Outputs
    monthly_savings: float
    annual_savings: float
    roi_percent: float
    payback_months: float
    break_even_date: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "initial_investment": 1500000,
                "monthly_operational_cost_current": 45000,
                "monthly_operational_cost_new": 20000,
                "operations_per_month": 150,
                "average_value_per_operation": 5000,
                "time_reduction_percent": 35,
                "incident_reduction_percent": 85,
                "monthly_savings": 125000,
                "annual_savings": 1500000,
                "roi_percent": 100,
                "payback_months": 12,
                "break_even_date": "2025-08",
            }
        }


class OperationRecord(BaseModel):
    """Registro de uma operação completada"""
    
    operation_id: str
    start_time: datetime
    end_time: datetime
    duration_seconds: float
    
    # Dados da operação
    weight_moved_kg: float
    distance_traveled_m: float
    max_height_reached_m: float
    
    # Incidentes
    alerts_triggered: int
    collisions_detected: int
    emergency_stops: int
    
    # Performance
    efficiency_percent: float
    success: bool
    notes: Optional[str] = None
    
    timestamp: datetime = Field(default_factory=datetime.now)


# ============================================================================
# Gêmeo Digital
# ============================================================================

class DigitalTwinState(BaseModel):
    """Estado do gêmeo digital"""
    
    crane_position: dict = Field(description="x, y, z coordinates")
    load_position: dict = Field(description="x, y, z coordinates")
    load_weight: float
    crane_angle: float
    cable_length: float
    
    obstacles: List[dict] = []
    safe_zones: List[dict] = []
    risk_zones: List[dict] = []
    
    timestamp: datetime = Field(default_factory=datetime.now)


# ============================================================================
# Demonstração
# ============================================================================

class DemoScenario(BaseModel):
    """Cenário de demonstração automática"""
    
    scenario_name: str
    total_steps: int
    current_step: int
    step_description: str
    progress_percent: float
    estimated_remaining_seconds: int
    is_running: bool
    
    timestamp: datetime = Field(default_factory=datetime.now)
