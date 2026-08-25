#!/bin/bash

# Grua Inteligente 5G - Script de Instalacao Automatica (macOS/Linux)
# =====================================================================

echo ""
echo "========================================"
echo "Grua Inteligente 5G - MVP"
echo "Instalacao Automatica (macOS/Linux)"
echo "========================================"
echo ""

# Verificar Python
echo "[1/4] Verificando Python..."
if ! command -v python3 &> /dev/null; then
    echo "ERRO: Python 3 nao encontrado!"
    echo "Instale com: brew install python3 (macOS) ou apt-get install python3 (Linux)"
    exit 1
fi
PYTHON_VERSION=$(python3 --version 2>&1)
echo "OK: $PYTHON_VERSION encontrado"

# Verificar Node.js
echo "[2/4] Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERRO: Node.js nao encontrado!"
    echo "Instale em: https://nodejs.org/"
    exit 1
fi
NODE_VERSION=$(node --version)
echo "OK: Node.js $NODE_VERSION encontrado"

# Instalar Backend
echo ""
echo "[3/4] Instalando Backend..."
cd backend

if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo "Ambiente virtual criado"
fi

source venv/bin/activate
echo "Instalando dependencias Python..."
pip install --quiet -r requirements.txt

if [ $? -ne 0 ]; then
    echo "ERRO: Falha ao instalar dependencias Python"
    exit 1
fi

echo "OK: Backend instalado"
deactivate
cd ..

# Instalar Frontend
echo ""
echo "[4/4] Instalando Frontend..."
cd frontend

if [ -d "node_modules" ]; then
    echo "Limpando node_modules anterior..."
    rm -rf node_modules
fi

echo "Instalando dependencias Node.js..."
npm install --quiet

if [ $? -ne 0 ]; then
    echo "ERRO: Falha ao instalar dependencias Node.js"
    echo "Tentando novamente com --legacy-peer-deps..."
    npm install --legacy-peer-deps
fi

echo "OK: Frontend instalado"
cd ..

echo ""
echo "========================================"
echo "INSTALACAO CONCLUIDA!"
echo "========================================"
echo ""
echo "PROXIMOS PASSOS:"
echo ""
echo "1. Abra 2 terminais"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python app/main.py"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "3. Abra o navegador:"
echo "  http://localhost:5173"
echo ""
