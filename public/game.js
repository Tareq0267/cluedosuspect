const socket = io();

let gameState = {
    username: localStorage.getItem('username'),
    players: {},
    playerOrder: [],
    myCards: [],
    currentTurn: null,
    gameStarted: false,
    eliminatedPlayers: [],
    isMyTurn: false,
    evidence: {
        characters: {},
        weapons: {},
        rooms: {}
    }
};

const cardData = {
    characters: [
        { name: 'Miss Scarlet', icon: '👩‍🦰' },
        { name: 'Colonel Mustard', icon: '🎖️' },
        { name: 'Mrs. White', icon: '👩‍🍳' },
        { name: 'Mr. Green', icon: '🤵' },
        { name: 'Mrs. Peacock', icon: '👗' },
        { name: 'Professor Plum', icon: '🎓' }
    ],
    weapons: [
        { name: 'Candlestick', icon: '🕯️' },
        { name: 'Dagger', icon: '🗡️' },
        { name: 'Lead Pipe', icon: '🔧' },
        { name: 'Revolver', icon: '🔫' },
        { name: 'Rope', icon: '🪢' },
        { name: 'Wrench', icon: '🔩' }
    ],
    rooms: [
        { name: 'Kitchen', icon: '🍳' },
        { name: 'Ballroom', icon: '💃' },
        { name: 'Conservatory', icon: '🌿' },
        { name: 'Dining Room', icon: '🍽️' },
        { name: 'Billiard Room', icon: '🎱' },
        { name: 'Library', icon: '📚' },
        { name: 'Lounge', icon: '🛋️' },
        { name: 'Hall', icon: '🚪' },
        { name: 'Study', icon: '📖' }
    ]
};

const allCards = [...cardData.characters, ...cardData.weapons, ...cardData.rooms];

