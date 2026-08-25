@echo off
REM Grua Inteligente 5G - Script de Instalacao Automatica (Windows)
REM ============================================================

echo.
echo ========================================
echo Grua Inteligente 5G - MVP
echo Instalacao Automatica (Windows)
echo ========================================
echo.

REM Verificar Python
echo [1/4] Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Python nao encontrado!
    echo Baixe em: https://www.python.org/downloads/
    pause
    exit /b 1
)
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo OK: Python %PYTHON_VERSION% encontrado

REM Verificar Node.js
echo [2/4] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Baixe em: https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo OK: Node.js %NODE_VERSION% encontrado

REM Instalar Backend
echo.
echo [3/4] Instalando Backend...
cd backend
if not exist venv (
    python -m venv venv
    echo Ambiente virtual criado
)
call venv\Scripts\activate.bat
echo Instalando dependencias Python...
pip install --quiet -r requirements.txt
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias Python
    pause
    exit /b 1
)
echo OK: Backend instalado
cd ..

REM Instalar Frontend
echo.
echo [4/4] Instalando Frontend...
cd frontend
if exist node_modules (
    echo Limpando node_modules anterior...
    rmdir /s /q node_modules >nul 2>&1
)
echo Instalando dependencias Node.js...
call npm install --quiet
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependencias Node.js
    echo Tentando instalar novamente...
    call npm install --legacy-peer-deps
)
echo OK: Frontend instalado
cd ..

echo.
echo ========================================
echo INSTALACAO CONCLUIDA!
echo ========================================
echo.
echo PROXIMOS PASSOS:
echo.
echo 1. Abra 2 terminais (Command Prompt ou PowerShell)
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   venv\Scripts\activate
echo   python app/main.py
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo 3. Abra o navegador:
echo   http://localhost:5173
echo.
pause
