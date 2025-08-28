// Estado do jogo
let gameState = {
    currentScreen: 'start',
    currentScenario: null,
    score: 0,
    risksFound: 0,
    totalRisks: 0,
    currentRiskIndex: 0,
    playerName: ''
};

// Dados dos cenários
const scenarios = {
    office: {
        name: 'Escritório',
        image: '../game_assets/office_scene.png',
        risks: [
            {
                x: 25, y: 85, // Cabos no chão (percentual da imagem)
                question: 'Qual é o principal risco dos cabos soltos no chão?',
                options: [
                    'Podem causar quedas e tropeços',
                    'Consomem mais energia elétrica',
                    'Fazem barulho excessivo',
                    'Não apresentam riscos'
                ],
                correct: 0,
                explanation: 'Cabos soltos no chão são uma das principais causas de acidentes por quedas no ambiente de trabalho. Sempre organize os cabos adequadamente.'
            },
            {
                x: 50, y: 60, // Cadeira com problema
                question: 'Qual EPI é obrigatório ao trabalhar com computador por longos períodos?',
                options: [
                    'Capacete de segurança',
                    'Óculos de proteção contra radiação',
                    'Luvas de borracha',
                    'Nenhum EPI específico é obrigatório'
                ],
                correct: 3,
                explanation: 'Para trabalho com computador, o mais importante são as práticas ergonômicas adequadas, como postura correta e pausas regulares.'
            },
            {
                x: 85, y: 40, // Caixas empilhadas
                question: 'Como devem ser empilhadas caixas e materiais no escritório?',
                options: [
                    'Da forma mais alta possível para economizar espaço',
                    'De forma estável, respeitando limites de altura e peso',
                    'Apenas encostadas na parede',
                    'Não importa a forma de empilhamento'
                ],
                correct: 1,
                explanation: 'O empilhamento inadequado pode causar quedas de objetos e ferimentos. Sempre respeite os limites de altura e estabilidade.'
            },
            {
                x: 15, y: 30, // Iluminação inadequada
                question: 'Qual problema pode ser causado por iluminação inadequada no trabalho?',
                options: [
                    'Apenas cansaço visual',
                    'Fadiga visual, dores de cabeça e redução da produtividade',
                    'Não causa problemas',
                    'Apenas problemas estéticos'
                ],
                correct: 1,
                explanation: 'A iluminação inadequada pode causar diversos problemas de saúde e reduzir significativamente a produtividade e segurança.'
            },
            {
                x: 70, y: 25, // Saída de emergência
                question: 'As rotas de fuga devem estar sempre:',
                options: [
                    'Bloqueadas com materiais para economizar espaço',
                    'Livres, sinalizadas e bem iluminadas',
                    'Trancadas por segurança',
                    'Disponíveis apenas durante o expediente'
                ],
                correct: 1,
                explanation: 'As rotas de fuga são essenciais para evacuação em emergências e devem estar sempre desobstruídas e sinalizadas.'
            }
        ]
    },
    factory: {
        name: 'Fábrica',
        image: '../game_assets/factory_scene.png',
        risks: [
            {
                x: 30, y: 70, // Piso molhado
                question: 'Qual é a principal medida de segurança para pisos molhados?',
                options: [
                    'Ignorar o problema',
                    'Sinalizar a área e limpar imediatamente',
                    'Apenas avisar verbalmente',
                    'Esperar secar naturalmente'
                ],
                correct: 1,
                explanation: 'Pisos molhados devem ser sinalizados imediatamente e limpos para prevenir quedas e acidentes.'
            },
            {
                x: 20, y: 40, // Máquina sem proteção
                question: 'Máquinas industriais devem ter:',
                options: [
                    'Proteções removíveis para facilitar manutenção',
                    'Proteções fixas e dispositivos de segurança',
                    'Apenas sinalização de perigo',
                    'Proteção apenas quando em uso'
                ],
                correct: 1,
                explanation: 'Todas as máquinas devem ter proteções adequadas e dispositivos de segurança para prevenir acidentes graves.'
            },
            {
                x: 60, y: 30, // Trabalhador sem EPI
                question: 'Quais EPIs são obrigatórios em ambiente industrial?',
                options: [
                    'Apenas capacete',
                    'Capacete, óculos, luvas e calçados de segurança',
                    'Apenas quando há risco aparente',
                    'EPIs são opcionais'
                ],
                correct: 1,
                explanation: 'Em ambientes industriais, múltiplos EPIs são obrigatórios para proteger contra diversos riscos simultâneos.'
            },
            {
                x: 80, y: 50, // Material mal empilhado
                question: 'Como devem ser armazenados materiais pesados?',
                options: [
                    'Em qualquer lugar disponível',
                    'Em locais apropriados, com limites de peso respeitados',
                    'Sempre no chão',
                    'Empilhados até o teto'
                ],
                correct: 1,
                explanation: 'Materiais pesados devem ser armazenados adequadamente para evitar quedas e acidentes com sobrecarga.'
            },
            {
                x: 45, y: 80, // Área sem sinalização
                question: 'A sinalização de segurança serve para:',
                options: [
                    'Apenas decoração',
                    'Alertar sobre riscos e orientar procedimentos seguros',
                    'Identificar equipamentos',
                    'Não tem função específica'
                ],
                correct: 1,
                explanation: 'A sinalização é fundamental para comunicar riscos e orientar comportamentos seguros no ambiente de trabalho.'
            }
        ]
    }
};

