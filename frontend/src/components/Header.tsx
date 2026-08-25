import { Wifi, WifiOff, AlertCircle } from 'lucide-react'
import type { SystemStatus } from '../types'

interface HeaderProps {
  systemStatus: SystemStatus
  isConnected: boolean
  isDemo: boolean
}

export default function Header({ systemStatus, isConnected, isDemo }: HeaderProps) {
  return (
    <header className="border-b border-dark-700 bg-gradient-tech backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo e Título */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <span className="text-xl font-bold text-white">⚙️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">GRUA INTELIGENTE 5G</h1>
              <p className="text-xs text-gray-400">Teleoperação | Segurança | Gêmeo Digital</p>
            </div>
          </div>

          {/* Status Central */}
          <div className="flex-1 flex items-center justify-center gap-6 max-w-2xl">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-status-success animate-pulse"></div>
                <span className="text-sm font-semibold text-status-success">OPERACIONAL</span>
              </div>
              <p className="text-xs text-gray-400">Sistema: OK</p>
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold text-primary-400">5G Privado</p>
              <p className="text-xs text-gray-400">
                {systemStatus['5g_network']?.latency_ms || 8}ms latência
              </p>
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold text-primary-400">
                {systemStatus['5g_network']?.availability || 99.98}%
              </p>
              <p className="text-xs text-gray-400">Disponibilidade</p>
            </div>
          </div>

          {/* Status Conexão + Demo */}
          <div className="flex items-center gap-4">
            {/* WebSocket Status */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800 border border-dark-700">
              {isConnected ? (
                <>
                  <Wifi className="w-4 h-4 text-status-success" />
                  <span className="text-xs font-medium text-status-success">Conectado</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-status-error" />
                  <span className="text-xs font-medium text-status-error">Desconectado</span>
                </>
              )}
            </div>

            {/* Demo Badge */}
            {isDemo && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-status-warning/10 border border-status-warning/30">
                <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse"></div>
                <span className="text-xs font-medium text-status-warning">DEMO ATIVA</span>
              </div>
            )}

            {/* Hora */}
            <div className="text-xs text-gray-400 font-mono text-right">
              <p className="font-semibold">{new Date().toLocaleTimeString('pt-BR')}</p>
              <p>{new Date().toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
