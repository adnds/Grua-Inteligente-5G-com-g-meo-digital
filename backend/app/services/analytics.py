"""
Analytics e Recomendações
Gera insights e recomendações baseadas em análise de dados em tempo real
"""

from typing import List, Dict
from datetime import datetime
import math
import random

from app.models.schemas import SensorData, Recommendation


class AIAnalytics:
    """Análise inteligente de dados de sensores"""
    
    def __init__(self):
        self.history = []
        self.max_history = 100
    
    def analyze(self, sensor_data: SensorData) -> Dict:
        """
        Analisa dados de sensores e retorna recomendações
        
        Retorna:
        {
            "recommendations": [Recommendation],
            "alerts": [AlertMessage],
            "status": str,
        }
        """
        
        # Armazena histórico
        self.history.append(sensor_data)
        if len(self.history) > self.max_history:
            self.history.pop(0)
        
        recommendations = []
        alerts = []
        
        # ===== Análise de Segurança (Lógica Lanxess) =====
        
        # 1. Calcula o raio de operação assumindo o centro da grua em (50, 50)
        raio_operacao = math.sqrt((sensor_data.position_x - 50)**2 + (sensor_data.position_y - 50)**2)
        
        # 2. Monitoramento da Rede de Içamento (Limite Fixo: 2.5 t)
        if sensor_data.weight > 2500:
            alerts.append({
                "type": "ERRO",
                "severity": "CRÍTICO",
                "title": "SOBRECARGA NA REDE",
                "message": f"Massa de {sensor_data.weight:.0f} kg excede o limite da rede de 2500 kg.",
            })

        # 3. Monitoramento da Capacidade Dinâmica da Grua por Raio
        limite_grua = 10000.0  # 10t próximo ao centro
        if raio_operacao > 20:
            limite_grua = 2500.0   # 2.5t na extremidade
        elif raio_operacao > 10:
            limite_grua = 5000.0   # 5t na área intermediária

        if sensor_data.weight > limite_grua:
            alerts.append({
                "type": "ERRO",
                "severity": "CRÍTICO",
                "title": "RISCO ESTRUTURAL (RAIO)",
                "message": f"Carga ({sensor_data.weight:.0f} kg) excede limite de {limite_grua:.0f} kg para o raio de {raio_operacao:.1f}m.",
            })
            
            recommendations.append(Recommendation(
                category="safety",
                title="Recuar braço da Grua",
                description=f"Raio muito longo para a carga atual. Recue para a zona de capacidade segura.",
                confidence=0.98,
            ))

        # 4. Visão Computacional via 5G (Detecção de Pessoas)
        if random.random() < 0.02:  # 2% de chance de simular uma detecção
            alerts.append({
                "type": "PARADA_EMERGENCIA",
                "severity": "FATAL",
                "title": "PESSOA NA ZONA DE RISCO",
                "message": "Visão computacional (5G) detectou humano sob carga suspensa. Intertravamento ativado.",
            })
        
        # Balanço excessivo
        if abs(sensor_data.sway_angle) > 8:
            recommendations.append(Recommendation(
                category="safety",
                title="Reduzir velocidade",
                description=f"Balanço da carga em {abs(sensor_data.sway_angle):.1f}°. Reduza a velocidade para estabilizar.",
                confidence=0.95,
                action="reduce_speed_to_0.3",
            ))
            
            alerts.append({
                "type": "ATENÇÃO",
                "severity": "ALTO",
                "title": "BALANÇO EXCESSIVO",
                "message": f"Ângulo da carga: {sensor_data.sway_angle:.1f}° (limite: 8°)",
            })
        
        # Temperatura crítica
        if sensor_data.temperature > 50:
            alerts.append({
                "type": "ATENÇÃO",
                "severity": "ALTO",
                "title": "TEMPERATURA CRÍTICA",
                "message": f"Temperatura: {sensor_data.temperature:.1f}°C - Risco de degradação de carga",
            })
            
            recommendations.append(Recommendation(
                category="safety",
                title="Aguardar resfriamento",
                description="Temperatura acima do recomendado. Permita dissipação antes de continuar.",
                confidence=0.85,
            ))
        
        # Vibração excessiva
        if sensor_data.vibration > 0.8:
            recommendations.append(Recommendation(
                category="safety",
                title="Verificar estabilidade",
                description=f"Vibração elevada: {sensor_data.vibration:.2f}G. Pode indicar desequilíbrio de carga.",
                confidence=0.80,
            ))
        
        # ===== Análise de Eficiência =====
        
        # Movimento muito lento
        if sensor_data.height > 2 and sensor_data.speed < 0.1:
            recommendations.append(Recommendation(
                category="efficiency",
                title="Aumentar velocidade",
                description="Velocidade baixa detectada. Aumente para melhorar produtividade.",
                confidence=0.70,
                action="increase_speed_to_0.6",
            ))
        
        # Movimento muito rápido
        if sensor_data.speed > 1.0:
            recommendations.append(Recommendation(
                category="safety",
                title="Reduzir velocidade",
                description="Velocidade acima do recomendado. Reduza para melhor controle.",
                confidence=0.75,
                action="reduce_speed_to_0.7",
            ))
        
        # ===== Análise de Qualidade =====
        
        # Rede com latência alta
        if sensor_data.latency > 20:
            alerts.append({
                "type": "ATENÇÃO",
                "severity": "MÉDIO",
                "title": "LATÊNCIA ELEVADA",
                "message": f"Latência 5G: {sensor_data.latency}ms (recomendado: <15ms)",
            })
        
        # Perda de pacotes
        if sensor_data.packet_loss > 0.05:
            alerts.append({
                "type": "ATENÇÃO",
                "severity": "MÉDIO",
                "title": "PERDA DE PACOTES",
                "message": f"Perda: {sensor_data.packet_loss:.3f}% - Qualidade de sinal degradada",
            })
        
        # Sinal fraco
        if sensor_data.signal_strength < 85:
            recommendations.append(Recommendation(
                category="quality",
                title="Melhorar cobertura 5G",
                description=f"Sinal em {sensor_data.signal_strength}%. Considere reposicionar antena.",
                confidence=0.65,
            ))
        
        # ===== Previsões =====
        
        # Análise de tendência se houver histórico
        if len(self.history) > 5:
            trend_analysis = self._analyze_trends()
            
            if trend_analysis.get("temperature_rising"):
                recommendations.append(Recommendation(
                    category="safety",
                    title="Monitorar temperatura",
                    description="Tendência de aumento de temperatura detectada. Monitore continuamente.",
                    confidence=0.80,
                ))
            
            if trend_analysis.get("sway_increasing"):
                recommendations.append(Recommendation(
                    category="safety",
                    title="Estabilizar carga",
                    description="Balanço progressivo detectado. Reduza velocidade e estabilize.",
                    confidence=0.85,
                ))
        
        # ===== Status geral =====
        
        if alerts:
            status = "COM_ALERTAS"
        else:
            status = "OPERACIONAL"
        
        return {
            "status": status,
            "recommendations": [r.dict() for r in recommendations],
            "alerts": alerts,
            "timestamp": datetime.now().isoformat(),
        }
    
    def _analyze_trends(self) -> Dict:
        """Analisa tendências nos últimos dados"""
        if len(self.history) < 3:
            return {}
        
        recent = self.history[-5:]
        
        temps = [d.temperature for d in recent]
        sways = [d.sway_angle for d in recent]
        
        # Calcula média e tendência
        temp_mean = sum(temps) / len(temps)
        temp_latest = temps[-1]
        temp_trend = temp_latest - temp_mean
        
        sway_mean = sum(abs(s) for s in sways) / len(sways)
        sway_latest = abs(sways[-1])
        sway_trend = sway_latest - sway_mean
        
        return {
            "temperature_rising": temp_trend > 1,
            "temperature_stable": -1 <= temp_trend <= 1,
            "sway_increasing": sway_trend > 1,
            "sway_stable": -1 <= sway_trend <= 1,
        }
    
    def get_summary(self) -> Dict:
        """Retorna resumo da análise atual"""
        if not self.history:
            return {}
        
        latest = self.history[-1]
        
        return {
            "current_weight": latest.weight,
            "current_height": latest.height,
            "current_temperature": latest.temperature,
            "current_sway": latest.sway_angle,
            "current_latency": latest.latency,
            "operation_duration_seconds": len(self.history) * 0.5,  # ~500ms por update
            "recommendations_active": len(self.history[-1:]),
        }