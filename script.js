document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttonsContainer = document.querySelector('.buttons');
    const historyLog = document.getElementById('history-log');
    const themeSelector = document.querySelector('.theme-selector');
    const themeList = document.getElementById('theme-list');
    const themesModalBtn = document.getElementById('themes-modal-btn');
    const closeThemesBtn = document.getElementById('close-themes-btn');
    const themeModalOverlay = document.getElementById('theme-modal-overlay');
    const optionsModal = document.getElementById('options-modal');
    const optionsModalOverlay = document.getElementById('options-modal-overlay');
    const optionsModalBtn = document.getElementById('options-modal-btn');
    const closeOptionsBtn = document.getElementById('close-options-btn');
    const muteBtn = document.getElementById('mute-btn');
    const copyBtn = document.getElementById('copy-btn');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    const themes = [
        { id: 'default', name: 'Default' }, { id: 'dark', name: 'Dark' }, { id: 'blue', name: 'Blue' },
        { id: 'vaporwave', name: 'Vaporwave' }, { id: 'terminal', name: 'Terminal' }, { id: 'mint', name: 'Mint' },
        { id: 'coffee', name: 'Coffee' }, { id: 'sakura', name: 'Sakura' }, { id: 'ocean', name: 'Ocean' },
        { id: 'sunset', name: 'Sunset' }, { id: 'forest', name: 'Forest' }, { id: 'matrix', name: 'Matrix' },
        { id: '8-bit', name: '8-bit' }, { id: 'pastel', name: 'Pastel' }, { id: 'solarized', name: 'Solarized' },
        { id: 'dracula', name: 'Dracula' }, { id: 'cyberpunk', name: 'Cyberpunk' }, { id: 'arctic', name: 'Arctic' },
        { id: 'jungle', name: 'Jungle' }, { id: 'desert', name: 'Desert' }, { id: 'monokai', name: 'Monokai' },
        { id: 'lavender', name: 'Lavender' }, { id: 'fire', name: 'Fire' }, { id: 'space', name: 'Space' },
        { id: 'retro-tv', name: 'Retro TV' }, { id: 'gamer', name: 'Gamer' }, { id: 'gruvbox', name: 'Gruvbox' },
        { id: 'nord', name: 'Nord' }, { id: 'strawberry', name: 'Strawberry' }, { id: 'blueberry', name: 'Blueberry' },
        { id: 'lemonade', name: 'Lemonade' }, { id: 'watermelon', name: 'Watermelon' }, { id: 'chocolate', name: 'Chocolate' },
        { id: 'gold', name: 'Gold' }, { id: 'blueprint', name: 'Blueprint' }, { id: 'comic-book', name: 'Comic Book' },
        { id: 'noir', name: 'Noir' }, { id: 'synthwave', name: 'Synthwave' }, { id: 'cotton-candy', name: 'Cotton Candy' },
        { id: 'emerald', name: 'Emerald' }, { id: 'ruby', name: 'Ruby' }, { id: 'sapphire', name: 'Sapphire' },
        { id: 'amethyst', name: 'Amethyst' }, { id: 'paper', name: 'Paper' }, { id: 'silver', name: 'Silver' },
        { id: 'bronze', name: 'Bronze' }, { id: 'gothic', name: 'Gothic' }, { id: 'autumn', name: 'Autumn' },
        { id: 'spring', name: 'Spring' }, { id: 'winter', name: 'Winter' }, { id: 'candy', name: 'Candy' },
        { id: 'steampunk', name: 'Steampunk' }, { id: 'ocean-deep', name: 'Ocean Deep' }, { id: 'volcano', name: 'Volcano' },
        { id: 'sky', name: 'Sky' }, { id: 'royal', name: 'Royal' }, { id: 'slate', name: 'Slate' },
        { id: 'jade', name: 'Jade' }, { id: 'coral', name: 'Coral' }, { id: 'obsidian', name: 'Obsidian' },
        { id: 'galaxy', name: 'Galaxy' }, { id: 'meadow', name: 'Meadow' }, { id: 'ice-cream', name: 'Ice Cream' },
        { id: 'neon-noir', name: 'Neon Noir' }, { id: 'vintage', name: 'Vintage' }, { id: 'hacker', name: 'Hacker' },
        { id: 'bamboo', name: 'Bamboo' }, { id: 'sandstone', name: 'Sandstone' }, { id: 'rose-gold', name: 'Rose Gold' },
        { id: 'peacock', name: 'Peacock' }, { id: 'aurora', name: 'Aurora' }, { id: 'industrial', name: 'Industrial' },
        { id: 'nautical', name: 'Nautical' }, { id: 'tropical', name: 'Tropical' }, { id: 'blossom', name: 'Blossom' },
        { id: 'honey', name: 'Honey' }, { id: 'moss', name: 'Moss' }, { id: 'granite', name: 'Granite' },
        { id: 'clay', name: 'Clay' }, { id: 'midnight', name: 'Midnight' },
    ];

    let currentInput = '';
    let shouldResetDisplay = false;
    let history = [];
    let isMuted = false;

    // --- Lógica de Sonido ---
    // (Asegúrate de tener los archivos en una carpeta 'sounds')
    const clickSound = new Audio('sounds/click_001.ogg');
    const operatorSound = new Audio('sounds/operator_001.ogg');
    const errorSound = new Audio('sounds/error_001.ogg');
    const copySound = new Audio('sounds/confirmation_001.ogg'); // Asume que este archivo existe
    const clearSound = new Audio('sounds/trash_001.ogg'); // Asume que este archivo existe

    // --- Lógica del Modal de Temas ---
    const openThemesModal = () => {
        themeSelector.classList.add('is-open');
        themeModalOverlay.style.display = 'block';
    };

    const closeThemesModal = () => {
        themeSelector.classList.remove('is-open');
        themeModalOverlay.style.display = 'none';
    };

    themesModalBtn.addEventListener('click', openThemesModal);
    if (closeThemesBtn) {
        closeThemesBtn.addEventListener('click', closeThemesModal);
    }
    if (themeModalOverlay) {
        themeModalOverlay.addEventListener('click', closeThemesModal);
    }

    // --- Lógica del Modal de Opciones ---
    const openOptionsModal = () => {
        optionsModal.classList.add('is-open');
        optionsModalOverlay.style.display = 'block';
    };

    const closeOptionsModal = () => {
        optionsModal.classList.remove('is-open');
        optionsModalOverlay.style.display = 'none';
    };

    optionsModalBtn.addEventListener('click', openOptionsModal);
    closeOptionsBtn.addEventListener('click', closeOptionsModal);
    optionsModalOverlay.addEventListener('click', closeOptionsModal);

    // --- Funciones ---
    const updateHistory = () => {
        historyLog.innerHTML = '';
        history.forEach(item => {
            const li = document.createElement('li');
            li.className = 'history-item';
            li.textContent = item;
            li.title = 'Pulsar para reutilizar';
            li.dataset.operation = item.split(' = ')[0]; // Guardar solo la operación
            historyLog.prepend(li); // Añade el más reciente al principio

        });
    };
    
    // --- Motor de Cálculo Seguro (PEMDAS/BODMAS) ---
    const calculateSecure = (expression) => {
        // 1. Tokenización: Convertir la expresión en un array de números y operadores.
        // Maneja números negativos al inicio o después de un operador.
        const tokens = expression.match(/(\d+\.?\d*)|([+\-*/])|(-?\d+\.?\d*)/g);
        if (!tokens) throw new Error('Invalid expression');

        const operators = {
            '+': { precedence: 1, apply: (a, b) => a + b },
            '-': { precedence: 1, apply: (a, b) => a - b },
            '*': { precedence: 2, apply: (a, b) => a * b },
            '/': { precedence: 2, apply: (a, b) => a / b }
        };

        const values = [];
        const ops = [];

        const applyOp = () => {
            const op = ops.pop();
            const b = values.pop();
            const a = values.pop();
            values.push(operators[op].apply(a, b));
        };

        for (const token of tokens) {
            if (!isNaN(parseFloat(token))) {
                values.push(parseFloat(token));
            } else if (operators[token]) {
                while (ops.length > 0 && operators[ops[ops.length - 1]].precedence >= operators[token].precedence) {
                    applyOp();
                }
                ops.push(token);
            }
        }

        while (ops.length > 0) {
            applyOp();
        }

        const result = values[0];
        if (result === Infinity || result === -Infinity || isNaN(result)) {
            throw new Error('Division by zero or invalid operation');
        }
        return result;
    };

    // --- Delegación de eventos para los botones de la calculadora ---
    buttonsContainer.addEventListener('click', (event) => {
        const button = event.target.closest('.btn');
        if (button) {
            // --- Reproducir Sonido ---
            if (!isMuted) {
                try {
                    if (button.classList.contains('operator') || button.classList.contains('equals')) {
                        operatorSound.currentTime = 0; // Permite clics rápidos
                        operatorSound.play();
                    } else {
                        clickSound.currentTime = 0; // Permite clics rápidos
                        clickSound.play();
                    }
                } catch (error) {
                    console.error("Error al reproducir sonido:", error);
                }
            }
            const value = button.dataset.value;
            
            if (value === 'C') {
                // Limpiar la pantalla
                currentInput = '';
                display.value = '';
            } else if (value === 'DEL') {
                // Borrar el último caracter (backspace)
                if (shouldResetDisplay) {
                    shouldResetDisplay = false; // Permite editar el resultado
                }
                currentInput = currentInput.slice(0, -1);
                display.value = currentInput;
            } else if (value === '=') {
                // Calcular el resultado
                if (currentInput) {
                    try {
                        const result = calculateSecure(currentInput);
                        
                        // --- Lógica del Historial ---
                        const operation = `${currentInput} = ${result}`;
                        history.push(operation);
                        if (history.length > 10) { // Limitar historial a 10 entradas
                            history.shift();

                        }
                        updateHistory();
                        // --- Fin Lógica del Historial ---

                        display.value = result;
                        currentInput = result.toString();
                        shouldResetDisplay = true;
                    } catch (error) {
                        if (!isMuted) {
                            try {
                                errorSound.currentTime = 0;
                                errorSound.play();
                            } catch (soundError) {
                                console.error("Error al reproducir sonido de error:", soundError);
                            }
                        }
                        display.value = 'Error';
                        currentInput = '';
                        shouldResetDisplay = true;
                    }
                }
            } else {
                // Añadir el valor del botón a la pantalla
                const isOperator = ['/', '*', '-', '+'].includes(value);

                if (shouldResetDisplay && !isOperator) {
                    // Si se empieza un nuevo cálculo con un número (no un operador) después de un '=', se reinicia.
                    currentInput = '';
                    display.value = '';
                }

                // El flag se resetea siempre tras la primera pulsación (sea número u operador)
                if (shouldResetDisplay) {
                    shouldResetDisplay = false;
                }

                // Añadir el nuevo valor solo si no se ha alcanzado el límite de 17 caracteres
                if (currentInput.length < 17) {
                    currentInput += value;
                    display.value = currentInput;
                }
            }
        }
    });

    // --- Soporte para Teclado ---
    document.addEventListener('keydown', (event) => {
        // Si un modal está abierto, la tecla 'Escape' debe cerrarlo primero.
        if (event.key === 'Escape') {
            if (optionsModal.classList.contains('is-open')) {
                closeOptionsModal();
                return; // Evita que también se active el botón 'C' de la calculadora
            }
            if (themeSelector.classList.contains('is-open')) {
                closeThemesModal();
                return; // Evita que también se active el botón 'C' de la calculadora
            }
        }

        const key = event.key;
        let targetButton;

        // Mapeo de teclas especiales a los valores de los botones
        const keyMap = {
            'Enter': '=',
            '=': '=',
            'Backspace': 'DEL',
            'Escape': 'C',
            'c': 'C',
            'C': 'C'
        };

        const value = keyMap[key] || key;
        targetButton = document.querySelector(`.btn[data-value="${value}"]`);

        if (targetButton) {
            event.preventDefault(); // Previene acciones por defecto del navegador (ej: '/' abre la búsqueda)
            targetButton.click(); // Dispara el evento click del botón correspondiente
            
            // --- Reproducir Sonido para Teclado (reutilizamos la lógica del click) ---
            // No es necesario añadir código aquí, ya que targetButton.click()
            // ya dispara el listener del 'buttonsContainer' que contiene la lógica de sonido.

            // Añade feedback visual para la pulsación de tecla
            targetButton.classList.add('keyboard-active');
            setTimeout(() => targetButton.classList.remove('keyboard-active'), 100);
        }
    });

    // --- Delegación de eventos para los botones de tema ---
    themeList.addEventListener('click', (event) => {
        const button = event.target.closest('.theme-btn');
        if (button) {
            const theme = button.dataset.theme;
            const themeName = button.textContent;

            // Quitar clase 'active' de todos los botones
            themeList.querySelector('.active').classList.remove('active');
            // Añadir clase 'active' al botón presionado
            button.classList.add('active');

            // Limpiar clases de tema del body
            document.body.className = '';
            if (theme !== 'default') {
                document.body.classList.add(`theme-${theme}`);
            }

            // --- Guardar tema en localStorage ---
            localStorage.setItem('calculator-theme', theme);

            // Actualiza el texto del botón de temas
            themesModalBtn.innerHTML = `🎨 ${themeName}`;
            // Si estamos en vista móvil, cerrar el modal al seleccionar un tema
            if (themeSelector.classList.contains('is-open')) {
                closeThemesModal();
            }
        }
    });

    // --- Delegación de eventos para el historial ---
    historyLog.addEventListener('click', (event) => {
        const item = event.target.closest('.history-item');
        if (item && item.dataset.operation) {
            currentInput = item.dataset.operation;
            display.value = currentInput;
            shouldResetDisplay = false; // Permitir editar la operación cargada
            closeOptionsModal(); // Cerrar modal si está abierto
        }
    });


    // --- Lógica del botón de Mute ---
    const updateMuteButton = () => {
        muteBtn.classList.toggle('muted', isMuted);
        muteBtn.innerHTML = isMuted ? '🔇 Silenciado' : '🔊 Silenciar';
        muteBtn.title = isMuted ? 'Activar sonidos' : 'Silenciar sonidos';
    };

    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        localStorage.setItem('calculator-muted', isMuted.toString());
        updateMuteButton();
    });

    const loadMuteState = () => {
        isMuted = localStorage.getItem('calculator-muted') === 'true';
        updateMuteButton();
    };

    // --- Lógica de Opciones Adicionales ---
    copyBtn.addEventListener('click', () => {
        const valueToCopy = display.value;
        if (valueToCopy && valueToCopy !== 'Error') {
            navigator.clipboard.writeText(valueToCopy).then(() => {
                // Feedback visual
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '✅ ¡Copiado!';

                // Feedback auditivo
                if (!isMuted) {
                    try {
                        copySound.currentTime = 0;
                        copySound.play();
                    } catch (e) { console.error(e); }
                }

                // Cerrar el modal después de un breve retardo para que el usuario vea el feedback
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    closeOptionsModal();
                }, 1000);

            }).catch(err => {
                console.error('Error al copiar: ', err);
                closeOptionsModal(); // También cerrar en caso de error
            });
        } else {
            // Si no hay nada que copiar o hay un error, simplemente cierra el modal
            closeOptionsModal();
        }
    });

    clearHistoryBtn.addEventListener('click', () => {
        if (history.length > 0) {
            history = [];
            updateHistory();
            if (!isMuted) {
                try {
                    clearSound.currentTime = 0;
                    clearSound.play();
                } catch (e) { console.error(e); }
            }
        }
        // Cierra el modal después de la acción, incluso si el historial ya estaba vacío
        closeOptionsModal();
    });

    // --- Inicialización ---
    const populateThemeList = () => {
        themes.forEach((theme, index) => {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.className = 'theme-btn';
            button.dataset.theme = theme.id;
            button.textContent = theme.name;
            if (index === 0) {
                button.classList.add('active');
            }
            li.appendChild(button);
            themeList.appendChild(li);
        });

        // Establecer el texto inicial del botón de tema
        themesModalBtn.innerHTML = `🎨 ${themes[0].name}`;
    };

    const loadSavedTheme = () => {
        const savedTheme = localStorage.getItem('calculator-theme');
        if (savedTheme) {
            // Buscamos el botón del tema guardado
            const themeButton = themeList.querySelector(`.theme-btn[data-theme="${savedTheme}"]`);
            if (themeButton) {
                // Simulamos un clic para aplicar el tema y actualizar el estado visual
                themeButton.click();
            }
        }
    };

    // --- Ejecución Inicial ---
    populateThemeList();
    loadSavedTheme();
    loadMuteState();

});