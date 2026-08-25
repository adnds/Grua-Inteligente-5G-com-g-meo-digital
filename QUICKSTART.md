# 🚀 Grua Inteligente 5G — Quick Start

Guia passo a passo para executar o MVP localmente em menos de 5 minutos.

---

## ⚡ Opção 1: Execução Local (Recomendado para Desenvolvimento)

### Pré-requisitos
- **Python 3.10+** → [Download](https://www.python.org/downloads/)
- **Node.js 18+** → [Download](https://nodejs.org/)
- **Git** (opcional)

### Passo 1: Preparar o Ambiente

```bash
# Clone ou extraia o projeto
cd grua-5g-mvp

# Copie o arquivo de configuração
cp .env.example .env
```

### Passo 2: Iniciar o Backend (Terminal 1)

```bash
# Entre na pasta backend
cd backend

# Crie um ambiente virtual (opcional, mas recomendado)
python -m venv venv

# Ative o ambiente virtual
# No Windows:
venv\Scripts\activate
# No macOS/Linux:
source venv/bin/activate

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor
python app/main.py
```

**Saída esperada:**
```
🚀 Iniciando Grua Inteligente 5G Backend...
✅ Banco de dados inicializado
✅ Simulador de sensores inicializado
✅ Detector de colisão inicializado
✅ AI Analytics inicializado
✅ Loop de simulação iniciado
🎯 Sistema OPERACIONAL | Aguardando conexões...
```

### Passo 3: Iniciar o Frontend (Terminal 2)

```bash
# Volte à pasta do projeto
cd ..
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

**Saída esperada:**
```
VITE running on http://localhost:5173/
Press q to quit, r to reload
```

### Passo 4: Acessar a Aplicação

**Abra o navegador:** http://localhost:5173

Você deverá ver o dashboard com:
- ✅ Barra superior com status 5G
- ✅ Cards de status dos sensores
- ✅ Abas de navegação (Dashboard, Teleoperação, Sensores, etc)

---

## 🐳 Opção 2: Docker Compose (Um Comando)

Se você tem Docker instalado, é muito mais simples:

```bash
# Na pasta raiz do projeto
docker-compose up

# Aguarde até ver:
# ✅ Backend rodando em localhost:8000
# ✅ Frontend rodando em localhost:5173
```

**Acesse:** http://localhost:5173

Para parar:
```bash
docker-compose down
```

---

## 🧪 Primeiros Passos

### 1. Verificar Conexão Backend ✅

Abra http://localhost:8000/docs no navegador.

Você verá a documentação Swagger interativa com todos os endpoints.

### 2. Iniciar Demonstração

No dashboard, clique em **"▶ INICIAR DEMONSTRAÇÃO"**

Você verá um cenário automático de teleoperação completo com 10 etapas:
1. Inicialização
2. Elevação da carga
3. Movimento horizontal
4. Balanço detectado
5. Correção automática
6. Continuação do movimento
7. Aproximação do destino
8. Descida controlada
9. Posicionamento final
10. Operação concluída

### 3. Testar Controles Manuais

- Clique em "Teleoperação" na navegação
- Use os botões de joystick para mover a grua
- Observe os gráficos em tempo real

### 4. Explorar Funcionalidades

- **Dashboard**: Visão geral do status
- **Teleoperação**: Controles de movimento
- **Sensores**: Gráficos em tempo real (30 últimas leituras)
- **Segurança**: Detecção de colisão e alertas
- **Analytics**: Recomendações de IA
- **KPIs**: Indicadores operacionais
- **ROI**: Calculadora de retorno financeiro
- **Histórico**: Log de todas as operações

---

## 🔧 Troubleshooting

### "Connection refused on port 8000"

O backend não está rodando. Execute:
```bash
cd backend
python app/main.py
```

### "Cannot find module 'xxx'"

Reinstale as dependências:
```bash
# Backend
cd backend
pip install --upgrade -r requirements.txt

# Frontend
cd frontend
npm install
```

### WebSocket connection failed

Verifique se:
1. Backend está rodando em `http://localhost:8000`
2. Firewall permite conexões na porta 8000
3. Browser não tem bloqueio de WebSocket

### Banco de dados não encontrado

O SQLite cria automaticamente na primeira execução.
Se houver problema, delete `grua-5g.db` e reinicie.

### Port 5173 já em uso

```bash
# Mude a porta no vite.config.ts
# Ou finalize o processo usando a porta:
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5173
kill -9 <PID>
```

---

## 📊 Arquitetura

```
┌─────────────────────────────────┐
│     Browser (React + Vite)      │
│  Dashboard | Gráficos | 3D      │
└────────────────┬────────────────┘
                 │
            WebSocket (porta 8000)
                 │
┌────────────────▼────────────────┐
│   FastAPI Backend (Python)      │
│ API REST | WS | Simulador       │
│ ├── Simulator (sensores)        │
│ ├── Collision (detecção)        │
│ ├── Analytics (IA)              │
│ └── Database (SQLite)           │
└─────────────────────────────────┘
```

---

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` na raiz:

```
# Backend
PORT=8000
DEBUG=False
DATABASE_URL=sqlite:///grua-5g.db

# Frontend
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws/control

# Geral
ENVIRONMENT=development
LOG_LEVEL=info
```

---

## 🎨 Personalizando o MVP

### Alterar Valores Iniciais de Sensores

Edite `backend/app/services/simulator.py`:
```python
self._weight = 850.0  # kg
self._height = 0.5    # m
self._temperature = 28.0  # °C
```

### Modificar Parâmetros de Colisão

Edite `backend/app/services/collision.py`:
```python
REACTOR_POSITION = {"x": 75, "y": 50, "radius": 8}
```

### Ajustar Tema de Cores

Edite `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: { /* azul tecnológico */ }
  status: { /* cores de status */ }
}
```

---

## 🚀 Deployment (Opcional)

### Heroku

```bash
# Instale Heroku CLI
# Crie um app
heroku create grua-5g-demo

# Deploy
git push heroku main
```

### AWS EC2

```bash
# Instale Docker na EC2
sudo apt update
sudo apt install docker.io docker-compose

# Clone e execute
git clone <seu-repo>
cd grua-5g-mvp
docker-compose up -d
```

### Google Cloud Run

```bash
gcloud run deploy grua-5g-backend \
  --source ./backend \
  --platform managed \
  --region us-central1
```

---

## 📚 Documentação Adicional

- **API REST**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI**: http://localhost:8000/openapi.json

---

## ✅ Checklist de Implementação

- [x] Backend FastAPI com WebSocket
- [x] Simulador de sensores
- [x] Detector de colisão
- [x] Analytics com regras
- [x] Frontend React com Tailwind
- [x] Dashboard principal
- [x] Gráficos em tempo real
- [x] Controles de teleoperação
- [ ] Gêmeo Digital 3D (next phase)
- [ ] API de predição IA (next phase)
- [ ] Integração com infraestrutura real (next phase)

---

## 💬 Suporte

Para dúvidas ou problemas, consulte:

1. **Issues do Projeto**: Procure por problemas similares
2. **Documentação**: Leia o README.md
3. **Logs**: Verifique os logs do backend e frontend
4. **Terminal**: Procure por mensagens de erro

---

**Última atualização**: Agosto 2026  
**Versão**: 1.0.0-alpha  
**Status**: MVP em Desenvolvimento
