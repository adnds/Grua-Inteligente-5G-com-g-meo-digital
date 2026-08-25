import { useState } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import type { SensorData } from '../types'

interface ControlsProps {
  onCommand: (direction: string, intensity?: number) => void
  sensorData: SensorData
  isDemo: boolean
}

export default function Controls({ onCommand, sensorData, isDemo }: ControlsProps) {
  const [activeButton, setActiveButton] = useState<string | null>(null)

  const handleButton = (direction: string) => {
    setActiveButton(direction)
    onCommand(direction, 1.0)
    setTimeout(() => setActiveButton(null), 200)
  }

  const directions = [
    { label: 'Frente', command: 'forward', icon: ChevronUp },
    { label: 'Trás', command: 'backward', icon: ChevronDown },
    { label: 'Esquerda', command: 'left', icon: ChevronLeft },
    { label: 'Direita', command: 'right', icon: ChevronRight },
    { label: 'Subir', command: 'up', icon: ChevronUp },
    { label: 'Descer', command: 'down', icon: ChevronDown },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Joystick Horizontal */}
        <div className="card-lg">
          <h3 className="text-sm font-semibold text-gray-400 mb-6 text-center">
            🎮 Movimento Horizontal
          </h3>

          <div className="flex flex-col items-center gap-4">
            {/* Cima - Forward */}
            <button
              onClick={() => handleButton('forward')}
              disabled={isDemo}
              className={`p-4 rounded-lg transition-all ${
                activeButton === 'forward'
                  ? 'bg-primary-600 scale-95'
                  : 'bg-dark-700 hover:bg-dark-600'
              } disabled:opacity-50`}
            >
              <ChevronUp className="w-6 h-6" />
            </button>

            {/* Esquerda e Direita */}
            <div className="flex gap-4">
              <button
                onClick={() => handleButton('left')}
                disabled={isDemo}
                className={`p-4 rounded-lg transition-all ${
                  activeButton === 'left'
                    ? 'bg-primary-600 scale-95'
                    : 'bg-dark-700 hover:bg-dark-600'
                } disabled:opacity-50`}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="px-8 py-4 bg-dark-800 rounded-lg border border-dark-700 text-center">
                <p className="text-xs text-gray-500 mb-1">Posição</p>
                <p className="text-sm font-mono font-semibold">
                  X: {sensorData.position_x.toFixed(1)}m
                </p>
                <p className="text-sm font-mono font-semibold">
                  Y: {sensorData.position_y.toFixed(1)}m
                </p>
              </div>

              <button
                onClick={() => handleButton('right')}
                disabled={isDemo}
                className={`p-4 rounded-lg transition-all ${
                  activeButton === 'right'
                    ? 'bg-primary-600 scale-95'
                    : 'bg-dark-700 hover:bg-dark-600'
                } disabled:opacity-50`}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Baixo - Backward */}
            <button
              onClick={() => handleButton('backward')}
              disabled={isDemo}
              className={`p-4 rounded-lg transition-all ${
                activeButton === 'backward'
                  ? 'bg-primary-600 scale-95'
                  : 'bg-dark-700 hover:bg-dark-600'
              } disabled:opacity-50`}
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>

          {/* Velocidade */}
          <div className="mt-6 pt-6 border-t border-dark-700">
            <p className="text-xs text-gray-500 mb-2">Velocidade Atual</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-dark-800 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all"
                  style={{ width: `${(sensorData.speed / 1.0) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-mono font-semibold">
                {sensorData.speed.toFixed(2)} m/s
              </span>
            </div>
          </div>
        </div>

        {/* Joystick Vertical */}
        <div className="card-lg">
          <h3 className="text-sm font-semibold text-gray-400 mb-6 text-center">
            ⬆️ Elevação / Descida
          </h3>

          <div className="flex flex-col items-center gap-4 min-h-[400px]">
            {/* Subir */}
            <button
              onClick={() => handleButton('up')}
              disabled={isDemo}
              className={`p-4 rounded-lg transition-all mb-auto ${
                activeButton === 'up'
                  ? 'bg-status-success scale-95'
                  : 'bg-dark-700 hover:bg-dark-600'
              } disabled:opacity-50`}
            >
              <ChevronUp className="w-6 h-6" />
            </button>

            {/* Display de Altura */}
            <div className="px-8 py-12 bg-dark-800 rounded-lg border border-dark-700 text-center flex-1 flex flex-col justify-center">
              <p className="text-xs text-gray-500 mb-3">Altura Atual</p>
              <p className="text-4xl font-bold text-status-success mb-2">
                {sensorData.height.toFixed(1)}
              </p>
              <p className="text-sm text-gray-400">metros</p>

              {/* Progress bar */}
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0m</span>
                  <span>12m</span>
                </div>
                <div className="w-full bg-dark-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-status-success to-primary-500 transition-all"
                    style={{ width: `${(sensorData.height / 12) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Descer */}
            <button
              onClick={() => handleButton('down')}
              disabled={isDemo}
              className={`p-4 rounded-lg transition-all mt-auto ${
                activeButton === 'down'
                  ? 'bg-status-success scale-95'
                  : 'bg-dark-700 hover:bg-dark-600'
              } disabled:opacity-50`}
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Dados de Operação */}
        <div className="card-lg space-y-4">
          <h3 className="text-sm font-semibold text-gray-400">📊 Status da Operação</h3>

          <div className="space-y-3">
            {/* Peso */}
            <div>
              <p className="text-xs text-gray-500 mb-1">Peso da Carga</p>
              <p className="text-lg font-bold text-primary-400">
                {sensorData.weight.toFixed(0)} kg
              </p>
              <div className="mt-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500"
                  style={{ width: `${(sensorData.weight / 1000) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Temperatura */}
            <div>
              <p className="text-xs text-gray-500 mb-1">Temperatura</p>
              <p className="text-lg font-bold text-status-warning">
                {sensorData.temperature.toFixed(1)}°C
              </p>
              <div className="mt-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-status-warning"
                  style={{ width: `${(sensorData.temperature / 60) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Balanço */}
            <div>
              <p className="text-xs text-gray-500 mb-1">Ângulo de Balanço</p>
              <p className="text-lg font-bold text-primary-400">
                {sensorData.sway_angle.toFixed(1)}°
              </p>
              <div className="mt-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500"
                  style={{ width: `${(Math.abs(sensorData.sway_angle) / 15) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Vibração */}
            <div>
              <p className="text-xs text-gray-500 mb-1">Vibração</p>
              <p className="text-lg font-bold text-primary-400">
                {sensorData.vibration.toFixed(2)}G
              </p>
              <div className="mt-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500"
                  style={{ width: `${(sensorData.vibration / 1) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Latência */}
            <div>
              <p className="text-xs text-gray-500 mb-1">Latência 5G</p>
              <p className="text-lg font-bold text-primary-400">
                {sensorData.latency}ms
              </p>
              <div className="mt-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500"
                  style={{ width: `${Math.min((sensorData.latency / 50) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="pt-4 border-t border-dark-700">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-success animate-pulse"></div>
              <span className="text-xs font-medium text-status-success">
                {isDemo ? '🤖 Modo Demo Ativo' : '✅ Pronto para Teleoperação'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Instruções */}
      <div className="card p-4 bg-dark-800/50 border-dark-700">
        <p className="text-xs text-gray-500 text-center">
          <strong>📌 Instruções:</strong> Use os botões para controlar a grua. A demonstração automática desabilita
          os controles manuais. Clique em "PARADA EMERGÊNCIA" para parar tudo.
        </p>
      </div>
    </div>
  )
}