const elements = {
    topPlayer: document.getElementById('topPlayer'),
    leftPlayer: document.getElementById('leftPlayer'),
    rightPlayer: document.getElementById('rightPlayer'),
    myHand: document.getElementById('myHand'),
    myName: document.getElementById('myName'),
    myStatus: document.getElementById('myStatus'),
    turnBadge: document.getElementById('turnBadge'),
    guessPanel: document.getElementById('guessPanel'),
    accusationPanel: document.getElementById('accusationPanel'),
    responsePanel: document.getElementById('responsePanel'),
    waitingPanel: document.getElementById('waitingPanel'),
    targetPlayerSelect: document.getElementById('targetPlayerSelect'),
    card1Select: document.getElementById('card1Select'),
    card2Select: document.getElementById('card2Select'),
    accuseCharacterSelect: document.getElementById('accuseCharacterSelect'),
    accuseWeaponSelect: document.getElementById('accuseWeaponSelect'),
    accuseRoomSelect: document.getElementById('accuseRoomSelect'),
    guessDisplay: document.getElementById('guessDisplay'),
    responseCards: document.getElementById('responseCards'),
    logContent: document.getElementById('logContent'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalIcon: document.getElementById('modalIcon'),
    modalTitle: document.getElementById('modalTitle'),
    modalMessage: document.getElementById('modalMessage'),
    modalClose: document.getElementById('modalClose'),
    cardShownModal: document.getElementById('cardShownModal'),
    cardShownMessage: document.getElementById('cardShownMessage'),
    shownCard: document.getElementById('shownCard'),
    cardShownClose: document.getElementById('cardShownClose'),
    notepadToggle: document.getElementById('notepadToggle'),
    evidenceNotepad: document.getElementById('evidenceNotepad'),
    closeNotepad: document.getElementById('closeNotepad'),
    toggleLog: document.getElementById('toggleLog'),
    characterEvidence: document.getElementById('characterEvidence'),
    weaponEvidence: document.getElementById('weaponEvidence'),
    roomEvidence: document.getElementById('roomEvidence')
};

function init() {
    if (!gameState.username) {
        window.location.href = 'index.html';
        return;
    }
    
    elements.myName.textContent = gameState.username;
    initializeCardSelects();
    initializeAccusationSelects();
    initializeEvidence();
    setupEventListeners();
    
    socket.emit('rejoin-game', { username: gameState.username });
}

function initializeCardSelects() {
    // Card 1 and Card 2 selects - all cards
    allCards.forEach(card => {
        const option1 = document.createElement('option');
        option1.value = card.name;
        option1.textContent = card.icon + ' ' + card.name;
        elements.card1Select.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = card.name;
        option2.textContent = card.icon + ' ' + card.name;
        elements.card2Select.appendChild(option2);
    });
}

function initializeAccusationSelects() {
    cardData.characters.forEach(card => {
        const option = document.createElement('option');
        option.value = card.name;
        option.textContent = card.icon + ' ' + card.name;
        elements.accuseCharacterSelect.appendChild(option);
    });
    
    cardData.weapons.forEach(card => {
        const option = document.createElement('option');
        option.value = card.name;
        option.textContent = card.icon + ' ' + card.name;
        elements.accuseWeaponSelect.appendChild(option);
    });
    
    cardData.rooms.forEach(card => {
        const option = document.createElement('option');
        option.value = card.name;
        option.textContent = card.icon + ' ' + card.name;
        elements.accuseRoomSelect.appendChild(option);
    });
}

function updateTargetPlayerSelect() {
    elements.targetPlayerSelect.innerHTML = '<option value="">Select player to ask...</option>';
    
    gameState.playerOrder.forEach(player => {
        if (player !== gameState.username) {
            const option = document.createElement('option');
            option.value = player;
            option.textContent = player;
            elements.targetPlayerSelect.appendChild(option);
        }
    });
}

function initializeEvidence() {
    const saved = localStorage.getItem('cluedo_evidence_' + gameState.username);
    if (saved) {
        gameState.evidence = JSON.parse(saved);
    }
    renderEvidence();
}

function renderEvidence() {
    elements.characterEvidence.innerHTML = '';
    elements.weaponEvidence.innerHTML = '';
    elements.roomEvidence.innerHTML = '';
    
    cardData.characters.forEach(card => {
        elements.characterEvidence.appendChild(createEvidenceItem(card.name, 'characters'));
    });
    
    cardData.weapons.forEach(card => {
        elements.weaponEvidence.appendChild(createEvidenceItem(card.name, 'weapons'));
    });
    
    cardData.rooms.forEach(card => {
        elements.roomEvidence.appendChild(createEvidenceItem(card.name, 'rooms'));
    });
}

function createEvidenceItem(name, category) {
    const item = document.createElement('div');
    item.className = 'evidence-item' + (gameState.evidence[category][name] ? ' checked' : '');
    item.innerHTML = '<div class="evidence-checkbox">' + (gameState.evidence[category][name] ? '✓' : '') + '</div><span class="evidence-name">' + name + '</span>';
    item.addEventListener('click', function() {
        gameState.evidence[category][name] = !gameState.evidence[category][name];
        localStorage.setItem('cluedo_evidence_' + gameState.username, JSON.stringify(gameState.evidence));
        renderEvidence();
    });
    return item;
}

function setupEventListeners() {
    document.getElementById('makeGuessBtn').addEventListener('click', makeGuess);
    document.getElementById('makeAccusationBtn').addEventListener('click', showAccusationPanel);
    document.getElementById('confirmAccusationBtn').addEventListener('click', makeAccusation);
    document.getElementById('cancelAccusationBtn').addEventListener('click', hideAccusationPanel);
    document.getElementById('endTurnBtn').addEventListener('click', function() {
        socket.emit('end-turn');
    });
    document.getElementById('noCardsBtn').addEventListener('click', function() {
        socket.emit('guess-response', { hasCard: false, shownCard: null });
        elements.responsePanel.style.display = 'none';
        elements.waitingPanel.style.display = 'block';
    });
    
    elements.modalClose.addEventListener('click', function() {
        elements.modalOverlay.classList.remove('show');
    });
    
    elements.cardShownClose.addEventListener('click', function() {
        elements.cardShownModal.classList.remove('show');
    });
    
    elements.notepadToggle.addEventListener('click', function() {
        elements.evidenceNotepad.classList.add('open');
    });
    
    elements.closeNotepad.addEventListener('click', function() {
        elements.evidenceNotepad.classList.remove('open');
    });
    
    elements.toggleLog.addEventListener('click', function() {
        elements.logContent.classList.toggle('collapsed');
        elements.toggleLog.textContent = elements.logContent.classList.contains('collapsed') ? '+' : '−';
    });
}

function makeGuess() {
    const targetPlayer = elements.targetPlayerSelect.value;
    const card1 = elements.card1Select.value;
    const card2 = elements.card2Select.value;
    
    if (!targetPlayer || !card1 || !card2) {
        addLogEntry('Please select a player and two cards.', 'error');
        return;
    }
    
    if (card1 === card2) {
        addLogEntry('Please select two different cards.', 'error');
        return;
    }
    
    socket.emit('make-guess', {
        targetPlayer: targetPlayer,
        card1: card1,
        card2: card2
    });
}

function showAccusationPanel() {
    elements.guessPanel.style.display = 'none';
    elements.accusationPanel.style.display = 'block';
}

function hideAccusationPanel() {
    elements.accusationPanel.style.display = 'none';
    if (gameState.isMyTurn && !gameState.eliminatedPlayers.includes(gameState.username)) {
        elements.guessPanel.style.display = 'block';
    }
}

function makeAccusation() {
    const character = elements.accuseCharacterSelect.value;
    const weapon = elements.accuseWeaponSelect.value;
    const room = elements.accuseRoomSelect.value;
    
    if (!character || !weapon || !room) {
        addLogEntry('Please select character, weapon, and room.', 'error');
        return;
    }
    
    socket.emit('make-accusation', {
        accusation: { character: character, weapon: weapon, room: room }
    });
    
    hideAccusationPanel();
}

function getCardCategory(cardName) {
    if (cardData.characters.find(function(c) { return c.name === cardName; })) return 'character';
    if (cardData.weapons.find(function(c) { return c.name === cardName; })) return 'weapon';
    if (cardData.rooms.find(function(c) { return c.name === cardName; })) return 'room';
    return 'unknown';
}

function getCardIcon(cardName) {
    const card = allCards.find(function(c) { return c.name === cardName; });
    return card ? card.icon : '?';
}

function updateOpponents() {
    const otherPlayers = gameState.playerOrder.filter(function(p) { return p !== gameState.username; });
    const playerAreas = [elements.topPlayer, elements.leftPlayer, elements.rightPlayer];
    
    playerAreas.forEach(function(area, index) {
        if (otherPlayers[index]) {
            const player = otherPlayers[index];
            const cardCount = gameState.distributedCards ? (gameState.distributedCards[player] ? gameState.distributedCards[player].length : 0) : 0;
            const isCurrentTurn = gameState.currentTurn === player;
            const isEliminated = gameState.eliminatedPlayers.includes(player);
            
            const info = area.querySelector('.opponent-info');
            info.querySelector('.opponent-name').textContent = player + (isEliminated ? ' ❌' : '');
            info.querySelector('.card-count').textContent = cardCount + ' cards';
            info.className = 'opponent-info' + (isCurrentTurn ? ' current-turn' : '') + (isEliminated ? ' eliminated' : '');
            
            const cardsContainer = area.querySelector('.opponent-cards');
            cardsContainer.innerHTML = '';
            for (let i = 0; i < cardCount; i++) {
                const cardBack = document.createElement('div');
                cardBack.className = 'card-back';
                cardsContainer.appendChild(cardBack);
            }
            
            area.style.display = 'block';
        } else {
            area.style.display = 'none';
        }
    });
}

function updateMyHand() {
    elements.myHand.innerHTML = '';
    
    gameState.myCards.forEach(function(cardName) {
        const category = getCardCategory(cardName);
        const icon = getCardIcon(cardName);
        
        const card = document.createElement('div');
        card.className = 'card ' + category;
        card.innerHTML = '<div class="card-icon">' + icon + '</div><div class="card-name">' + cardName + '</div>';
        elements.myHand.appendChild(card);
    });
}

function updateTurnIndicator() {
    if (!gameState.gameStarted) {
        elements.turnBadge.querySelector('.turn-text').textContent = 'Waiting for players...';
        return;
    }
    
    const isMyTurn = gameState.currentTurn === gameState.username;
    const amEliminated = gameState.eliminatedPlayers.includes(gameState.username);
    gameState.isMyTurn = isMyTurn;
    
    if (isMyTurn) {
        if (amEliminated) {
            elements.turnBadge.querySelector('.turn-text').textContent = "Your turn (but you can't ask)";
            elements.myStatus.textContent = 'ELIMINATED';
            elements.myStatus.className = 'status-indicator eliminated';
            elements.guessPanel.style.display = 'none';
            elements.waitingPanel.style.display = 'block';
            // Auto end turn for eliminated players
            socket.emit('end-turn');
        } else {
            elements.turnBadge.querySelector('.turn-text').textContent = "🎯 It's YOUR turn!";
            elements.myStatus.textContent = 'YOUR TURN';
            elements.myStatus.className = 'status-indicator your-turn';
            elements.guessPanel.style.display = 'block';
            elements.accusationPanel.style.display = 'none';
            elements.waitingPanel.style.display = 'none';
            elements.responsePanel.style.display = 'none';
            updateTargetPlayerSelect();
        }
    } else {
        elements.turnBadge.querySelector('.turn-text').textContent = gameState.currentTurn + "'s turn";
        elements.myStatus.textContent = amEliminated ? 'ELIMINATED' : 'Waiting';
        elements.myStatus.className = 'status-indicator' + (amEliminated ? ' eliminated' : '');
        elements.guessPanel.style.display = 'none';
        elements.accusationPanel.style.display = 'none';
        elements.waitingPanel.style.display = 'block';
        elements.responsePanel.style.display = 'none';
    }
}

function showResponseArea(guesser, cards, hasCard1, hasCard2) {
    const matchingCards = [];
    if (hasCard1) matchingCards.push(cards[0]);
    if (hasCard2) matchingCards.push(cards[1]);
    
    elements.guessDisplay.innerHTML = '<strong>' + guesser + ' is asking you about:</strong><br>' + 
        getCardIcon(cards[0]) + ' ' + cards[0] + '<br>' + 
        getCardIcon(cards[1]) + ' ' + cards[1];
    
    elements.responseCards.innerHTML = '';
    
    if (matchingCards.length > 0) {
        const p = document.createElement('p');
        p.textContent = 'Click the card you want to show:';
        elements.responseCards.appendChild(p);
        
        matchingCards.forEach(function(cardName) {
            const category = getCardCategory(cardName);
            const card = document.createElement('div');
            card.className = 'response-card ' + category;
            card.textContent = getCardIcon(cardName) + ' ' + cardName;
            card.addEventListener('click', function() {
                socket.emit('guess-response', { hasCard: true, shownCard: cardName });
                elements.responsePanel.style.display = 'none';
                elements.waitingPanel.style.display = 'block';
            });
            elements.responseCards.appendChild(card);
        });
        document.getElementById('noCardsBtn').style.display = 'none';
    } else {
        document.getElementById('noCardsBtn').style.display = 'block';
    }
    
    elements.responsePanel.style.display = 'block';
    elements.guessPanel.style.display = 'none';
    elements.waitingPanel.style.display = 'none';
}

function addLogEntry(message, type) {
    type = type || '';
    const entry = document.createElement('div');
    entry.className = 'log-entry ' + type;
    entry.textContent = message;
    elements.logContent.appendChild(entry);
    elements.logContent.scrollTop = elements.logContent.scrollHeight;
}

function showModal(icon, title, message) {
    elements.modalIcon.textContent = icon;
    elements.modalTitle.textContent = title;
    elements.modalMessage.textContent = message;
    elements.modalOverlay.classList.add('show');
}

function showCardShownModal(from, card) {
    const category = getCardCategory(card);
    elements.cardShownMessage.textContent = from + ' showed you:';
    elements.shownCard.textContent = getCardIcon(card) + ' ' + card;
    elements.shownCard.className = 'shown-card ' + category;
    elements.cardShownModal.classList.add('show');
    
    // Auto-check in evidence
    const evidenceCategory = category + 's';
    gameState.evidence[evidenceCategory][card] = true;
    localStorage.setItem('cluedo_evidence_' + gameState.username, JSON.stringify(gameState.evidence));
    renderEvidence();
}

// Socket Events
socket.on('rejoin-failed', function() {
    localStorage.removeItem('username');
    window.location.href = 'index.html';
});

socket.on('game-rejoined', function(data) {
    gameState.players = data.players;
    gameState.playerOrder = data.playerOrder || Object.keys(data.players);
    gameState.distributedCards = data.distributedCards;
    gameState.myCards = data.distributedCards[gameState.username] || [];
    gameState.currentTurn = data.currentTurn;
    gameState.gameStarted = data.gameStarted;
    gameState.eliminatedPlayers = data.eliminatedPlayers || [];
    
    updateOpponents();
    updateMyHand();
    updateTurnIndicator();
    addLogEntry('Reconnected to game!', 'info');
});

socket.on('player-joined', function(data) {
    gameState.players = data.players;
    gameState.playerOrder = Object.keys(data.players);
    addLogEntry(Object.keys(data.players).pop() + ' joined the game.', 'info');
    updateOpponents();
});

socket.on('game-started', function(data) {
    gameState.players = data.players;
    gameState.playerOrder = data.playerOrder || Object.keys(data.players);
    gameState.distributedCards = data.distributedCards;
    gameState.myCards = data.distributedCards[gameState.username] || [];
    gameState.currentTurn = data.currentTurn;
    gameState.gameStarted = true;
    gameState.eliminatedPlayers = data.eliminatedPlayers || [];
    
    updateOpponents();
    updateMyHand();
    updateTurnIndicator();
    
    addLogEntry('Game started! You have ' + gameState.myCards.length + ' cards.', 'info');
    showModal('🎮', 'Game Started!', 'You have ' + gameState.myCards.length + ' cards. Ask players about cards to deduce the mystery!');
});

socket.on('guess-made', function(data) {
    addLogEntry(data.guesser + ' asked ' + data.targetPlayer + ' about: ' + data.cards[0] + ' & ' + data.cards[1], 'suggestion');
});

socket.on('respond-to-guess', function(data) {
    showResponseArea(data.guesser, data.cards, data.hasCard1, data.hasCard2);
});

socket.on('card-revealed', function(data) {
    showCardShownModal(data.from, data.card);
    addLogEntry(data.from + ' showed you a card!', 'info');
});

socket.on('card-shown-notification', function(data) {
    addLogEntry(data.from + ' showed a card to ' + data.to + '.', 'info');
});

socket.on('no-cards-response', function(data) {
    addLogEntry(data.from + ' has NONE of those cards!', 'info');
});

socket.on('turn-changed', function(data) {
    gameState.currentTurn = data.currentTurn;
    updateTurnIndicator();
    updateOpponents();
});

socket.on('accusation-wrong', function(data) {
    gameState.eliminatedPlayers = data.eliminatedPlayers;
    addLogEntry('❌ ' + data.player + ' made a WRONG accusation and is eliminated!', 'accusation');
    
    if (data.player === gameState.username) {
        showModal('😔', 'Wrong Accusation!', 'You guessed wrong. You can no longer ask questions, but you must still show cards when asked.');
    }
    
    updateOpponents();
    updateTurnIndicator();
});

socket.on('player-won', function(data) {
    addLogEntry('🎉 ' + data.winner + ' solved the mystery! ' + data.mysteryCards.character + ' with ' + data.mysteryCards.weapon + ' in ' + data.mysteryCards.room, 'win');
    showModal('🏆', data.winner + ' Wins!', 'The mystery was: ' + data.mysteryCards.character + ' with the ' + data.mysteryCards.weapon + ' in the ' + data.mysteryCards.room);
});

socket.on('game-over-no-winner', function(data) {
    addLogEntry('Game Over - Everyone eliminated! Mystery: ' + data.mysteryCards.character + ', ' + data.mysteryCards.weapon + ', ' + data.mysteryCards.room, 'error');
    showModal('💀', 'Game Over', 'All players eliminated! The mystery was: ' + data.mysteryCards.character + ' with the ' + data.mysteryCards.weapon + ' in the ' + data.mysteryCards.room);
});

socket.on('game-reset', function() {
    localStorage.removeItem('username');
    window.location.href = 'index.html';
});

init();
