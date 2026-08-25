import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react'
import type { AnalyticsData } from '../types'

interface AIAnalyticsProps {
  analyticsData: AnalyticsData
}

export default function AIAnalytics({ analyticsData }: AIAnalyticsProps) {
  return (
    <div className="space-y-6">
      {/* Status */}
      <div className="card-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-status-warning" />
            AI Safety Analytics
          </h2>
          <span
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${
              analyticsData.status === 'OPERACIONAL'
                ? 'bg-status-success/20 text-status-success'
                : 'bg-status-warning/20 text-status-warning'
            }`}
          >
            {analyticsData.status}
          </span>
        </div>

        <p className="text-sm text-gray-400">
          Análise em tempo real do estado operacional com recomendações inteligentes para otimização
          e segurança
        </p>
      </div>

      {/* Recomendações */}
      {analyticsData.recommendations && analyticsData.recommendations.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recomendações ({analyticsData.recommendations.length})
          </h3>

          {analyticsData.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="card p-4 border-l-4"
              style={{
                borderLeftColor:
                  rec.confidence > 0.9
                    ? '#10b981'
                    : rec.confidence > 0.7
                    ? '#f59e0b'
                    : '#6b7280',
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold">{rec.title}</h4>
                <span className="text-xs px-2 py-1 rounded bg-primary-500/20 text-primary-400">
                  {(rec.confidence * 100).toFixed(0)}% confiança
                </span>
              </div>

              <p className="text-sm text-gray-400 mb-3">{rec.description}</p>

              <div className="flex items-center gap-2">
                <span
                  className={`inline-block px-2 py-1 text-xs rounded font-medium ${
                    rec.category === 'safety'
                      ? 'bg-status-error/20 text-status-error'
                      : rec.category === 'efficiency'
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'bg-status-warning/20 text-status-warning'
                  }`}
                >
                  {rec.category === 'safety'
                    ? '🛡️ Segurança'
                    : rec.category === 'efficiency'
                    ? '⚡ Eficiência'
                    : '📊 Qualidade'}
                </span>

                {rec.action && (
                  <span className="text-xs text-gray-500 font-mono">
                    Ação: {rec.action}
                  </span>
                )}
              </div>

              {/* Confidence Bar */}
              <div className="mt-3 pt-3 border-t border-dark-700">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-dark-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-400"
                      style={{ width: `${rec.confidence * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    {(rec.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-6 text-center">
          <p className="text-gray-400">✅ Nenhuma recomendação — sistema operando normalmente</p>
        </div>
      )}

      {/* Alertas */}
      {analyticsData.alerts && analyticsData.alerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Alertas Ativos ({analyticsData.alerts.length})
          </h3>

          {analyticsData.alerts.map((alert, idx) => (
            <div
              key={idx}
              className={`card p-4 border-l-4 ${
                alert.severity === 'CRÍTICO'
                  ? 'border-status-error bg-status-error/5'
                  : alert.severity === 'ALTO'
                  ? 'border-status-warning bg-status-warning/5'
                  : 'border-primary-500/30 bg-primary-500/5'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-lg">
                  {alert.severity === 'CRÍTICO'
                    ? '🚨'
                    : alert.severity === 'ALTO'
                    ? '⚠️'
                    : 'ℹ️'}
                </span>
                <div className="flex-1">
                  <h4 className="font-semibold">{alert.title}</h4>
                  <p className="text-sm text-gray-400 mt-1">{alert.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Insights Operacionais */}
      <div className="card-lg space-y-4">
        <h3 className="text-lg font-semibold">📈 Insights Operacionais</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-dark-800/50 rounded-lg border border-dark-700">
            <p className="text-xs text-gray-500 uppercase mb-2">Eficiência Média</p>
            <p className="text-2xl font-bold text-primary-400">94%</p>
            <p className="text-xs text-gray-500 mt-1">Otimização contínua detectada</p>
          </div>

          <div className="p-4 bg-dark-800/50 rounded-lg border border-dark-700">
            <p className="text-xs text-gray-500 uppercase mb-2">Conformidade</p>
            <p className="text-2xl font-bold text-status-success">99.8%</p>
            <p className="text-xs text-gray-500 mt-1">Dentro de parâmetros operacionais</p>
          </div>

          <div className="p-4 bg-dark-800/50 rounded-lg border border-dark-700">
            <p className="text-xs text-gray-500 uppercase mb-2">Risco Predito</p>
            <p className="text-2xl font-bold text-status-success">Baixo</p>
            <p className="text-xs text-gray-500 mt-1">Próximas 2 horas: sem incidentes</p>
          </div>

          <div className="p-4 bg-dark-800/50 rounded-lg border border-dark-700">
            <p className="text-xs text-gray-500 uppercase mb-2">Ações Recomendadas</p>
            <p className="text-2xl font-bold text-primary-400">3</p>
            <p className="text-xs text-gray-500 mt-1">Para otimização da operação</p>
          </div>
        </div>
      </div>

      {/* Histórico de Análise */}
      <div className="card-lg">
        <h3 className="text-lg font-semibold mb-4">📊 Histórico de Análise</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-lg">
            <span className="text-lg">✅</span>
            <div className="flex-1">
              <p className="text-sm font-medium">Temperatura dentro dos parâmetros operacionais</p>
              <p className="text-xs text-gray-500">há 2 minutos</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-lg">
            <span className="text-lg">✅</span>
            <div className="flex-1">
              <p className="text-sm font-medium">Rede 5G estável com latência ótima</p>
              <p className="text-xs text-gray-500">há 5 minutos</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-lg">
            <span className="text-lg">ℹ️</span>
            <div className="flex-1">
              <p className="text-sm font-medium">Tendência de balanço estabilizada</p>
              <p className="text-xs text-gray-500">há 8 minutos</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-lg">
            <span className="text-lg">✅</span>
            <div className="flex-1">
              <p className="text-sm font-medium">Vibração dentro dos limites aceitáveis</p>
              <p className="text-xs text-gray-500">há 12 minutos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="card p-4 bg-dark-800/50 border-dark-700">
        <p className="text-xs text-gray-500 text-center">
          <strong>🤖 IA Determinística:</strong> Análise baseada em regras de negócio e thresholds
          pré-configurados. Versão de produção pode incluir modelos de ML para predições mais
          sofisticadas.
        </p>
      </div>
    </div>
  )
}
