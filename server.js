const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('public'));

let gameState = {
    players: {},
    socketToPlayer: {},
    playerToSocket: {},
    gameStarted: false,
    currentTurn: 0,
    playerOrder: [],
    cards: {
        characters: ['Miss Scarlet', 'Colonel Mustard', 'Mrs. White', 'Mr. Green', 'Mrs. Peacock', 'Professor Plum'],
        weapons: ['Candlestick', 'Dagger', 'Lead Pipe', 'Revolver', 'Rope', 'Wrench'],
        rooms: ['Kitchen', 'Ballroom', 'Conservatory', 'Dining Room', 'Billiard Room', 'Library', 'Lounge', 'Hall', 'Study']
    },
    mysteryCards: {},
    distributedCards: {},
    eliminatedPlayers: [],
    pendingGuess: null,
    targetPlayer: null,
    guesser: null
};

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function resetGame() {
    gameState.players = {};
    gameState.socketToPlayer = {};
    gameState.playerToSocket = {};
    gameState.gameStarted = false;
    gameState.currentTurn = 0;
    gameState.playerOrder = [];
    gameState.mysteryCards = {};
    gameState.distributedCards = {};
    gameState.eliminatedPlayers = [];
    gameState.pendingGuess = null;
    gameState.targetPlayer = null;
    gameState.guesser = null;
}

function initializeGame() {
    const allCards = {
        characters: shuffleArray(gameState.cards.characters),
        weapons: shuffleArray(gameState.cards.weapons),
        rooms: shuffleArray(gameState.cards.rooms)
    };

    gameState.mysteryCards = {
        character: allCards.characters.pop(),
        weapon: allCards.weapons.pop(),
        room: allCards.rooms.pop()
    };

    console.log('Mystery Cards:', gameState.mysteryCards);

    const remainingCards = [
        ...allCards.characters,
        ...allCards.weapons,
        ...allCards.rooms
    ];

    const shuffledCards = shuffleArray(remainingCards);
    const playerNames = Object.keys(gameState.players);
    
    gameState.distributedCards = {};
    playerNames.forEach((playerName) => {
        gameState.distributedCards[playerName] = [];
    });

    shuffledCards.forEach((card, index) => {
        const playerName = playerNames[index % playerNames.length];
        gameState.distributedCards[playerName].push(card);
    });

    gameState.playerOrder = playerNames;
    gameState.currentTurn = 0;
    gameState.gameStarted = true;
    gameState.eliminatedPlayers = [];
}