// Dicas de segurança para o final do jogo
const safetyTips = [
    'Sempre use os EPIs adequados para sua função, mesmo que pareçam desnecessários.',
    'Mantenha seu local de trabalho organizado e livre de obstáculos.',
    'Reporte imediatamente qualquer situação de risco que identificar.',
    'Participe ativamente dos treinamentos de segurança da empresa.',
    'A prevenção é sempre melhor que o tratamento - seja proativo na segurança.',
    'Conheça as rotas de fuga e procedimentos de emergência do seu local de trabalho.',
    'Faça pausas regulares para evitar fadiga e manter a atenção.',
    'A segurança no trabalho é responsabilidade de todos - colabore sempre!'
];

// Inicialização do jogo
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
});

function initializeGame() {
    // Event listeners para botões do menu
    document.getElementById('start-btn').addEventListener('click', handleStartGame);
    document.getElementById('instructions-btn').addEventListener('click', () => showScreen('instructions'));
    
    // Botões de voltar ao menu
    document.getElementById('back-to-menu-btn').addEventListener('click', () => showScreen('start'));
    document.getElementById('back-to-menu-btn3').addEventListener('click', () => showScreen('start'));
    
    // Botões de cenário
    document.getElementById('office-scenario-btn').addEventListener('click', () => startGame('office'));
    document.getElementById('factory-scenario-btn').addEventListener('click', () => startGame('factory'));
    
    // Botões do jogo
    document.getElementById('hint-btn').addEventListener('click', showHint);
    document.getElementById('quit-game-btn').addEventListener('click', () => showScreen('start'));
    document.getElementById('continue-btn').addEventListener('click', continueGame);
    document.getElementById('play-again-btn').addEventListener('click', () => showScreen('scenario-selection'));
    
    // Event listener para Enter no campo de nome
    document.getElementById('player-name').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleStartGame();
        }
    });
    
    // Inicializar na tela inicial
    showScreen('start');
}

function handleStartGame() {
    const playerNameInput = document.getElementById('player-name');
    const playerName = playerNameInput.value.trim();
    
    if (playerName === '') {
        alert('Por favor, digite seu nome para começar o jogo!');
        playerNameInput.focus();
        return;
    }
    
    gameState.playerName = playerName;
    showScreen('scenario-selection');
}

function showScreen(screenName) {
    // Esconder todas as telas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar tela selecionada
    document.getElementById(screenName + '-screen').classList.add('active');
    gameState.currentScreen = screenName;
}

function startGame(scenarioName) {
    gameState.currentScenario = scenarioName;
    gameState.score = 0;
    gameState.risksFound = 0;
    gameState.currentRiskIndex = 0;
    
    const scenario = scenarios[scenarioName];
    gameState.totalRisks = scenario.risks.length;
    
    // Configurar interface do jogo
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('risks-found').textContent = gameState.risksFound;
    document.getElementById('total-risks').textContent = gameState.totalRisks;
    
    // Carregar imagem do cenário
    const scenarioImage = document.getElementById('scenario-image');
    scenarioImage.src = scenario.image;
    scenarioImage.alt = `Cenário: ${scenario.name}`;
    
    // Aguardar carregamento da imagem para criar pontos de risco
    scenarioImage.onload = function() {
        createRiskPoints(scenario);
    };
    
    showScreen('game');
}

