"""
Banco de Dados SQLite
Persiste histórico de operações, alertas e sensores
"""

import sqlite3
import json
from datetime import datetime, timedelta
from typing import List, Dict, Optional


class Database:
    """Gerencia banco de dados SQLite para MVP"""
    
    DB_FILE = "grua-5g.db"
    
    def __init__(self):
        self.connection = None
        self.connect()
    
    def connect(self):
        """Conecta ao banco de dados"""
        try:
            self.connection = sqlite3.connect(self.DB_FILE)
            self.connection.row_factory = sqlite3.Row
            print(f" Conectado ao banco: {self.DB_FILE}")
        except sqlite3.Error as e:
            print(f" Erro ao conectar: {e}")
    
    def init_db(self):
        """Inicializa tabelas"""
        try:
            cursor = self.connection.cursor()
            
            # Tabela de operações
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS operations (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                    event TEXT NOT NULL,
                    status TEXT,
                    description TEXT
                )
            """)
            
            # Tabela de alertas
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS alerts (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                    type TEXT,
                    severity TEXT,
                    title TEXT,
                    message TEXT,
                    acknowledged BOOLEAN DEFAULT 0
                )
            """)
            
            # Tabela de sensores (time-series)
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS sensor_readings (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                    weight REAL,
                    height REAL,
                    position_x REAL,
                    position_y REAL,
                    temperature REAL,
                    sway_angle REAL,
                    vibration REAL,
                    speed REAL,
                    latency INTEGER,
                    packet_loss REAL,
                    signal_strength INTEGER
                )
            """)
            
            # Tabela de KPIs
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS kpis (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                    cycles_per_hour REAL,
                    average_cycle_time REAL,
                    human_exposure_minutes REAL,
                    incidents_count INTEGER,
                    average_latency REAL,
                    availability_percent REAL,
                    operation_time_reduction REAL,
                    risk_exposure_reduction REAL
                )
            """)
            
            self.connection.commit()
            print(" Banco de dados inicializado")
        
        except sqlite3.Error as e:
            print(f" Erro ao inicializar: {e}")
    
    def add_operation(self, event: str, status: str, description: str = ""):
        """Adiciona um registro de operação"""
        try:
            cursor = self.connection.cursor()
            cursor.execute("""
                INSERT INTO operations (event, status, description)
                VALUES (?, ?, ?)
            """, (event, status, description))
            self.connection.commit()
        except sqlite3.Error as e:
            print(f" Erro ao adicionar operação: {e}")
    
    def add_alert(self, alert_type: str, severity: str, title: str, message: str):
        """Adiciona um alerta"""
        try:
            cursor = self.connection.cursor()
            cursor.execute("""
                INSERT INTO alerts (type, severity, title, message)
                VALUES (?, ?, ?, ?)
            """, (alert_type, severity, title, message))
            self.connection.commit()
        except sqlite3.Error as e:
            print(f" Erro ao adicionar alerta: {e}")
    
    def add_sensor_reading(self, data: Dict):
        """Adiciona leitura de sensor"""
        try:
            cursor = self.connection.cursor()
            cursor.execute("""
                INSERT INTO sensor_readings (
                    weight, height, position_x, position_y,
                    temperature, sway_angle, vibration, speed,
                    latency, packet_loss, signal_strength
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                data.get("weight"),
                data.get("height"),
                data.get("position_x"),
                data.get("position_y"),
                data.get("temperature"),
                data.get("sway_angle"),
                data.get("vibration"),
                data.get("speed"),
                data.get("latency"),
                data.get("packet_loss"),
                data.get("signal_strength"),
            ))
            self.connection.commit()
        except sqlite3.Error as e:
            print(f" Erro ao adicionar leitura: {e}")
    
    def get_operations(self, limit: int = 50) -> List[Dict]:
        """Retorna histórico de operações"""
        try:
            cursor = self.connection.cursor()
            cursor.execute("""
                SELECT * FROM operations
                ORDER BY id DESC
                LIMIT ?
            """, (limit,))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
        
        except sqlite3.Error as e:
            print(f" Erro ao buscar operações: {e}")
            return []
    
    def get_alerts(self, limit: int = 20, unacknowledged_only: bool = False) -> List[Dict]:
        """Retorna alertas"""
        try:
            cursor = self.connection.cursor()
            
            if unacknowledged_only:
                query = """
                    SELECT * FROM alerts
                    WHERE acknowledged = 0
                    ORDER BY id DESC
                    LIMIT ?
                """
            else:
                query = """
                    SELECT * FROM alerts
                    ORDER BY id DESC
                    LIMIT ?
                """
            
            cursor.execute(query, (limit,))
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
        
        except sqlite3.Error as e:
            print(f" Erro ao buscar alertas: {e}")
            return []
    
    def get_sensor_history(self, minutes: int = 60) -> List[Dict]:
        """Retorna histórico de sensores dos últimos N minutos"""
        try:
            cursor = self.connection.cursor()
            
            # Calcula timestamp de N minutos atrás
            cutoff_time = (datetime.now() - timedelta(minutes=minutes)).isoformat()
            
            cursor.execute("""
                SELECT * FROM sensor_readings
                WHERE timestamp > ?
                ORDER BY timestamp DESC
            """, (cutoff_time,))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
        
        except sqlite3.Error as e:
            print(f" Erro ao buscar histórico: {e}")
            return []
    
    def get_kpis_latest(self) -> Optional[Dict]:
        """Retorna últimos KPIs calculados"""
        try:
            cursor = self.connection.cursor()
            cursor.execute("""
                SELECT * FROM kpis
                ORDER BY id DESC
                LIMIT 1
            """)
            
            row = cursor.fetchone()
            return dict(row) if row else None
        
        except sqlite3.Error as e:
            print(f" Erro ao buscar KPIs: {e}")
            return None
    
    def calculate_kpis(self) -> Dict:
        """Calcula KPIs baseado em dados históricos"""
        try:
            sensor_history = self.get_sensor_history(minutes=60)
            
            if not sensor_history:
                return {}
            
            # Operações por hora (simulado)
            operations_count = len(self.get_operations(limit=1000))
            cycles_per_hour = max(1, operations_count / 1)
            
            # Ciclo médio
            average_cycle_time = 300.0  # segundos (simulado)
            
            # Exposição humana (antes vs depois)
            human_exposure_before = 60  # minutos/operação sem teleoperação
            human_exposure_after = 5    # minutos/operação com teleoperação
            
            # Incidentes
            alerts = self.get_alerts(limit=1000)
            incidents = len([a for a in alerts if a.get("severity") in ["CRÍTICO", "ALTO"]])
            
            # Latência média
            latencies = [s.get("latency", 8) for s in sensor_history]
            avg_latency = sum(latencies) / len(latencies) if latencies else 8
            
            # Disponibilidade (99.98%)
            availability = 99.98
            
            return {
                "cycles_per_hour": cycles_per_hour,
                "average_cycle_time": average_cycle_time,
                "human_exposure_minutes": human_exposure_after,
                "human_exposure_reduction_percent": (
                    (human_exposure_before - human_exposure_after) / human_exposure_before * 100
                ),
                "incidents_count": incidents,
                "average_latency": avg_latency,
                "availability_percent": availability,
                "operation_time_reduction": 35,  # % (estimado)
                "risk_exposure_reduction": 85,    # % (estimado)
            }
        
        except Exception as e:
            print(f" Erro ao calcular KPIs: {e}")
            return {}
    
    def close(self):
        """Fecha conexão com banco"""
        if self.connection:
            self.connection.close()
