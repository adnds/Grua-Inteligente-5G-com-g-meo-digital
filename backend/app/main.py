"""
Grua Inteligente 5G — Backend FastAPI
Servidor central para simulação, dados e lógica de negócio
"""

import os
import json
import asyncio
from datetime import datetime
from typing import Dict, List
from contextlib import asynccontextmanager

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn

from app.services.simulator import SensorSimulator
from app.services.collision import CollisionDetector
from app.services.analytics import AIAnalytics
from app.models.schemas import (
    OperationStatus,
    SensorData,
    CommandMessage,
    AlertMessage,
)
from app.database.db import Database

# ============================================================================
# Inicialização Global
# ============================================================================

# Instâncias globais
simulator: SensorSimulator = None
collision_detector: CollisionDetector = None
ai_analytics: AIAnalytics = None
database: Database = None

# WebSocket conexões ativas
active_connections: List[WebSocket] = []


# ============================================================================
# Lifespan Context (FastAPI 0.93+)
# ============================================================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Gerencia inicialização e shutdown da aplicação
    """
    print(" Iniciando Grua Inteligente 5G Backend...")
    
    global simulator, collision_detector, ai_analytics, database
    
    try:
        # Inicializa banco de dados
        database = Database()
        database.init_db()
        print(" Conectado ao banco: grua-5g.db")
        print(" Banco de dados inicializado")
        
        # Inicializa simulador
        simulator = SensorSimulator()
        print(" Simulador de sensores inicializado")
        
        # Inicializa detector de colisão
        collision_detector = CollisionDetector()
        print(" Detector de colisão inicializado")
        
        # Inicializa analytics
        ai_analytics = AIAnalytics()
        print(" AI Analytics inicializado")
        
        # Inicia task de simulação
        asyncio.create_task(simulation_loop())
        print(" Loop de simulação iniciado")
        
        print(" Sistema OPERACIONAL | Aguardando conexões...")
    except Exception as e:
        print(f" Erro na inicialização: {e}")
    
    yield
    
    # Shutdown
    print(" Encerrando servidor...")
    active_connections.clear()


# ============================================================================
# Aplicação FastAPI
# ============================================================================

app = FastAPI(
    title="Grua Inteligente 5G",
    description="MVP Demonstrativo — Teleoperação + Gêmeo Digital + 5G",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS para React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================================
# Loop de Simulação
# ============================================================================

async def simulation_loop():
    """
    Loop contínuo que atualiza sensores e envia para clientes
    """
    while True:
        try:
            if not simulator or not collision_detector or not ai_analytics:
                await asyncio.sleep(1)
                continue
            
            # Gera novos dados de sensores
            sensor_data = simulator.update()
            
            # Detecta possíveis colisões
            collision_risk = collision_detector.calculate_risk(
                height=sensor_data.height,
                position_x=sensor_data.position_x,
                position_y=sensor_data.position_y,
                sway_angle=sensor_data.sway_angle,
            )
            
            # Análise inteligente
            recommendations = ai_analytics.analyze(sensor_data)
            
            # Constrói mensagem de broadcast
            broadcast_data = {
                "timestamp": datetime.now().isoformat(),
                "sensors": sensor_data.dict(),
                "collision_risk": collision_risk,
                "recommendations": recommendations,
                "status": "OPERANDO" if simulator.is_operating else "PARADO",
            }
            
            # Envia para todos os clientes WebSocket conectados
            disconnected = []
            for connection in active_connections:
                try:
                    await connection.send_json(broadcast_data)
                except Exception as e:
                    disconnected.append(connection)
            
            # Remove conexões mortas
            for conn in disconnected:
                try:
                    if conn in active_connections:
                        active_connections.remove(conn)
                except (ValueError, IndexError):
                    pass
            
            # Aguarda antes de próxima atualização (~500ms)
            await asyncio.sleep(0.5)
            
        except Exception as e:
            print(f" Erro no simulation loop: {e}")
            await asyncio.sleep(1)


# ============================================================================
# Rotas REST
# ============================================================================

@app.get("/")
async def root():
    """Raiz da API"""
    return {
        "name": "Grua Inteligente 5G",
        "status": "OPERACIONAL",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/status")
async def get_status():
    """Status geral do sistema"""
    if not simulator:
        raise HTTPException(status_code=503, detail="Sistema não inicializado")
    
    return {
        "system_status": "OPERACIONAL",
        "timestamp": datetime.now().isoformat(),
        "simulator_running": simulator.is_operating,
        "active_connections": len(active_connections),
        "database_status": "OK" if database else "ERRO",
        "5g_network": {
            "status": "CONECTADO",
            "latency_ms": 8,
            "availability": 99.98,
            "jitter_ms": 2,
            "packet_loss_percent": 0.01,
            "throughput_mbps": 850,
            "qos": "CRÍTICO",
        },
    }


@app.get("/sensors/current")
async def get_current_sensors():
    """Retorna dados atuais dos sensores"""
    if not simulator:
        raise HTTPException(status_code=503, detail="Simulador não disponível")
    
    return simulator.get_current_data().dict()


@app.get("/operations/history")
async def get_operations_history(limit: int = 50):
    """Retorna histórico de operações do banco de dados"""
    if not database:
        raise HTTPException(status_code=503, detail="Banco de dados não disponível")
    
    try:
        operations = database.get_operations(limit)
        return {
            "count": len(operations),
            "operations": [
                {
                    "id": op.get("id"),
                    "timestamp": op.get("timestamp"),
                    "event": op.get("event"),
                    "status": op.get("status"),
                }
                for op in operations
            ],
        }
    except Exception as e:
        print(f" Erro ao buscar histórico: {e}")
        return {"count": 0, "operations": []}


@app.post("/operations/reset")
async def reset_simulator():
    """Reseta o simulador"""
    if not simulator:
        raise HTTPException(status_code=503, detail="Simulador não disponível")
    
    try:
        simulator.reset()
        if database:
            database.add_operation("RESET_SISTEMA", "OK")
        
        return {"message": "Simulador resetado com sucesso"}
    except Exception as e:
        print(f" Erro ao resetar: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/commands/emergency-stop")
async def emergency_stop():
    """Comando de parada de emergência"""
    if not simulator:
        raise HTTPException(status_code=503, detail="Simulador não disponível")
    
    try:
        simulator.emergency_stop()
        if database:
            database.add_operation("PARADA_EMERGÊNCIA", "CRÍTICO")
        
        # Notifica todos os clientes
        alert = {
            "type": "EMERGÊNCIA",
            "message": "PARADA DE EMERGÊNCIA ATIVADA",
            "severity": "CRÍTICO",
            "timestamp": datetime.now().isoformat(),
        }
        
        disconnected = []
        for connection in active_connections:
            try:
                await connection.send_json({"alert": alert})
            except Exception:
                disconnected.append(connection)
        
        # Limpa conexões mortas
        for conn in disconnected:
            try:
                if conn in active_connections:
                    active_connections.remove(conn)
            except (ValueError, IndexError):
                pass
        
        return {"status": "PARADA_EMERGÊNCIA_ATIVADA"}
    except Exception as e:
        print(f" Erro na parada de emergência: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/demo/start")
async def start_demo():
    """Inicia modo demonstração automático"""
    if not simulator:
        raise HTTPException(status_code=503, detail="Simulador não disponível")
    
    try:
        simulator.start_demo_mode()
        
        return {
            "message": "Modo demonstração iniciado",
            "scenario": "Teleoperação completa de carga tóxica em reator químico",
        }
    except Exception as e:
        print(f" Erro ao iniciar demo: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# WebSocket para Comunicação em Tempo Real
# ============================================================================

@app.websocket("/ws/control")
async def websocket_control(websocket: WebSocket):
    """
    WebSocket para receber comandos e enviar dados em tempo real
    """
    await websocket.accept()
    active_connections.append(websocket)
    print(f" Cliente WebSocket conectado | Total: {len(active_connections)}")
    
    try:
        while True:
            try:
                # Recebe dados do cliente
                data = await websocket.receive_text()
                
                # Processa comandos
                if data:
                    try:
                        command = json.loads(data)
                        
                        # Processa ações
                        action = command.get("action")
                        
                        if action == "demo_start":
                            if simulator:
                                simulator.start_demo_mode()
                        elif action == "emergency_stop":
                            if simulator:
                                simulator.emergency_stop()
                        elif action == "reset":
                            if simulator:
                                simulator.reset()
                        elif "direction" in command and simulator:
                            direction = command.get("direction")
                            intensity = command.get("intensity", 1.0)
                            simulator.apply_command(direction, intensity)
                    except (json.JSONDecodeError, KeyError, ValueError) as e:
                        print(f"Erro ao processar comando: {e}")
                        pass
            except WebSocketDisconnect:
                break
            except Exception as e:
                print(f"Erro ao receber dados WebSocket: {e}")
                break
                
    except Exception as e:
        print(f"Erro na conexão WebSocket: {e}")
    finally:
        # Desconecta com segurança
        try:
            if websocket in active_connections:
                active_connections.remove(websocket)
        except (ValueError, IndexError):
            pass
        print(f" Cliente desconectado | Total: {len(active_connections)}")


# ============================================================================
# Inicialização
# ============================================================================

if __name__ == "__main__":
    PORT = int(os.getenv("PORT", 8000))
    print(f" Iniciando servidor na porta {PORT}...")
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=PORT,
        reload=True,
        log_level="info",
    )
