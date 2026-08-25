import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from 'recharts'
import type { SensorData } from '../types'

interface SensorMonitorProps {
  sensorData: SensorData
  detailed?: boolean
}

interface ChartData {
  timestamp: string
  weight: number
  temperature: number
  sway_angle: number
  height: number
  speed: number
  vibration: number
  latency: number
}

export default function SensorMonitor({ sensorData, detailed = false }: SensorMonitorProps) {
  const [chartData, setChartData] = useState<ChartData[]>([])

  useEffect(() => {
    // Adiciona novo ponto ao gráfico
    setChartData((prev) => {
      const newData = [
        ...prev,
        {
          timestamp: new Date(sensorData.timestamp).toLocaleTimeString('pt-BR'),
          weight: sensorData.weight,
          temperature: sensorData.temperature,
          sway_angle: sensorData.sway_angle,
          height: sensorData.height,
          speed: sensorData.speed,
          vibration: sensorData.vibration,
          latency: sensorData.latency,
        },
      ]

      // Mantém apenas os últimos 30 pontos
      return newData.slice(-30)
    })
  }, [sensorData])

  const chartConfig = {
    margin: { top: 5, right: 30, left: 0, bottom: 5 },
    height: 300,
  }

  if (!detailed) {
    return (
      <div className="card-lg space-y-6">
        <h2 className="text-lg font-semibold">Monitoramento em Tempo Real</h2>

        {/* Temperatura */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-2">🌡️ Temperatura</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData} {...chartConfig}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Area
                type="monotone"
                dataKey="temperature"
                stroke="#f59e0b"
                fillOpacity={1}
                fill="url(#colorTemp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Altura e Peso */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-2">📏 Altura vs Peso</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="left" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="height"
                stroke="#0ea5e9"
                dot={false}
                name="Altura (m)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="weight"
                stroke="#10b981"
                dot={false}
                name="Peso (kg)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Balanço e Vibração */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 mb-2">⚖️ Balanço vs Vibração</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="left" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="sway_angle"
                stroke="#f59e0b"
                dot={false}
                name="Balanço (°)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="vibration"
                stroke="#ef4444"
                dot={false}
                name="Vibração (G)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }

  // Vista detalhada
  return (
    <div className="space-y-6">
      {/* Todas as métricas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperatura */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">🌡️ Temperatura</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData} {...chartConfig}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Area
                type="monotone"
                dataKey="temperature"
                stroke="#f59e0b"
                fillOpacity={1}
                fill="url(#colorTemp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Altura */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">📏 Altura</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="height"
                stroke="#0ea5e9"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Peso */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">⚖️ Peso</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#10b981"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Balanço */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">🔄 Ângulo de Balanço</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="sway_angle"
                stroke="#f59e0b"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Velocidade */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">💨 Velocidade</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="speed"
                stroke="#8b5cf6"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Vibração */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">📳 Vibração</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="vibration"
                stroke="#ef4444"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Latência */}
        <div className="card-lg">
          <h3 className="text-sm font-medium text-gray-400 mb-4">📡 Latência 5G</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData} {...chartConfig}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              />
              <Line
                type="monotone"
                dataKey="latency"
                stroke="#06b6d4"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
