"""
Simulador de Sensores
Gera dados contínuos e realistas de uma operação de grua industrial
"""

import random
import math
from datetime import datetime, timedelta
from typing import Optional

from app.models.schemas import SensorData


class SensorSimulator:
    """Simula sensores de uma grua industrial"""
    
    def __init__(self):
        self.reset()
        self.is_operating = True
        self.demo_mode = False
        self.demo_step = 0
        self.demo_start_time = None
        
        # Dados atuais
        self._current_data: Optional[SensorData] = None
    
    def reset(self):
        """Reseta o simulador para estado inicial"""
        # --- Lanxess: Densidade 500kg/m3 ---
        self._volume = 1.7
        self._weight = self._volume * 500.0
        
        self._height = 0.5
        self._position_x = 50.0  # Movido para o centro para cálculo do raio
        self._position_y = 50.0
        self._speed = 0.0
        self._sway_angle = 0.0
        self._temperature = 28.0
        self._vibration = 0.0
        self._latency = 8
        self._packet_loss = 0.01
        self._signal_strength = 96
        
        self._motor_status = "NORMAL"
        self._brake_status = "NORMAL"
        self._communication_status = "NORMAL"
        
        self._command_queue = []
        self._operation_steps = 0
        
        self.is_operating = True
        self.demo_mode = False
        self.demo_step = 0
    
    def emergency_stop(self):
        """Para emergência - congela movimento"""
        self._speed = 0.0
        self._sway_angle = 0.0
        self.is_operating = False
    
    def start_demo_mode(self):
        """Inicia modo de demonstração automática"""
        self.demo_mode = True
        self.demo_step = 0
        self.demo_start_time = datetime.now()
        self.is_operating = True
    
    def apply_command(self, direction: str, intensity: float = 1.0):
        """
        Aplica comando de movimento
        direction: up, down, left, right, forward, backward
        """
        if not self.is_operating:
            return
        
        intensity = max(0, min(1, intensity))
        
        # Mapeamento de movimentos
        if direction == "up":
            self._command_queue.append(("height", 0.5 * intensity))
        elif direction == "down":
            self._command_queue.append(("height", -0.5 * intensity))
        elif direction == "left":
            self._command_queue.append(("x", -0.8 * intensity))
        elif direction == "right":
            self._command_queue.append(("x", 0.8 * intensity))
        elif direction == "forward":
            self._command_queue.append(("y", -0.8 * intensity))
        elif direction == "backward":
            self._command_queue.append(("y", 0.8 * intensity))
    
    def update(self) -> SensorData:
        """
        Atualiza o estado de todos os sensores
        Chamado aproximadamente a cada 500ms
        """
        # Se em modo demo, executa roteiro
        if self.demo_mode:
            self._update_demo_mode()
        else:
            self._update_manual_mode()
        
        # Aplica degradação natural
        self._apply_natural_dynamics()
        
        # Simula variações de rede
        self._update_network_stats()
        
        # Cria objeto de dados com validações
        self._current_data = SensorData(
            weight=round(self._weight, 1),
            height=round(self._height, 1),
            position_x=round(self._position_x, 1),
            position_y=round(self._position_y, 1),
            speed=max(0, round(self._speed, 2)),
            sway_angle=round(self._sway_angle, 1),
            temperature=round(self._temperature, 1),
            vibration=max(0, round(self._vibration, 2)),
            latency=int(self._latency),
            packet_loss=round(self._packet_loss, 4),
            signal_strength=int(self._signal_strength),
            motor_status=self._motor_status,
            brake_status=self._brake_status,
            communication_status=self._communication_status,
        )
        
        return self._current_data
    
    def get_current_data(self) -> SensorData:
        """Retorna dados atuais sem atualizar"""
        if self._current_data is None:
            return self.update()
        return self._current_data
    
    def _update_demo_mode(self):
        """Executa o scenario de demonstração automático"""
        # 10 etapas:
        # 0: Inicialização
        # 1: Elevação da carga
        # 2: Movimento horizontal
        # 3: Carga está oscilando
        # 4: Correção automática
        # 5: Continuando movimento
        # 6: Aproximação do destino
        # 7: Descida controlada
        # 8: Posicionamento final
        # 9: Operação concluída
        
        elapsed = (datetime.now() - self.demo_start_time).total_seconds()
        
        if self.demo_step == 0:
            # Inicialização
            self._height = 0.5
            self._position_x = 50.0
            self._position_y = 50.0
            self._speed = 0.0
            self._sway_angle = 0.0
            self._temperature = 28.0 + random.uniform(-1, 1)
            
            if elapsed > 2:
                self.demo_step = 1
        
        elif self.demo_step == 1:
            # Elevação da carga (0-8 segundos)
            progress = min((elapsed - 2) / 8, 1.0)
            self._height = 0.5 + (8.0 * progress)
            self._speed = 0.8 * (1 - abs(progress - 0.5))
            self._temperature = 28.0 + (10 * progress)
            
            # Vibrações iniciais
            self._vibration = 0.2 + (0.3 * progress)
            
            if progress >= 1.0:
                self.demo_step = 2
        
        elif self.demo_step == 2:
            # Movimento horizontal (10 segundos)
            progress = min((elapsed - 10) / 10, 1.0)
            self._position_x = 50.0 + (25 * progress)
            self._speed = 0.8
            self._sway_angle = 2.0 * math.sin(progress * math.pi * 2)
            self._vibration = 0.15 + (0.1 * random.random())
            
            if progress >= 1.0:
                self.demo_step = 3
        
        elif self.demo_step == 3:
            # Balanço excessivo detectado (5 segundos)
            progress = min((elapsed - 20) / 5, 1.0)
            self._sway_angle = 5.0 + (8.0 * progress)
            self._speed = 0.5
            self._vibration = 0.3 + (0.4 * progress)
            
            if progress >= 1.0:
                self.demo_step = 4
        
        elif self.demo_step == 4:
            # Correção automática (5 segundos)
            progress = min((elapsed - 25) / 5, 1.0)
            self._sway_angle = 13.0 * (1 - progress)
            self._speed = 0.3 + (0.3 * progress)
            self._vibration = 0.7 * (1 - progress)
            
            if progress >= 1.0:
                self.demo_step = 5
        
        elif self.demo_step == 5:
            # Continuando movimento (8 segundos)
            progress = min((elapsed - 30) / 8, 1.0)
            self._position_x = 75.0 + (15 * progress)
            self._speed = 0.6
            self._sway_angle = 1.0 * math.sin(progress * math.pi)
            self._vibration = 0.12
            self._temperature = 38.0 + (2 * progress)
            
            if progress >= 1.0:
                self.demo_step = 6
        
        elif self.demo_step == 6:
            # Aproximação do destino (5 segundos)
            progress = min((elapsed - 38) / 5, 1.0)
            self._position_x = 90.0 + (5 * progress)
            self._speed = 0.6 * (1 - progress)
            self._sway_angle = 0.0
            self._vibration = 0.1
            
            if progress >= 1.0:
                self.demo_step = 7
        
        elif self.demo_step == 7:
            # Descida controlada (8 segundos)
            progress = min((elapsed - 43) / 8, 1.0)
            self._height = 8.5 - (7.5 * progress)
            self._speed = 0.5 * progress
            self._vibration = 0.15 - (0.1 * progress)
            
            if progress >= 1.0:
                self.demo_step = 8
        
        elif self.demo_step == 8:
            # Posicionamento final (3 segundos)
            progress = min((elapsed - 51) / 3, 1.0)
            self._height = 1.0
            self._speed = 0.0
            self._sway_angle = 0.0
            
            if progress >= 1.0:
                self.demo_step = 9
        
        elif self.demo_step == 9:
            # Finalização
            self._height = 1.0
            self._speed = 0.0
            self._sway_angle = 0.0
            self._vibration = 0.05
            self.demo_mode = False
            self.is_operating = False
    
    def _update_manual_mode(self):
        """Atualiza movimento manual controlado por joystick"""
        # Processa fila de comandos com tratamento de erro
        if self._command_queue and len(self._command_queue) > 0:
            try:
                command = self._command_queue.pop(0)
                if isinstance(command, tuple) and len(command) == 2:
                    axis, value = command
                    
                    if axis == "height":
                        self._height = max(0.5, min(12.0, self._height + value * 0.05))
                    elif axis == "x":
                        self._position_x = max(0, min(100, self._position_x + value * 0.1))
                    elif axis == "y":
                        self._position_y = max(0, min(100, self._position_y + value * 0.1))
            except (ValueError, IndexError, TypeError):
                pass
        
        # Cálcula velocidade baseado em movimento com validação
        self._speed = max(0, min(0.8, abs(self._speed) + random.uniform(-0.05, 0.05)))
    
    def _apply_natural_dynamics(self):
        """Simula dinâmica natural da carga"""
        # --- Lógica Lanxess (Aparas de Aço) ---
        if self.is_operating and not self.demo_mode:
            # Volume em m³ variando levemente
            self._volume += random.uniform(-0.2, 0.2)
            self._volume = max(0.5, min(6.0, self._volume))
            
            # Densidade aparente 500 kg/m³
            self._weight = self._volume * 500.0
        
        # Temperatura aumenta gradualmente
        if self._speed > 0:
            self._temperature += random.uniform(0, 0.5)
        else:
            self._temperature -= random.uniform(0, 0.1)
        
        self._temperature = max(25, min(60, self._temperature))
        
        # Balanço amortece naturalmente
        self._sway_angle *= 0.95
        
        # Vibração relacionada a movimento
        if self._speed > 0:
            self._vibration = 0.1 + (0.3 * self._speed) + random.uniform(-0.05, 0.05)
        else:
            self._vibration *= 0.9
        
        self._vibration = max(0, self._vibration)
    
    def _update_network_stats(self):
        """Simula variações de rede 5G com validação"""
        # Latência varia entre 5-15ms
        self._latency = int(max(5, min(15, self._latency + random.uniform(-1, 1))))
        
        # Perda de pacotes (<0.1%)
        self._packet_loss = max(0, min(0.1, self._packet_loss + random.uniform(-0.01, 0.01)))
        
        # Força do sinal (85-100%)
        self._signal_strength = int(max(85, min(100, self._signal_strength + random.uniform(-2, 2))))
        
        # Status comunicação
        if self._signal_strength > 90:
            self._communication_status = "NORMAL"
        elif self._signal_strength > 80:
            self._communication_status = "DEGRADADO"
        else:
            self._communication_status = "CRÍTICO"