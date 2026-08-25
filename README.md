# Grua Inteligente 5G — MVP Demonstrativo

**Teleoperação | Segurança | Gêmeo Digital | IoT | 5G Privado**

Solução inovadora para controle remoto de equipamentos industriais em áreas de risco crítico, utilizando rede 5G privada, sensores em tempo real e gêmeo digital para supervisão operacional.

---

## 🎯 Objetivos do MVP

- [x] Dashboard de Central de Operações Industrial
- [x] Simulação de dados de sensores em tempo real
- [x] Teleoperação com joystick virtual
- [x] Gêmeo Digital 3D sincronizado
- [x] Monitoramento 5G Privado
- [x] Sistema de Segurança com alertas
- [x] KPIs operacionais
- [x] Calculadora de ROI/Payback
- [x] Modo demonstração automático

---

## 🚀 Quick Start

### Pré-requisitos

- **Python 3.10+**
- **Node.js 18+**
- **npm ou yarn**

### Instalação e Execução

```bash
# 1. Clone e entre no diretório
cd grua-5g-mvp

# 2. Instale dependências do backend
cd backend
pip install -r requirements.txt

# 3. Inicie o servidor FastAPI (em outro terminal)
python app/main.py
# Saída: Uvicorn running on http://localhost:8000

# 4. Em um terceiro terminal, configure e inicie o frontend
cd frontend
npm install
npm run dev
# Saída: VITE running on http://localhost:5173
```

**Pronto!** Abra http://localhost:5173 no navegador.

---

## 📁 Estrutura do Projeto

```
grua-5g-mvp/
│
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI + WebSocket
│   │   ├── api/
│   │   │   ├── routes.py           # Endpoints REST
│   │   │   └── websocket.py        # Conexão em tempo real
│   │   ├── services/
│   │   │   ├── simulator.py        # Gerador de dados simulados
│   │   │   ├── collision.py        # Detecção de colisão
│   │   │   └── analytics.py        # Análise IA
│   │   ├── models/
│   │   │   └── schemas.py          # Pydantic models
│   │   ├── database/
│   │   │   └── db.py               # SQLite setup
│   │   └── requirements.txt        # Dependências
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx       # Layout principal
│   │   │   ├── Header.tsx          # Barra superior
│   │   │   ├── StatusCard.tsx      # Status da grua
│   │   │   ├── Controls.tsx        # Joystick virtual
│   │   │   ├── DigitalTwin.tsx     # Gêmeo digital 3D
│   │   │   ├── SensorMonitor.tsx   # Gráficos em tempo real
│   │   │   ├── Network5G.tsx       # Status 5G
│   │   │   ├── SecurityPanel.tsx   # Alertas de segurança
│   │   │   ├── HistoryLog.tsx      # Histórico de ops
│   │   │   ├── KPIs.tsx            # Indicadores
│   │   │   ├── ROICalculator.tsx   # Retorno financeiro
│   │   │   └── AIAnalytics.tsx     # Análise inteligente
│   │   ├── hooks/
│   │   │   ├── useWebSocket.ts     # Conexão tempo real
│   │   │   ├── useSimulator.ts     # Controle simulador
│   │   │   └── useControls.ts      # Lógica de controles
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript types
│   │   ├── services/
│   │   │   └── api.ts              # Cliente HTTP/WebSocket
│   │   ├── App.tsx                 # Raiz
│   │   └── main.tsx                # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── docker-compose.yml              # (Opcional) Deploy
└── README.md                        # Este arquivo
```

---

## 🛠️ Tecnologias

| Layer | Tecnologia | Versão |
|-------|-----------|--------|
| **Frontend** | React | 18.x |
| | Vite | 4.x |
| | TypeScript | 5.x |
| | Tailwind CSS | 3.x |
| | Recharts | 2.x |
| | React Three Fiber | 8.x |
| **Backend** | Python | 3.10+ |
| | FastAPI | 0.100+ |
| | WebSocket | Nativo |
| | SQLite | 3.x |
| **Integração** | REST API | - |
| | WebSocket | Real-time |

---

## 🎮 Funcionalidades Principais

### 1. **Dashboard Central**
- Status do sistema 5G
- Cards informativos em tempo real
- Barra superior com KPIs
- Layout responsivo (desktop > notebook > tablet)

### 2. **Simulador de Sensores**
- Peso da carga: 600–1000 kg
- Temperatura: 25–50°C
- Altura: 0–10 m
- Balanço: 0–15°
- Vibração: 0–1 G
- Latência 5G: 5–15 ms

### 3. **Teleoperação**
- Joystick virtual com 8 direções + cima/baixo
- Botão STOP EMERGÊNCIA
- Sincronização com gêmeo digital
- Registro de comandos

### 4. **Gêmeo Digital 3D**
- Renderização com Three.js / React Three Fiber
- Grua, braço, cabo e carga interativos
- Área de risco destacada
- HUD sobreposto com dados

### 5. **Monitoramento 5G Privado**
- Status: Conectado
- Latência: 8 ms (simulada)
- Jitter, perda de pacotes, throughput
- Priorização de tráfego: Telecomando > Vídeo > Sensores

### 6. **Sistema de Segurança**
- Alertas em tempo real
- Detecção de colisão
- Zona de exclusão
- Balanço excessivo
- Temperatura crítica
- Sobrecarga

