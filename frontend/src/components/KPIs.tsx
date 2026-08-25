import { TrendingUp, Activity, Shield, Zap } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

const kpiData = [
  { name: 'Ciclos/hora', value: 4.2, unit: 'ops' },
  { name: 'Tempo médio', value: 14.3, unit: 'min' },
  { name: 'Disponibilidade', value: 99.98, unit: '%' },
  { name: 'Redução tempo', value: 35, unit: '%' },
  { name: 'Redução risco', value: 85, unit: '%' },
  { name: 'ROI anual', value: 100, unit: '%' },
]

const performanceData = [
  { hora: '10:00', produtividade: 95, segurança: 98, eficiencia: 92 },
  { hora: '10:30', produtividade: 97, segurança: 96, eficiencia: 94 },
  { hora: '11:00', produtividade: 94, segurança: 99, eficiencia: 95 },
  { hora: '11:30', produtividade: 98, segurança: 97, eficiencia: 96 },
  { hora: '12:00', produtividade: 96, segurança: 98, eficiencia: 94 },
]

export default function KPIs() {
  return (
    <div className="space-y-6">
      {/* Cards de KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">Produtividade</p>
              <p className="text-3xl font-bold text-status-success mt-2">4.2</p>
              <p className="text-sm text-gray-400">ciclos/hora</p>
            </div>
            <TrendingUp className="w-8 h-8 text-status-success opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            +15% vs sem teleoperação
          </div>
        </div>

        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">Segurança</p>
              <p className="text-3xl font-bold text-status-success mt-2">85%</p>
              <p className="text-sm text-gray-400">redução de risco</p>
            </div>
            <Shield className="w-8 h-8 text-status-success opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            0 incidentes operacionais
          </div>
        </div>

        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">Disponibilidade</p>
              <p className="text-3xl font-bold text-primary-400 mt-2">99.98%</p>
              <p className="text-sm text-gray-400">uptime 5G</p>
            </div>
            <Activity className="w-8 h-8 text-primary-400 opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            ~29 segundos downtime/mês
          </div>
        </div>

        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">Latência Média</p>
              <p className="text-3xl font-bold text-primary-400 mt-2">8</p>
              <p className="text-sm text-gray-400">millisegundos</p>
            </div>
            <Zap className="w-8 h-8 text-primary-400 opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            ~5-15ms real-time
          </div>
        </div>

        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">ROI Anual</p>
              <p className="text-3xl font-bold text-status-success mt-2">100%</p>
              <p className="text-sm text-gray-400">retorno esperado</p>
            </div>
            <TrendingUp className="w-8 h-8 text-status-success opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            Payback: 12 meses
          </div>
        </div>

        <div className="card-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">Economia Mensal</p>
              <p className="text-3xl font-bold text-status-success mt-2">R$ 125K</p>
              <p className="text-sm text-gray-400">redução de custos</p>
            </div>
            <TrendingUp className="w-8 h-8 text-status-success opacity-50" />
          </div>
          <div className="pt-3 border-t border-dark-700 text-xs text-gray-500">
            ~R$ 1,5M anuais
          </div>
        </div>
      </div>

      {/* Gráfico de Performance */}
      <div className="card-lg">
        <h3 className="text-lg font-semibold mb-4">📊 Performance ao Longo do Tempo</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="hora" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#9ca3af' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="produtividade"
              stroke="#10b981"
              strokeWidth={2}
              name="Produtividade (%)"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="segurança"
              stroke="#0ea5e9"
              strokeWidth={2}
              name="Segurança (%)"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="eficiencia"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Eficiência (%)"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tabela de Indicadores */}
      <div className="card-lg">
        <h3 className="text-lg font-semibold mb-4">📈 Indicadores Operacionais</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Indicador</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Valor</th>
                <th className="text-right py-3 px-4 text-gray-500 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {kpiData.map((kpi, idx) => (
                <tr key={idx} className="border-b border-dark-700 hover:bg-dark-800/50">
                  <td className="py-3 px-4">{kpi.name}</td>
                  <td className="py-3 px-4 text-right font-mono font-semibold">
                    {kpi.value.toFixed(2)} {kpi.unit}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-status-success/20 text-status-success">
                      ✓ OK
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
