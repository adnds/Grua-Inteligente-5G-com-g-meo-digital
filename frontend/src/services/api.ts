/**
 * Serviço de API
 * Cliente HTTP e WebSocket para comunicação com backend
 */

import axios from 'axios';
import type { SensorData, SystemStatus } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/control';

// ============================================================================
// Cliente HTTP
// ============================================================================

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Status
  async getStatus() {
    const response = await apiClient.get('/status');
    return response.data;
  },

  async getCurrentSensors(): Promise<SensorData> {
    const response = await apiClient.get('/sensors/current');
    return response.data;
  },

  // Operações
  async getOperationHistory(limit = 50) {
    const response = await apiClient.get(`/operations/history?limit=${limit}`);
    return response.data;
  },

  async resetSimulator() {
    const response = await apiClient.post('/operations/reset');
    return response.data;
  },

  // Comandos
  async emergencyStop() {
    const response = await apiClient.post('/commands/emergency-stop');
    return response.data;
  },

  async startDemo() {
    const response = await apiClient.post('/demo/start');
    return response.data;
  },

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await apiClient.get('/');
      return response.status === 200;
    } catch {
      return false;
    }
  },
};

// ============================================================================
// WebSocket
// ============================================================================

export class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 2000;
  private listeners: Map<string, Function[]> = new Map();
  private messageQueue: any[] = [];

  connect(url: string = WS_URL): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(url);

        this.ws.onopen = () => {
          console.log('✅ WebSocket conectado');
          this.reconnectAttempts = 0;
          this.flushMessageQueue();
          this.emit('connected');
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.emit('data', data);
          } catch (e) {
            console.error('Erro ao parsear WebSocket:', e);
          }
        };

        this.ws.onerror = (error) => {
          console.error('❌ WebSocket erro:', error);
          this.emit('error', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('❌ WebSocket desconectado');
          this.emit('disconnected');
          this.attemptReconnect(url);
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  private attemptReconnect(url: string) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * this.reconnectAttempts;
      console.log(`🔄 Reconectando em ${delay}ms... (tentativa ${this.reconnectAttempts})`);
      
      setTimeout(() => {
        this.connect(url).catch(() => {
          // Silencia erro de reconexão
        });
      }, delay);
    }
  }

  private flushMessageQueue() {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift();
      this.send(message);
    }
  }

  send(data: any) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.warn('⚠️ WebSocket não está conectado, enfileirando mensagem');
      this.messageQueue.push(data);
      return;
    }

    try {
      this.ws.send(JSON.stringify(data));
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
    }
  }

  on(event: string, listener: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(listener);
  }

  off(event: string, listener: Function) {
    const listeners = this.listeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  private emit(event: string, data?: any) {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.forEach((listener) => listener(data));
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}

// Instância global
export const wsService = new WebSocketService();
