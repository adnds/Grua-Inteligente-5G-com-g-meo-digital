import { AlertTriangle, Shield } from 'lucide-react'
import type { CollisionRisk, SensorData } from '../types'

interface SecurityPanelProps {
  collisionRisk: CollisionRisk | null
  sensorData: SensorData
}

export default function SecurityPanel({ collisionRisk, sensorData }: SecurityPanelProps) {
  const getRiskColor = (risk: number) => {
    if (risk < 10) return 'text-status-success'
    if (risk < 30) return 'text-status-warning'
    if (risk < 60) return 'text-status-warning'
    return 'text-status-error'
  }

  const getRiskBgColor = (risk: number) => {
    if (risk < 10) return 'bg-status-success/10'
    if (risk < 30) return 'bg-status-warning/10'
    if (risk < 60) return 'bg-status-warning/10'
    return 'bg-status-error/10'
  }

  const getRiskStatus = (risk: number) => {
    if (risk < 10) return '✅ SEGURO'
    if (risk < 30) return '⚠️ ATENÇÃO'
    if (risk < 60) return '⚠️ ALTO RISCO'
    return '🚨 CRÍTICO'
  }

  return (
    <div className="space-y-6">
      {/* Risco de Colisão */}
      {collisionRisk && (
        <div className="card-lg space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Segurança Operacional
            </h2>
            <div className={`px-3 py-1 rounded-lg text-xs font-semibold ${getRiskColor(collisionRisk.collision_risk_percent)} ${getRiskBgColor(collisionRisk.collision_risk_percent)}`}>
              {getRiskStatus(collisionRisk.collision_risk_percent)}
            </div>
          </div>

          {/* Risco de Colisão Principal */}
          <div className={`p-6 rounded-lg border-2 ${collisionRisk.collision_risk_percent > 50 ? 'border-status-error bg-status-error/5' : 'border-primary-500/30 bg-primary-500/5'}`}>
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-2">Risco de Colisão</p>
              <p className={`text-4xl font-bold mb-2 ${getRiskColor(collisionRisk.collision_risk_percent)}`}>
                {collisionRisk.collision_risk_percent.toFixed(1)}%
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-dark-700 rounded-full h-4 overflow-hidden mb-4">
              <div
                className={`h-full transition-all ${
                  collisionRisk.collision_risk_percent < 10
                    ? 'bg-status-success'
                    : collisionRisk.collision_risk_percent < 30
                    ? 'bg-status-warning'
                    : 'bg-status-error'
                }`}
                style={{ width: `${collisionRisk.collision_risk_percent}%` }}
              ></div>
            </div>

            {/* Status */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Obstáculo Mais Próximo</p>
                <p className="font-semibold text-primary-400">{collisionRisk.closest_obstacle}</p>
              </div>
              <div>
                <p className="text-gray-500">Distância Mínima</p>
                <p className="font-semibold text-primary-400">{collisionRisk.minimum_distance_m.toFixed(2)}m</p>
              </div>
            </div>
          </div>

          {/* Zonas de Segurança */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-lg border ${collisionRisk.safe_zone ? 'border-status-success/50 bg-status-success/5' : 'border-dark-700 bg-dark-800/50'}`}>
              <p className="text-xs text-gray-500 mb-2">Zona Segura (Operador)</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${collisionRisk.safe_zone ? 'bg-status-success animate-pulse' : 'bg-gray-600'}`}></div>
                <p className="font-semibold">
                  {collisionRisk.safe_zone ? '✅ Operador em zona segura' : '❌ Fora da zona segura'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-dark-700 bg-dark-800/50">
              <p className="text-xs text-gray-500 mb-2">Distância do Reator</p>
              <p className="font-semibold text-primary-400">{collisionRisk.reactor_distance_m.toFixed(2)}m</p>
            </div>
          </div>

          {/* Dados Operacionais */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-dark-700">
            <div>
              <p className="text-xs text-gray-500 mb-1">Balanço Atual</p>
              <p className={`font-semibold ${Math.abs(collisionRisk.sway_angle) > 8 ? 'text-status-warning' : 'text-status-success'}`}>
                {collisionRisk.sway_angle.toFixed(1)}°
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Posição X</p>
              <p className="font-semibold text-primary-400">{collisionRisk.load_position.x.toFixed(1)}m</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Posição Y</p>
              <p className="font-semibold text-primary-400">{collisionRisk.load_position.y.toFixed(1)}m</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Altura Z</p>
              <p className="font-semibold text-primary-400">{collisionRisk.load_position.z.toFixed(1)}m</p>
            </div>
          </div>
        </div>
      )}

      {/* Alertas de Segurança */}
      <div className="card-lg space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Alertas Ativos
        </h3>

        <div className="space-y-3">
          {/* Exemplo de alerta */}
          {Math.abs(sensorData.sway_angle) > 8 && (
            <div className="alert alert-warning">
              <div className="flex gap-3">
                <span className="text-lg">⚠️</span>
                <div>
                  <p className="font-semibold">BALANÇO EXCESSIVO</p>
                  <p className="text-sm">Ângulo da carga: {sensorData.sway_angle.toFixed(1)}° (limite: 8°)</p>
                </div>
              </div>
            </div>
          )}

          {sensorData.temperature > 50 && (
            <div className="alert alert-error">
              <div className="flex gap-3">
                <span className="text-lg">🔥</span>
                <div>
                  <p className="font-semibold">TEMPERATURA CRÍTICA</p>
                  <p className="text-sm">Temperatura: {sensorData.temperature.toFixed(1)}°C</p>
                </div>
              </div>
            </div>
          )}

          {sensorData.weight > 1100 && (
            <div className="alert alert-error">
              <div className="flex gap-3">
                <span className="text-lg">⚖️</span>
                <div>
                  <p className="font-semibold">SOBRECARGA DETECTADA</p>
                  <p className="text-sm">Peso: {sensorData.weight.toFixed(0)}kg (capacidade: 1000kg)</p>
                </div>
              </div>
            </div>
          )}

          {sensorData.vibration > 0.8 && (
            <div className="alert alert-warning">
              <div className="flex gap-3">
                <span className="text-lg">📳</span>
                <div>
                  <p className="font-semibold">VIBRAÇÃO EXCESSIVA</p>
                  <p className="text-sm">Vibração: {sensorData.vibration.toFixed(2)}G</p>
                </div>
              </div>
            </div>
          )}

          {sensorData.latency > 20 && (
            <div className="alert alert-warning">
              <div className="flex gap-3">
                <span className="text-lg">📡</span>
                <div>
                  <p className="font-semibold">LATÊNCIA ELEVADA</p>
                  <p className="text-sm">Latência 5G: {sensorData.latency}ms (recomendado: &lt;15ms)</p>
                </div>
              </div>
            </div>
          )}

          {![
            Math.abs(sensorData.sway_angle) > 8,
            sensorData.temperature > 50,
            sensorData.weight > 1100,
            sensorData.vibration > 0.8,
            sensorData.latency > 20,
          ].some(Boolean) && (
            <div className="alert alert-success p-4 text-center">
              <p className="font-semibold">✅ Nenhum alerta ativo</p>
              <p className="text-sm">Operação dentro dos parâmetros normais</p>
            </div>
          )}
        </div>
      </div>

      {/* Zonas de Perigo */}
      <div className="card-lg">
        <h3 className="text-lg font-semibold mb-4">🗺️ Mapa de Zonas</h3>
        <div className="p-6 bg-dark-800 rounded-lg border border-dark-700 text-center">
          <p className="text-sm text-gray-400 mb-4">Visualização 3D do ambiente (implementado na próxima fase)</p>
          <div className="w-full h-60 bg-dark-900 rounded-lg border border-dark-700 flex items-center justify-center">
            <span className="text-gray-600">Gêmeo Digital 3D</span>
          </div>
        </div>
      </div>
    </div>
  )
}
