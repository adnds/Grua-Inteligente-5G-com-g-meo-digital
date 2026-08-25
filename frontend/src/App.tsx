import { useEffect, useState, useCallback } from 'react'
import { AlertCircle, Zap, Settings } from 'lucide-react'
import { apiService, wsService } from './services/api'
import type { SensorData, SystemStatus, Alert, CollisionRisk, AnalyticsData } from './types'

import Header from './components/Header'
import StatusCard from './components/StatusCard'
import SensorMonitor from './components/SensorMonitor'
import Controls from './components/Controls'
import SecurityPanel from './components/SecurityPanel'
import HistoryLog from './components/HistoryLog'
import KPIs from './components/KPIs'
import ROICalculator from './components/ROICalculator'
import AIAnalytics from './components/AIAnalytics'

function App() {
  // Estado
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null)
  const [collisionRisk, setCollisionRisk] = useState<CollisionRisk | null>(null)
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isDemo, setIsDemo] = useState(false)
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>([])
  const [selectedTab, setSelectedTab] = useState('dashboard')
  const [showAlerts, setShowAlerts] = useState(true)

  // Inicializa conexões
  useEffect(() => {
    const initConnection = async () => {
      try {
        // Testa conectividade
        const isHealthy = await apiService.healthCheck()
        if (!isHealthy) {
          console.error('❌ Backend não está acessível')
          return
        }

        // Conecta WebSocket
        await wsService.connect()
        setIsConnected(true)

        // Listener para dados
        wsService.on('data', (data) => {
          if (data.sensors) {
            setSensorData(data.sensors)
            if (data.collision_risk) {
              setCollisionRisk(data.collision_risk)
            }
            if (data.recommendations) {
              setAnalyticsData({
                status: data.status || 'OPERACIONAL',
                recommendations: data.recommendations,
                alerts: data.alerts || [],
                timestamp: data.timestamp,
              })
            }
          }
        })

        // Fetch status inicial
        const status = await apiService.getStatus()
        setSystemStatus(status)

        // Carrega dados iniciais
        const sensors = await apiService.getCurrentSensors()
        setSensorData(sensors)
      } catch (error) {
        console.error('Erro ao inicializar:', error)
        setIsConnected(false)
      }
    }

    initConnection()

    return () => {
      wsService.disconnect()
    }
  }, [])

  // Envia comando via WebSocket
  const sendCommand = useCallback((direction: string, intensity = 1.0) => {
    if (!isConnected) {
      console.warn('❌ Não conectado ao servidor')
      return
    }

    wsService.send({
      type: 'CONTROL',
      direction,
      intensity,
      timestamp: new Date().toISOString(),
    })
  }, [isConnected])

  // Inicia modo demo
  const handleStartDemo = useCallback(async () => {
    try {
      setIsDemo(true)
      wsService.send({
        type: 'START_DEMO',
        timestamp: new Date().toISOString(),
      })
      await apiService.startDemo()
    } catch (error) {
      console.error('Erro ao iniciar demo:', error)
      setIsDemo(false)
    }
  }, [])

  // Parada de emergência
  const handleEmergencyStop = useCallback(async () => {
    try {
      await apiService.emergencyStop()
      setActiveAlerts((prev) => [
        ...prev,
        {
          type: 'EMERGÊNCIA',
          severity: 'CRÍTICO',
          title: 'PARADA DE EMERGÊNCIA ATIVADA',
          message: 'Sistema em parada de emergência',
          timestamp: new Date().toISOString(),
        },
      ])
    } catch (error) {
      console.error('Erro ao parar emergência:', error)
    }
  }, [])

  // Reset
  const handleReset = useCallback(async () => {
    try {
      await apiService.resetSimulator()
      setIsDemo(false)
      setActiveAlerts([])
    } catch (error) {
      console.error('Erro ao resetar:', error)
    }
  }, [])

  if (!systemStatus || !sensorData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dark-900">
        <div className="text-center">
          <Zap className="w-12 h-12 animate-pulse text-primary-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Grua Inteligente 5G</h1>
          <p className="text-gray-400 mb-4">Conectando ao servidor...</p>
          {!isConnected && (
            <p className="text-status-warning text-sm">
              ⚠️ Certifique-se que o backend está rodando em http://localhost:8000
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 overflow-x-hidden">
      {/* Header */}
      <Header 
        systemStatus={systemStatus}
        isConnected={isConnected}
        isDemo={isDemo}
      />

      {/* Alerts Banner */}
      {showAlerts && analyticsData?.alerts && analyticsData.alerts.length > 0 && (
        <div className="border-b border-dark-700 bg-dark-800/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <AlertCircle className="w-5 h-5 text-status-warning mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-status-warning">
                    {analyticsData.alerts[0]?.title || 'Alerta Ativo'}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {analyticsData.alerts[0]?.message}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAlerts(false)}
                className="text-gray-400 hover:text-gray-300"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatusCard label="Peso" value={`${sensorData.weight}`} unit="kg" />
          <StatusCard label="Altura" value={`${sensorData.height}`} unit="m" />
          <StatusCard label="Temperatura" value={`${sensorData.temperature}`} unit="°C" />
          <StatusCard label="Latência" value={`${sensorData.latency}`} unit="ms" />
        </div>

        {/* Tabs Navigation */}
        <div className="flex gap-2 border-b border-dark-700 overflow-x-auto">
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'controls', label: '🎮 Teleoperação' },
            { id: 'sensors', label: '📈 Sensores' },
            { id: 'security', label: '🛡️ Segurança' },
            { id: 'analytics', label: '🤖 Analytics' },
            { id: 'kpis', label: '📋 KPIs' },
            { id: 'roi', label: '💰 ROI' },
            { id: 'history', label: '📜 Histórico' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`px-4 py-3 font-medium whitespace-nowrap transition-colors ${
                selectedTab === tab.id
                  ? 'border-b-2 border-primary-500 text-primary-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {selectedTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <SensorMonitor sensorData={sensorData} />
                </div>
                <div>
                  <div className="card-lg space-y-4">
                    <h2 className="text-lg font-semibold">Ações Rápidas</h2>
                    <button
                      onClick={handleStartDemo}
                      disabled={isDemo}
                      className="btn btn-primary w-full"
                    >
                      ▶ Iniciar Demonstração
                    </button>
                    <button
                      onClick={handleEmergencyStop}
                      className="btn btn-danger w-full"
                    >
                      ⏹ PARADA EMERGÊNCIA
                    </button>
                    <button
                      onClick={handleReset}
                      className="btn btn-secondary w-full"
                    >
                      🔄 Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'controls' && (
            <Controls 
              onCommand={sendCommand}
              sensorData={sensorData}
              isDemo={isDemo}
            />
          )}

          {selectedTab === 'sensors' && (
            <SensorMonitor sensorData={sensorData} detailed={true} />
          )}

          {selectedTab === 'security' && (
            <SecurityPanel 
              collisionRisk={collisionRisk}
              sensorData={sensorData}
            />
          )}

          {selectedTab === 'analytics' && analyticsData && (
            <AIAnalytics analyticsData={analyticsData} />
          )}

          {selectedTab === 'kpis' && (
            <KPIs />
          )}

          {selectedTab === 'roi' && (
            <ROICalculator />
          )}

          {selectedTab === 'history' && (
            <HistoryLog />
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-dark-700 bg-dark-800/50 mt-12 py-6 text-center text-sm text-gray-500">
        <p>🔒 MVP Demonstrativo — Não destinado ao controle de equipamentos reais</p>
      </footer>
    </div>
  )
}

export default App