function getNextActivePlayer(currentIndex) {
    let nextIndex = (currentIndex + 1) % gameState.playerOrder.length;
    let attempts = 0;
    while (gameState.eliminatedPlayers.includes(gameState.playerOrder[nextIndex]) && attempts < gameState.playerOrder.length) {
        nextIndex = (nextIndex + 1) % gameState.playerOrder.length;
        attempts++;
    }
    return nextIndex;
}

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-game', (username) => {
        if (Object.keys(gameState.players).length >= 4 && !gameState.players[username]) {
            socket.emit('game-full');
            return;
        }

        if (gameState.gameStarted && !gameState.players[username]) {
            socket.emit('game-in-progress');
            return;
        }

        if (gameState.players[username]) {
            gameState.socketToPlayer[socket.id] = username;
            gameState.playerToSocket[username] = socket.id;
            
            socket.emit('joined-game', {
                username: username,
                players: gameState.players,
                gameStarted: gameState.gameStarted,
                playerCount: Object.keys(gameState.players).length
            });

            if (gameState.gameStarted) {
                socket.emit('game-started', {
                    players: gameState.players,
                    distributedCards: gameState.distributedCards,
                    currentTurn: gameState.playerOrder[gameState.currentTurn],
                    eliminatedPlayers: gameState.eliminatedPlayers,
                    playerOrder: gameState.playerOrder
                });
            }
        } else {
            gameState.players[username] = {
                username: username,
                socketId: socket.id,
                isEliminated: false
            };

            gameState.socketToPlayer[socket.id] = username;
            gameState.playerToSocket[username] = socket.id;

            socket.emit('joined-game', {
                username: username,
                players: gameState.players,
                gameStarted: gameState.gameStarted,
                playerCount: Object.keys(gameState.players).length
            });

            io.emit('player-joined', {
                players: gameState.players,
                playerCount: Object.keys(gameState.players).length
            });

            if (Object.keys(gameState.players).length === 4 && !gameState.gameStarted) {
                initializeGame();
                io.emit('game-started', {
                    players: gameState.players,
                    distributedCards: gameState.distributedCards,
                    currentTurn: gameState.playerOrder[gameState.currentTurn],
                    eliminatedPlayers: gameState.eliminatedPlayers,
                    playerOrder: gameState.playerOrder
                });
            }
        }
    });

    socket.on('rejoin-game', (data) => {
        const username = data.username;
        
        if (gameState.players[username]) {
            gameState.socketToPlayer[socket.id] = username;
            gameState.playerToSocket[username] = socket.id;
            gameState.players[username].socketId = socket.id;
            
            socket.emit('game-rejoined', {
                username: username,
                players: gameState.players,
                distributedCards: gameState.distributedCards,
                currentTurn: gameState.playerOrder[gameState.currentTurn],
                gameStarted: gameState.gameStarted,
                eliminatedPlayers: gameState.eliminatedPlayers,
                playerOrder: gameState.playerOrder
            });
        } else {
            socket.emit('rejoin-failed');
        }
    });

    socket.on('make-guess', (data) => {
        const username = gameState.socketToPlayer[socket.id];
        
        if (!gameState.gameStarted || gameState.playerOrder[gameState.currentTurn] !== username) {
            return;
        }
        if (gameState.eliminatedPlayers.includes(username)) {
            return;
        }

        const { targetPlayer, card1, card2 } = data;
        
        if (targetPlayer === username) {
            return;
        }

        gameState.pendingGuess = { card1, card2 };
        gameState.targetPlayer = targetPlayer;
        gameState.guesser = username;

        const targetCards = gameState.distributedCards[targetPlayer] || [];
        const hasCard1 = targetCards.includes(card1);
        const hasCard2 = targetCards.includes(card2);

        io.emit('guess-made', {
            guesser: username,
            targetPlayer: targetPlayer,
            cards: [card1, card2]
        });

        const targetSocketId = gameState.playerToSocket[targetPlayer];
        if (targetSocketId) {
            io.to(targetSocketId).emit('respond-to-guess', {
                guesser: username,
                cards: [card1, card2],
                hasCard1: hasCard1,
                hasCard2: hasCard2
            });
        }
    });

    socket.on('guess-response', (data) => {
        const username = gameState.socketToPlayer[socket.id];
        
        if (username !== gameState.targetPlayer) {
            return;
        }

        const { hasCard, shownCard } = data;
        const guesserSocketId = gameState.playerToSocket[gameState.guesser];

        if (hasCard && shownCard) {
            if (guesserSocketId) {
                io.to(guesserSocketId).emit('card-revealed', {
                    from: username,
                    card: shownCard
                });
            }
            
            socket.broadcast.emit('card-shown-notification', {
                from: username,
                to: gameState.guesser
            });
        } else {
            io.emit('no-cards-response', {
                from: username,
                to: gameState.guesser
            });
        }

        gameState.pendingGuess = null;
        gameState.targetPlayer = null;
        gameState.guesser = null;
        gameState.currentTurn = getNextActivePlayer(gameState.currentTurn);
        
        io.emit('turn-changed', {
            currentTurn: gameState.playerOrder[gameState.currentTurn]
        });
    });

    socket.on('make-accusation', (data) => {
        const username = gameState.socketToPlayer[socket.id];
        
        if (!gameState.gameStarted) {
            return;
        }
        
        if (gameState.eliminatedPlayers.includes(username)) {
            return;
        }

        const { character, weapon, room } = data.accusation;
        const isCorrect = (
            character === gameState.mysteryCards.character &&
            weapon === gameState.mysteryCards.weapon &&
            room === gameState.mysteryCards.room
        );

        if (isCorrect) {
            io.emit('player-won', {
                winner: username,
                mysteryCards: gameState.mysteryCards
            });
        } else {
            gameState.eliminatedPlayers.push(username);
            gameState.players[username].isEliminated = true;
            
            io.emit('accusation-wrong', {
                player: username,
                accusation: data.accusation,
                eliminatedPlayers: gameState.eliminatedPlayers
            });
            
            if (gameState.playerOrder[gameState.currentTurn] === username) {
                gameState.currentTurn = getNextActivePlayer(gameState.currentTurn);
                io.emit('turn-changed', {
                    currentTurn: gameState.playerOrder[gameState.currentTurn]
                });
            }

            if (gameState.eliminatedPlayers.length >= gameState.playerOrder.length) {
                io.emit('game-over-no-winner', {
                    mysteryCards: gameState.mysteryCards
                });
            }
        }
    });

    socket.on('end-turn', () => {
        const username = gameState.socketToPlayer[socket.id];
        if (!gameState.gameStarted || gameState.playerOrder[gameState.currentTurn] !== username) {
            return;
        }

        gameState.currentTurn = getNextActivePlayer(gameState.currentTurn);
        io.emit('turn-changed', {
            currentTurn: gameState.playerOrder[gameState.currentTurn]
        });
    });

    socket.on('reset-game', () => {
        resetGame();
        io.emit('game-reset');
    });

    socket.on('disconnect', () => {
        const username = gameState.socketToPlayer[socket.id];
        if (username) {
            delete gameState.socketToPlayer[socket.id];
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log('Cluedo Suspect Server running on port ' + PORT);
});