function createRiskPoints(scenario) {
    const container = document.getElementById('scenario-container');
    const image = document.getElementById('scenario-image');
    
    // Remover pontos existentes
    container.querySelectorAll('.risk-point').forEach(point => point.remove());
    
    // Criar pontos de risco
    scenario.risks.forEach((risk, index) => {
        const point = document.createElement('div');
        point.className = 'risk-point';
        point.style.left = risk.x + '%';
        point.style.top = risk.y + '%';
        point.dataset.riskIndex = index;
        
        point.addEventListener('click', () => handleRiskClick(index));
        
        container.appendChild(point);
    });
}

function handleRiskClick(riskIndex) {
    const scenario = scenarios[gameState.currentScenario];
    const risk = scenario.risks[riskIndex];
    
    // Marcar ponto como encontrado
    const point = document.querySelector(`[data-risk-index="${riskIndex}"]`);
    if (point.classList.contains('found')) {
        return; // Já foi clicado
    }
    
    point.classList.add('found');
    gameState.risksFound++;
    gameState.currentRiskIndex = riskIndex;
    
    // Atualizar interface
    document.getElementById('risks-found').textContent = gameState.risksFound;
    
    // Mostrar pergunta
    showQuestion(risk);
}

function showQuestion(risk) {
    const modal = document.getElementById('question-modal');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('question-options');
    const feedback = document.getElementById('question-feedback');
    
    // Configurar pergunta
    questionText.textContent = risk.question;
    
    // Limpar opções anteriores
    optionsContainer.innerHTML = '';
    
    // Criar botões de opção
    risk.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => handleAnswer(index, risk));
        optionsContainer.appendChild(button);
    });
    
    // Esconder feedback
    feedback.classList.add('hidden');
    
    // Mostrar modal
    modal.classList.add('active');
}

function handleAnswer(selectedIndex, risk) {
    const optionButtons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('question-feedback');
    const feedbackText = document.getElementById('feedback-text');
    
    // Desabilitar todos os botões
    optionButtons.forEach(btn => btn.disabled = true);
    
    // Marcar resposta correta e incorreta
    optionButtons[risk.correct].classList.add('correct');
    if (selectedIndex !== risk.correct) {
        optionButtons[selectedIndex].classList.add('incorrect');
    }
    
    // Calcular pontuação
    let points = 0;
    if (selectedIndex === risk.correct) {
        points = 100;
        gameState.score += points;
        feedbackText.innerHTML = `<strong>Correto! +${points} pontos</strong><br><br>${risk.explanation}`;
    } else {
        feedbackText.innerHTML = `<strong>Incorreto!</strong><br><br>${risk.explanation}`;
    }
    
    // Atualizar pontuação na interface
    document.getElementById('score').textContent = gameState.score;
    
    // Mostrar feedback
    feedback.classList.remove('hidden');
}

function continueGame() {
    // Fechar modal
    document.getElementById('question-modal').classList.remove('active');
    
    // Verificar se o jogo terminou
    if (gameState.risksFound >= gameState.totalRisks) {
        endGame();
    }
}

function endGame() {
    // Calcular performance
    const percentage = (gameState.score / (gameState.totalRisks * 100)) * 100;
    let performanceText = '';
    
    if (percentage >= 80) {
        performanceText = `Excelente, ${gameState.playerName}! Você tem um ótimo conhecimento sobre segurança no trabalho.`;
    } else if (percentage >= 60) {
        performanceText = `Bom trabalho, ${gameState.playerName}! Continue estudando sobre segurança para melhorar ainda mais.`;
    } else if (percentage >= 40) {
        performanceText = `${gameState.playerName}, você está no caminho certo, mas precisa estudar mais sobre segurança no trabalho.`;
    } else {
        performanceText = `${gameState.playerName}, é importante revisar os conceitos de segurança no trabalho. A prevenção salva vidas!`;
    }
    
    // Configurar tela de resultado
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('performance-text').textContent = performanceText;
    
    // Mostrar dica de segurança aleatória
    const randomTip = safetyTips[Math.floor(Math.random() * safetyTips.length)];
    document.getElementById('safety-tip-text').textContent = randomTip;
    
    // Mostrar tela de resultado
    showScreen('result');
}

function showHint() {
    const scenario = scenarios[gameState.currentScenario];
    const unFoundRisks = scenario.risks.filter((risk, index) => {
        const point = document.querySelector(`[data-risk-index="${index}"]`);
        return !point.classList.contains('found');
    });
    
    if (unFoundRisks.length > 0) {
        alert('Dica: Procure por situações perigosas como cabos soltos, EPIs ausentes, materiais mal organizados ou sinalizações inadequadas!');
    } else {
        alert('Parabéns! Você encontrou todos os riscos neste cenário!');
    }
}