### 7. **KPIs e Análise**
- Produtividade: ciclos/hora, tempo médio
- Segurança: exposição ao risco, incidentes
- Rede: latência média, disponibilidade
- Eficiência: redução operacional

### 8. **Calculadora de ROI**
- Investimento inicial: R$ 1.500.000 (editável)
- Economia mensal simulada
- Payback automático
- ROI anual

### 9. **Modo Demonstração**
- Scenario automático de 10 etapas
- Teleoperação completa simulada
- Resultados finais com métricas

---

## 📊 Fluxo de Dados

```
┌─────────────────────────────────┐
│     Frontend (React + Vite)     │
│  Dashboard | Controles | 3D     │
└────────────────┬────────────────┘
                 │
            WebSocket
             (porta 8000)
                 │
┌────────────────▼────────────────┐
│    Backend (FastAPI Python)     │
│  API REST | WebSocket | Sim.    │
├─────────────────────────────────┤
│  Serviços:                      │
│  • Simulator (dados)            │
│  • Collision (detecção)         │
│  • Analytics (IA)               │
│  • Database (histórico)         │
└────────────────┬────────────────┘
                 │
            SQLite
         (grua-5g.db)
```

---

## 🔐 Segurança e Limitações

⚠️ **MVP DEMONSTRATIVO — NÃO DESTINADO AO CONTROLE DE EQUIPAMENTOS REAIS**

- Nenhum comando afeta hardware físico
- Todos os dados são simulados
- Sistema educacional/comercial apenas
- Implementação real requer SIL (Safety Integrity Level)
- Análise de risco formal obrigatória
- Certificação independente necessária

---

## 📈 Desenvolvimento em Fases

### ✅ Fase 1: Dashboard Base
- [ ] Setup Vite + React + Tailwind
- [ ] Layout principal
- [ ] Cards básicos

### ✅ Fase 2: Backend + Simulador
- [ ] FastAPI + SQLite
- [ ] WebSocket para dados tempo real
- [ ] Simulador de sensores

### ⏳ Fase 3: Teleoperação
- [ ] Joystick virtual
- [ ] Sincronização de movimento

### ⏳ Fase 4: Gêmeo Digital
- [ ] Three.js / React Three Fiber
- [ ] Visualização 3D

### ⏳ Fase 5: Segurança
- [ ] Alertas
- [ ] Detecção de colisão

### ⏳ Fase 6: KPIs + ROI
- [ ] Indicadores operacionais
- [ ] Calculadora financeira

### ⏳ Fase 7: Demonstração
- [ ] Modo automático
- [ ] Refinamento visual

---

## 💡 Visão Técnica

**Por que 5G?**

| Requisito | Rede Convencional | 5G Privado |
|-----------|------------------|-----------|
| Latência | Alta/variável | **Baixa (<20ms)** |
| QoS | Limitado | **Determinístico** |
| Vídeo HD | Restrito | **Suportado** |
| Mobilidade | Média | **Alta** |
| Segurança | Básica | **Aprimorada** |
| Priorização | Limitada | **Network Slicing** |

---

## 📞 Documentação

- **API REST**: http://localhost:8000/docs (Swagger)
- **WebSocket**: ws://localhost:8000/ws/control
- **Gráficos**: Recharts (tempo real)
- **3D**: React Three Fiber + Drei

---

## 🎨 Design

- **Tema**: Industrial Dark Mode
- **Paleta**: Azul tecnológico, ciano, verde (OK), amarelo (atenção), vermelho (erro)
- **Efeitos**: Glassmorphism discreto, animações suaves
- **Tipografia**: Inter, JetBrains Mono
- **Responsividade**: Desktop first → Tablet

---

## ⚙️ Configuração do Banco de Dados

O SQLite cria automaticamente na primeira execução:

```bash
backend/grua-5g.db
```

Tabelas:
- `operations` — Histórico de operações
- `sensors` — Dados de sensores (time-series)
- `alerts` — Alertas de segurança
- `kpis` — Indicadores operacionais

---

## 🐛 Troubleshooting

**"Connection refused on port 8000"**
```bash
# Certifique-se que o backend está rodando
cd backend && python app/main.py
```

**"Module not found"**
```bash
# Reinstale dependências
pip install --upgrade -r requirements.txt
npm install
```

**"WebSocket connection failed"**
```bash
# Verifique firewall, a porta 8000 deve estar acessível
netstat -an | grep 8000
```

---

## 📝 Exemplo de Uso

1. Abra http://localhost:5173
2. Clique em **"▶ INICIAR DEMONSTRAÇÃO"**
3. Observe o cenário automático de 10 etapas
4. Interaja com joystick (opcional)
5. Veja gêmeo digital, alertas, histórico e KPIs

---

## 📜 Licença

Projeto acadêmico — Residência em IA Aplicada

---

## 👥 Créditos

- **Iniciado por**: Roberto Silva Netto + Equipe Resid. IA
- **Conceito**: 5G Privado + Teleoperação + Gêmeo Digital
- **MVP**: Foco — Full-stack IA + Development

---

## 🚀 Próximos Passos

1. ✅ Preparar estrutura base
2. ✅ Backend com simulador
3. ⏳ Dashboard completo
4. ⏳ Gêmeo Digital 3D
5. ⏳ Refinamento visual
6. ⏳ Modo demonstração
7. ⏳ Deploy em container (opcional)

---

**Última atualização**: Agosto 2026  
**Status**: MVP em desenvolvimento  
**Objetivo**: Demonstração em ~5 minutos
