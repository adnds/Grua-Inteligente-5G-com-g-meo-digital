import { useEffect, useState } from 'react'
import { apiService } from '../services/api'
import type { OperationRecord } from '../types'
import { Clock, CheckCircle, AlertCircle, Zap } from 'lucide-react'

export default function HistoryLog() {
  const [operations, setOperations] = useState<OperationRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await apiService.getOperationHistory(50)
        setOperations(data.operations || [])
      } catch (error) {
        console.error('Erro ao carregar histórico:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadHistory()
    const interval = setInterval(loadHistory, 5000)
    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'OK':
        return <CheckCircle className="w-4 h-4 text-status-success" />
      case 'ATENÇÃO':
        return <AlertCircle className="w-4 h-4 text-status-warning" />
      case 'CRÍTICO':
        return <Zap className="w-4 h-4 text-status-error" />
      default:
        return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div className="card-lg space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">📜 Histórico de Operações</h2>
        <span className="text-sm text-gray-500">{operations.length} registros</span>
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-gray-400">Carregando histórico...</p>
        </div>
      ) : operations.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-400">Nenhum registro ainda</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Horário</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Evento</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {operations.map((op, idx) => (
                <tr
                  key={idx}
                  className="border-b border-dark-700 hover:bg-dark-800/50 transition-colors"
                >
                  <td className="py-3 px-4 font-mono text-xs text-gray-400">
                    {new Date(op.timestamp).toLocaleTimeString('pt-BR')}
                  </td>
                  <td className="py-3 px-4">{op.event}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {getStatusIcon(op.status)}
                      <span className="text-xs font-medium">{op.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
