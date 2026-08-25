import { useState } from 'react'
import { Calculator, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ROIState {
  initialInvestment: number
  monthlyCostCurrent: number
  monthlyCostNew: number
  operationsPerMonth: number
  avgValuePerOp: number
  timeReductionPercent: number
  incidentReductionPercent: number
}

export default function ROICalculator() {
  const [roi, setRoi] = useState<ROIState>({
    initialInvestment: 1500000,
    monthlyCostCurrent: 45000,
    monthlyCostNew: 20000,
    operationsPerMonth: 150,
    avgValuePerOp: 5000,
    timeReductionPercent: 35,
    incidentReductionPercent: 85,
  })

  const handleChange = (field: keyof ROIState, value: number) => {
    setRoi((prev) => ({ ...prev, [field]: value }))
  }

  // Cálculos
  const monthlySavings =
    roi.monthlyCostCurrent -
    roi.monthlyCostNew +
    roi.operationsPerMonth *
      roi.avgValuePerOp *
      (roi.timeReductionPercent / 100) *
      0.1 // 10% da economia de tempo convertida em valor

  const annualSavings = monthlySavings * 12

  const roiPercent = (annualSavings / roi.initialInvestment) * 100

  const paybackMonths = roi.initialInvestment / monthlySavings

  const breakEvenDate = new Date()
  breakEvenDate.setMonth(breakEvenDate.getMonth() + Math.ceil(paybackMonths))

  const chartData = [
    {
      mes: 'Investimento Inicial',
      valor: -roi.initialInvestment,
    },
    ...Array.from({ length: 24 }, (_, i) => ({
      mes: `Mês ${i + 1}`,
      valor: monthlySavings * (i + 1) - roi.initialInvestment,
    })),
  ]

  return (
    <div className="space-y-6">
      {/* Resumo Financeiro */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-lg">
          <p className="text-xs text-gray-500 uppercase mb-2">Economia Mensal</p>
          <p className="text-3xl font-bold text-status-success">
            R$ {(monthlySavings / 1000).toFixed(0)}K
          </p>
          <p className="text-xs text-gray-400 mt-2">Redução de custos operacionais</p>
        </div>

        <div className="card-lg">
          <p className="text-xs text-gray-500 uppercase mb-2">Economia Anual</p>
          <p className="text-3xl font-bold text-status-success">
            R$ {(annualSavings / 1000).toFixed(0)}K
          </p>
          <p className="text-xs text-gray-400 mt-2">12 meses de operação</p>
        </div>

        <div className="card-lg">
          <p className="text-xs text-gray-500 uppercase mb-2">ROI Anual</p>
          <p className={`text-3xl font-bold ${roiPercent > 100 ? 'text-status-success' : 'text-status-warning'}`}>
            {roiPercent.toFixed(0)}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Retorno sobre investimento</p>
        </div>

        <div className="card-lg">
          <p className="text-xs text-gray-500 uppercase mb-2">Payback</p>
          <p className="text-3xl font-bold text-primary-400">
            {paybackMonths.toFixed(1)}
          </p>
          <p className="text-xs text-gray-400 mt-2">meses para recuperar investimento</p>
        </div>
      </div>

      {/* Gráfico de Recuperação */}
      <div className="card-lg">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Análise de Recuperação (24 meses)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="mes"
              stroke="#6b7280"
              style={{ fontSize: '11px' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              formatter={(value: number) => `R$ ${(value / 1000000).toFixed(2)}M`}
            />
            <Bar
              dataKey="valor"
              fill={(entry) => (entry.valor < 0 ? '#ef4444' : '#10b981')}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Inputs Editáveis */}
      <div className="card-lg space-y-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Parâmetros Editáveis
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Investimento */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              💰 Investimento Inicial (R$)
            </label>
            <input
              type="number"
              value={roi.initialInvestment}
              onChange={(e) => handleChange('initialInvestment', Number(e.target.value))}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              R$ {(roi.initialInvestment / 1000000).toFixed(1)}M
            </p>
          </div>

          {/* Custo Mensal Atual */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              📉 Custo Mensal Atual (R$)
            </label>
            <input
              type="number"
              value={roi.monthlyCostCurrent}
              onChange={(e) => handleChange('monthlyCostCurrent', Number(e.target.value))}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Sem teleoperação
            </p>
          </div>

          {/* Custo Mensal Novo */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              📈 Custo Mensal Novo (R$)
            </label>
            <input
              type="number"
              value={roi.monthlyCostNew}
              onChange={(e) => handleChange('monthlyCostNew', Number(e.target.value))}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Com teleoperação
            </p>
          </div>

          {/* Operações por Mês */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              📊 Operações/Mês
            </label>
            <input
              type="number"
              value={roi.operationsPerMonth}
              onChange={(e) => handleChange('operationsPerMonth', Number(e.target.value))}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Valor Médio por Operação */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              💵 Valor Médio/Operação (R$)
            </label>
            <input
              type="number"
              value={roi.avgValuePerOp}
              onChange={(e) => handleChange('avgValuePerOp', Number(e.target.value))}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Redução de Tempo */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              ⏱️ Redução de Tempo (%)
            </label>
            <input
              type="number"
              value={roi.timeReductionPercent}
              onChange={(e) => handleChange('timeReductionPercent', Number(e.target.value))}
              min="0"
              max="100"
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Redução de Incidentes */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              🛡️ Redução de Incidentes (%)
            </label>
            <input
              type="number"
              value={roi.incidentReductionPercent}
              onChange={(e) => handleChange('incidentReductionPercent', Number(e.target.value))}
              min="0"
              max="100"
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-white font-mono focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>
      </div>

      {/* Resumo Executivo */}
      <div className="card-lg space-y-4 bg-gradient-to-br from-primary-500/10 to-status-success/10 border border-primary-500/30">
        <h3 className="text-lg font-semibold">✅ Resumo Executivo</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-400">Break-even:</p>
            <p className="text-xl font-bold text-status-success">
              {breakEvenDate.toLocaleDateString('pt-BR', {
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Valor Presente Líquido (5 anos):</p>
            <p className="text-xl font-bold text-status-success">
              R$ {((annualSavings * 5 - roi.initialInvestment) / 1000000).toFixed(1)}M
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-500 pt-4 border-t border-primary-500/20">
          ⚠️ <strong>Valores demonstrativos para MVP</strong> — Substituir por dados reais da operação
          antes da apresentação executiva. Considera análise de risco, sazonalidade e
          variáveis macroeconômicas.
        </p>
      </div>
    </div>
  )
}
