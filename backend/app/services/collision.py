"""
Detector de Colisão
Calcula risco de colisão e proximidade de obstáculos
"""

import math
from typing import Dict, Tuple


class CollisionDetector:
    """Detecta e avalia riscos de colisão"""
    
    # 28 Reatores dispostos radialmente (Lanxess)
    REACTORS = []
    for i in range(28):
        angle = math.radians(i * (360/28))
        rx = 50 + 15 * math.cos(angle)
        ry = 50 + 15 * math.sin(angle)
        REACTORS.append({"name": f"Reator R{i+1:02d}", "x": rx, "y": ry, "radius": 2})
        
    STRUCTURE_ZONES = [
        {"name": "Coluna A", "x": 20, "y": 30, "radius": 2},
        {"name": "Coluna B", "x": 80, "y": 30, "radius": 2},
        {"name": "Parede Sul", "x": 50, "y": 5, "radius": 1},
        {"name": "Parede Norte", "x": 50, "y": 85, "radius": 1},
    ]
    
    # Zona segura (operador remoto)
    SAFE_ZONE = {"x": 10, "y": 10, "radius": 15}
    
    def __init__(self):
        self.last_collision_risk = 0.0
        self.last_closest_obstacle = "Nenhum"
        self.last_min_distance = float('inf')
    
    def calculate_risk(
        self,
        height: float,
        position_x: float,
        position_y: float,
        sway_angle: float,
    ) -> Dict:
        """
        Calcula risco de colisão baseado em posição e estado
        Retorna análise completa
        """
        # Calcula posição atual da carga
        load_x = position_x
        load_y = position_y
        load_z = height
        
        # Considera o balanço na posição final da carga
        sway_rad = math.radians(sway_angle)
        cable_length = 8.0  # Comprimento aproximado do cabo
        
        sway_offset_x = cable_length * math.sin(sway_rad)
        actual_load_x = load_x + sway_offset_x
        
        min_distance = float('inf')
        closest_obstacle = "Nenhum"
        collision_risk = 0.0
        
        # ===== Verifica proximidade dos 28 Reatores (Lanxess) =====
        reactor_distance = float('inf')
        for reactor in self.REACTORS:
            dist = self._distance_to_point(
                actual_load_x, load_y, load_z,
                reactor["x"],
                reactor["y"],
                0,  # Reator está no chão
            )
            
            clearance = dist - reactor["radius"]
            
            if clearance < min_distance:
                min_distance = max(0, clearance)
                closest_obstacle = reactor["name"]
            
            if dist < reactor_distance:
                reactor_distance = dist
        
        # ===== Verifica proximidade de estruturas =====
        for structure in self.STRUCTURE_ZONES:
            struct_distance = self._distance_to_point(
                actual_load_x, load_y, load_z,
                structure["x"],
                structure["y"],
                0,
            )
            
            struct_clearance = struct_distance - structure["radius"]
            
            if struct_clearance < min_distance:
                min_distance = max(0, struct_clearance)
                closest_obstacle = structure["name"]
        
        # ===== Verifica limites da área de operação =====
        # Limites: 0-100 em x, 0-100 em y, 0-12 em z
        if position_x < 2:
            min_distance = min(min_distance, position_x)
            closest_obstacle = "Parede Oeste"
        elif position_x > 98:
            min_distance = min(min_distance, 100 - position_x)
            closest_obstacle = "Parede Leste"
        
        if position_y < 2:
            min_distance = min(min_distance, position_y)
            closest_obstacle = "Parede Sul"
        elif position_y > 98:
            min_distance = min(min_distance, 100 - position_y)
            closest_obstacle = "Parede Norte"
        
        if height > 11.8:
            min_distance = min(min_distance, 12.0 - height)
            closest_obstacle = "Teto"
        
        # ===== Calcula risco de colisão =====
        # Zona de segurança: > 3 metros
        # Zona de atenção: 1-3 metros
        # Zona de perigo: < 1 metro
        
        if min_distance >= 3.0:
            collision_risk = 0.0
            status = "SEGURO"
        elif min_distance >= 1.5:
            # Risco cresce exponencialmente na zona de atenção
            collision_risk = 25.0 * (1.5 - min_distance) / 1.5
            status = "ATENÇÃO"
        elif min_distance >= 0.5:
            collision_risk = 25.0 + (50.0 * (1.5 - min_distance) / 1.0)
            status = "PERIGO"
        else:
            collision_risk = 95.0
            status = "CRÍTICO"
        
        # Considera balanço excessivo como fator de risco
        if abs(sway_angle) > 8:
            collision_risk += 15 * (abs(sway_angle) - 8) / 7
        
        collision_risk = max(0, min(100, collision_risk))
        
        # Armazena últimos valores
        self.last_collision_risk = collision_risk
        self.last_closest_obstacle = closest_obstacle
        self.last_min_distance = min_distance
        
        return {
            "collision_risk_percent": round(collision_risk, 1),
            "minimum_distance_m": round(min_distance, 2),
            "closest_obstacle": closest_obstacle,
            "status": status,
            "sway_angle": round(sway_angle, 1),
            "load_position": {
                "x": round(actual_load_x, 1),
                "y": round(load_y, 1),
                "z": round(load_z, 1),
            },
            "safe_zone": self._is_in_safe_zone(position_x, position_y),
            "reactor_distance_m": round(reactor_distance, 2),
        }
    
    def get_risk_level(self) -> str:
        """Retorna nível de risco textual"""
        risk = self.last_collision_risk
        
        if risk < 10:
            return "BAIXO"
        elif risk < 30:
            return "MÉDIO"
        elif risk < 60:
            return "ALTO"
        else:
            return "CRÍTICO"
    
    def should_auto_stop(self) -> bool:
        """Determina se deve ativar parada automática"""
        return self.last_collision_risk > 80
    
    def _distance_to_point(
        self,
        x1: float, y1: float, z1: float,
        x2: float, y2: float, z2: float,
    ) -> float:
        """Calcula distância euclidiana 3D"""
        dx = x2 - x1
        dy = y2 - y1
        dz = z2 - z1
        return math.sqrt(dx*dx + dy*dy + dz*dz)
    
    def _is_in_safe_zone(self, x: float, y: float) -> bool:
        """Verifica se está na zona segura de operação"""
        dx = self.SAFE_ZONE["x"] - x
        dy = self.SAFE_ZONE["y"] - y
        distance = math.sqrt(dx*dx + dy*dy)
        return distance <= self.SAFE_ZONE["radius"]
    
    def get_danger_zones(self) -> Dict:
        """Retorna definições de zonas de perigo para frontend"""
        return {
            "reactors": self.REACTORS,
            "structures": self.STRUCTURE_ZONES,
            "safe_zone": self.SAFE_ZONE,
            "bounds": {
                "x_min": 0,
                "x_max": 100,
                "y_min": 0,
                "y_max": 100,
                "z_max": 12,
            },
        }