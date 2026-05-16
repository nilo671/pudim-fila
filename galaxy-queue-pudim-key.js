// Solwce Services - Pudim Queue Clicker + Key System
(function() {
    if (window.queueClickerActive) {
        console.log('Auto-clicker already running!');
        return;
    }
    window.queueClickerActive = true;

    // =============================================
    //   ADICIONE SUAS KEYS VÁLIDAS AQUI
    const VALID_KEYS = [
        "PUDIM-XXXX-YYYY-ZZZZ",
        "SOLWCE-ABCD-1234-EFGH",
        "SOLWCE-9999-FREE-2025"
    ];
    // =============================================

    let intervalId = null;
    let clickCount = 0;
    let unlocked = false;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100%); }
            to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pudimGlow {
            0% { box-shadow: 0 0 20px #c8860a; }
            50% { box-shadow: 0 0 45px #f5c842; }
            100% { box-shadow: 0 0 20px #c8860a; }
        }
        @keyframes shootingStar {
            0% { transform: translateX(-200px) translateY(-100px); opacity: 0; }
            20% { opacity: 1; }
            100% { transform: translateX(600px) translateY(300px); opacity: 0; }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }
        body::after {
            content: "";
            position: fixed;
            top: -200px;
            left: -200px;
            width: 4px;
            height: 4px;
            background: #f5c842;
            box-shadow: 200px 100px #f5c842, 400px 300px #f5c842,
                        600px 200px #f5c842, 800px 500px #f5c842;
            animation: shootingStar 6s linear infinite;
            pointer-events: none;
            z-index: 9999998;
        }
        .qc-container {
            position: fixed;
            top: 80px;
            right: 30px;
            width: 320px;
            background: radial-gradient(circle at top, #3b1f00, #1a0d00);
            border-radius: 18px;
            border: 2px solid #c8860a;
            box-shadow: 0 0 30px rgba(200, 134, 10, 0.6);
            z-index: 9999999;
            font-family: 'Segoe UI', sans-serif;
            overflow: hidden;
            animation: slideInRight 0.4s ease, pudimGlow 4s infinite;
        }
        .qc-header {
            padding: 18px;
            text-align: center;
            background: linear-gradient(135deg, #c8860a, #6b3a00);
            color: #fff8e1;
            position: relative;
        }
        .qc-logo { font-size: 34px; }
        .qc-header h2 { margin: 6px 0 0; font-size: 18px; color: #fff8e1; }
        .qc-header p { font-size: 11px; opacity: 0.85; color: #ffe699; margin: 2px 0 0; }
        .qc-body {
            padding: 18px;
            background: linear-gradient(180deg, #1a0d00, #2b1500);
            color: #fff3cc;
        }
        .qc-input {
            width: 100%;
            padding: 10px;
            border-radius: 10px;
            border: 1px solid #c8860a;
            margin-top: 8px;
            background: #3b1f00;
            color: #fff3cc;
            box-sizing: border-box;
            font-size: 13px;
            letter-spacing: 1px;
        }
        .qc-input::placeholder { color: #a07030; letter-spacing: 0; }
        .qc-button {
            width: 100%;
            padding: 10px;
            border-radius: 10px;
            border: none;
            margin-top: 8px;
            background: linear-gradient(135deg, #c8860a, #f5c842);
            color: #3b1f00;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
            font-size: 14px;
        }
        .qc-button:hover { transform: scale(1.04); }
        .qc-button:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .qc-button-danger {
            background: linear-gradient(135deg, #ff4d6d, #c9184a);
            color: white;
        }
        .qc-button-key {
            background: linear-gradient(135deg, #f5c842, #c8860a);
            color: #1a0d00;
        }
        .qc-footer {
            text-align: center;
            font-size: 10px;
            padding: 10px;
            color: #f5c842;
            border-top: 1px solid #c8860a;
        }
        .qc-status-running { color: #f5c842; }
        .qc-status-stopped { color: #ff6b6b; }
        .qc-close-btn {
            position: absolute;
            top: 8px;
            right: 10px;
            background: transparent;
            border: none;
            color: #fff8e1;
            font-size: 20px;
            cursor: pointer;
        }
        .qc-key-screen { animation: fadeIn 0.3s ease; }
        .qc-main-screen { animation: fadeIn 0.3s ease; }
        .qc-error {
            color: #ff6b6b;
            font-size: 12px;
            margin-top: 6px;
            text-align: center;
            min-height: 16px;
        }
        .qc-badge {
            display: inline-block;
            background: #c8860a;
            color: #fff8e1;
            font-size: 9px;
            padding: 2px 7px;
            border-radius: 20px;
            margin-left: 6px;
            vertical-align: middle;
            letter-spacing: 1px;
        }
        .qc-key-display {
            background: #3b1f00;
            border: 1px dashed #c8860a;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 11px;
            color: #f5c842;
            letter-spacing: 1px;
            margin-top: 8px;
            text-align: center;
            word-break: break-all;
        }
        .qc-divider {
            border: none;
            border-top: 1px solid #5a3200;
            margin: 14px 0;
        }
        .qc-shake { animation: shake 0.4s ease; }
    `;
    document.head.appendChild(style);

    const container = document.createElement('div');
    container.className = 'qc-container';
    container.innerHTML = `
        <div class="qc-header">
            <button class="qc-close-btn" id="qc-close-main">✕</button>
            <div class="qc-logo">🍮</div>
            <h2>Solwce Services</h2>
            <p>Pudim Queue Controller</p>
        </div>

        <!-- TELA DE KEY -->
        <div class="qc-body qc-key-screen" id="qc-key-screen">
            <div style="text-align:center; margin-bottom:10px;">
                <span style="font-size:13px; color:#ffe699;">🔑 Insira sua key de acesso</span>
            </div>
            <input class="qc-input" id="qc-key-input" type="text" placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="24">
            <div class="qc-error" id="qc-key-error"></div>
            <button class="qc-button qc-button-key" id="qc-key-submit">🔓 Ativar</button>
            <hr class="qc-divider">
            <div style="font-size:10px; color:#a07030; text-align:center;">
                Entre no servidor Discord para obter sua key
            </div>
        </div>

        <!-- TELA PRINCIPAL (oculta até ativar key) -->
        <div class="qc-body qc-main-screen" id="qc-main-screen" style="display:none;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <strong>Status:</strong>
                    <span id="qc-status" class="qc-status-stopped">Stopped</span>
                </div>
                <span class="qc-badge">✓ ATIVADO</span>
            </div>

            <div style="margin-top:10px;">
                <strong>Total Clicks:</strong>
                <span id="qc-clicks">0</span>
            </div>

            <div style="margin-top:8px; font-size:11px; color:#a07030;">
                Key: <span id="qc-active-key" class="qc-key-display"></span>
            </div>

            <hr class="qc-divider">

            <label style="display:block; font-size:13px;">Interval (ms)</label>
            <input class="qc-input" id="qc-interval" type="number" value="1">

            <button class="qc-button" id="qc-start">▶ Start</button>
            <button class="qc-button qc-button-danger" id="qc-stop" disabled>⏹ Stop</button>
        </div>

        <div class="qc-footer">SOLWCE SERVICES • PUDIM EDITION</div>
    `;
    document.body.appendChild(container);

    // ELEMENTOS
    const keyScreen   = document.getElementById('qc-key-screen');
    const mainScreen  = document.getElementById('qc-main-screen');
    const keyInput    = document.getElementById('qc-key-input');
    const keyError    = document.getElementById('qc-key-error');
    const keySubmit   = document.getElementById('qc-key-submit');
    const activeKeyEl = document.getElementById('qc-active-key');
    const startBtn    = document.getElementById('qc-start');
    const stopBtn     = document.getElementById('qc-stop');
    const closeBtn    = document.getElementById('qc-close-main');
    const status      = document.getElementById('qc-status');
    const clicks      = document.getElementById('qc-clicks');
    const intervalInp = document.getElementById('qc-interval');

    // VALIDAÇÃO DE KEY
    keySubmit.onclick = () => {
        const entered = keyInput.value.trim().toUpperCase();
        if (VALID_KEYS.includes(entered)) {
            keyScreen.style.display = 'none';
            mainScreen.style.display = 'block';
            activeKeyEl.textContent = entered;
            unlocked = true;
        } else {
            keyError.textContent = '❌ Key inválida ou expirada.';
            keyInput.classList.add('qc-shake');
            setTimeout(() => keyInput.classList.remove('qc-shake'), 400);
        }
    };

    keyInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') keySubmit.click();
    });

    // CLICKER
    function clickButton() {
        const btn = [...document.querySelectorAll("button")]
            .find(b => b.textContent === "Join Queue");
        if (btn) {
            btn.click();
            clicks.textContent = ++clickCount;
        }
    }

    startBtn.onclick = () => {
        intervalId = setInterval(clickButton, parseInt(intervalInp.value) || 1);
        status.textContent = "Running";
        status.className = "qc-status-running";
        startBtn.disabled = true;
        stopBtn.disabled = false;
    };

    stopBtn.onclick = () => {
        clearInterval(intervalId);
        status.textContent = "Stopped";
        status.className = "qc-status-stopped";
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };

    closeBtn.onclick = () => {
        if (intervalId) clearInterval(intervalId);
        container.remove();
        window.queueClickerActive = false;
    };

    console.log("🍮 Solwce Services Pudim Queue Loaded");
})();
