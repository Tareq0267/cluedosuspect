# Cluedo Suspect - Web Multiplayer Card Game# 🕵️ Cluedo Suspect Card Game# Cluedo Suspect Card Game - AI Agent Instructions



A web-based multiplayer Cluedo-style card deduction game with UNO PC-inspired UI design for 4 players.



## 🎮 Game OverviewA web-based multiplayer Cluedo card game for exactly 4 players with a modern UNO PC-style UI, designed for local play (players sitting next to each other).## 🎯 Project Overview



Cluedo Suspect is a deduction card game where players try to identify one hidden suspect card. Through strategic guessing and card revealing, players eliminate possibilities until someone can correctly accuse the hidden suspect.A web-based multiplayer Cluedo card game for exactly 4 players designed for **local play** (players sitting next to each other). Features a card game UI similar to UNO PC with drag-and-drop mechanics, card piles, and evidence sharing.



## 📋 Game Rules![Version](https://img.shields.io/badge/version-2.0.0-blue)



### Setup![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-green)## 📋 Complete Game Rules

- **Players**: Exactly 4 players required

- **Cards**: Suspect cards are shuffled and distributed:![License](https://img.shields.io/badge/license-MIT-yellow)

  - 1 card is hidden (the suspect to guess)

  - Remaining cards are dealt evenly among players### Setup



### Gameplay---- **Players**: Exactly 4 players required



#### Turn Structure- **Cards**: 21 total cards divided into 3 categories:

1. On your turn, you can:

   - **Make a Guess**: Select ANY 2 cards and target a specific player## ✅ Feature Checklist  - **6 Characters**: Miss Scarlet, Colonel Mustard, Mrs. White, Mr. Green, Mrs. Peacock, Professor Plum

   - **Make an Accusation**: Guess the hidden suspect card (risky!)

  - **6 Weapons**: Candlestick, Dagger, Lead Pipe, Revolver, Rope, Wrench

#### Guessing Rules

- Select exactly **2 cards** from the card poolUse this checklist to verify all features are working correctly. Click on each item to mark as tested:  - **9 Rooms**: Kitchen, Ballroom, Conservatory, Dining Room, Billiard Room, Library, Lounge, Hall, Study

- Choose **1 specific player** to ask

- The targeted player must respond:

  - **"NO"** - If they have NEITHER of the 2 cards

  - **Show ONE card** - If they have ONE of the asked cards (that card is revealed to you)### Core Game Features### Game Initialization

  - **Choose ONE to show** - If they have BOTH cards (they pick which to reveal)

- [ ] **Login System** - Players can enter detective names and join the game1. **Mystery Cards (Case File)**: Set aside 3 cards (1 character, 1 weapon, 1 room) face-down - these are the "mystery" to solve

#### Accusation Rules

- Can be made **ANYTIME** during your turn- [ ] **4-Player Lobby** - Game starts automatically when 4 players join2. **Card Distribution**: Remaining 18 cards distributed evenly among 4 players (some get 4, some get 5 cards)

- Guess the hidden suspect card

- **If WRONG**:- [ ] **Card Distribution** - 18 cards distributed evenly (4-5 cards per player)3. **Turn Order**: Players take turns clockwise

  - You are eliminated from asking/guessing

  - You MUST still respond when other players ask you- [ ] **Mystery Cards (Case File)** - 3 cards (character, weapon, room) set aside

  - Game continues for remaining players

- **If CORRECT**:- [ ] **Turn-Based System** - Players take turns in clockwise order### Game Objective

  - You WIN the game!

  - Game ends immediately- [ ] **Suggestions** - Make suggestions with character + weapon + roomBe the first to correctly deduce the 3 mystery cards (character, weapon, and room) through suggestions and logical deduction.



### Winning- [ ] **Response System** - Players respond clockwise, showing one matching card

- Correctly accuse the hidden suspect card

- Be the last player who hasn't made a wrong accusation- [ ] **Private Card Reveal** - Only the suggester sees the shown card### Turn Actions



## 🎨 UI Features- [ ] **Accusations** - Make final guess to win or get eliminatedOn your turn, you can:



- **UNO PC-style Design**: Modern card game aesthetic with vibrant colors- [ ] **Win Condition** - Correct accusation wins the game1. **Make a Suggestion**: Announce a combination of character + weapon + room

- **Circular Table Layout**: Players positioned around a virtual card table

- **Card Animations**: Smooth card interactions and reveals- [ ] **Elimination** - Wrong accusation eliminates player from making more accusations2. **Players Respond** (clockwise order): Each player checks if they have ANY of the suggested cards

- **Real-time Updates**: Socket.io powered instant communication

- **Private Card Reveals**: Only guessers see revealed cards- [ ] **Game Reset** - Game resets automatically after 10 seconds   - First player with matching card(s) shows ONE card privately to the suggester

- **Turn Indicators**: Clear visual feedback for current player

- **Status Messages**: Game log showing all actions   - Only the suggester sees the shown card



## 🛠️ Technical Stack### UI/UX Features   - If player has multiple matches, they choose which one to show



- **Backend**: Node.js with Express- [ ] **UNO PC-Style Layout** - Opponents displayed around the game table3. **Track Information**: Use the discard and guess piles to organize your deduction

- **Real-time Communication**: Socket.io

- **Frontend**: Vanilla HTML/CSS/JavaScript- [ ] **Card Fan Display** - Player's cards shown in a fan arrangement4. **Make an Accusation** (optional, once per game): Make a final guess about the mystery cards

- **Styling**: Custom CSS with card game aesthetics

- [ ] **Opponent Card Backs** - See how many cards opponents have   - If correct: You win!

## 🚀 Getting Started

- [ ] **Turn Indicator** - Clear visual for whose turn it is   - If wrong: You're eliminated but game continues for others

### Prerequisites

- Node.js (v14 or higher)- [ ] **Case File Display** - Mystery card placeholders in the center

- npm

- [ ] **Action Panel** - Suggestion/Accusation forms appear on your turn### Winning

### Installation

- [ ] **Response Panel** - Clear interface for showing cardsFirst player to make a correct accusation wins. Wrong accusations eliminate that player from making further accusations (but they still respond to suggestions)

```bash

# Install dependencies- [ ] **Game Log** - Scrollable log of all game events

npm install

- [ ] **Detective Notes** - Evidence notepad with checkable items## 🎮 UI/UX Design Specifications

# Start the server

npm start- [ ] **Evidence Persistence** - Notes saved in localStorage

```

- [ ] **Card Reveal Modal** - Beautiful modal when cards are shown### Game Layout Philosophy

### Playing the Game

- [ ] **Win/Lose Modals** - Celebratory or consolation messages- **Local Play Assumption**: Players sit next to each other in real life

1. Open `http://localhost:3000` in 4 different browser windows/tabs

2. Enter a unique username for each player- [ ] **Responsive Design** - Works on tablets and mobile devices- **No Chat**: Players communicate verbally

3. Wait for all 4 players to join

4. Game automatically starts when 4 players are ready- **Evidence Sharing**: Cards can be shown to specific players only

5. Take turns making guesses or accusations!

### Technical Features- **Card Game Feel**: Similar to UNO PC with horizontal card layouts

## 📁 Project Structure

- [ ] **Socket.io Real-time** - Instant updates for all players

```

cluedosuspect/- [ ] **Reconnection Support** - Players can rejoin if disconnected### Main Game Screen Components

├── server.js          # Game server with Socket.io logic

├── package.json       # Node.js dependencies- [ ] **Session Persistence** - Username stored in localStorage

├── README.md          # This file

└── public/- [ ] **Auto Card Check** - Shown cards auto-checked in evidence#### 1. Hand Area (Top/Center)

    ├── index.html     # Landing/lobby page

    ├── game.html      # Main game interface- [ ] **No Refresh Needed** - All updates happen in real-time- **Layout**: Horizontal line of cards spread across screen

    ├── game.js        # Client-side game logic

    └── styles.css     # UNO PC-style styling- **Card Display**: All player's cards visible in a row (like holding cards in UNO PC)

```

---- **Interaction**:

## ✅ Feature Checklist

  - **Left Click**: Highlight card (raises slightly above others)

### Core Features

- [x] 4-player multiplayer support## 📋 Complete Game Rules  - **Click + Drag**: Reposition card anywhere in hand

- [x] Card distribution with hidden suspect

- [x] Turn-based gameplay  - **Right Click**: Opens context menu with options:

- [x] 2-card guessing to specific players

- [x] Response system (NO/show card/choose card)### Setup    - "Move to Discard Pile"

- [x] Accusation system with elimination

- [x] Win condition detection- **Players**: Exactly 4 players required    - "Move to Guess Pile"



### UI/UX Features- **Cards**: 21 total cards divided into 3 categories:    - "Show to Player 1/2/3/4"

- [x] UNO PC-style card game design

- [x] Circular table player layout  - **6 Characters**: Miss Scarlet, Colonel Mustard, Mrs. White, Mr. Green, Mrs. Peacock, Professor Plum

- [x] Private card revealing

- [x] Turn indicators  - **6 Weapons**: Candlestick, Dagger, Lead Pipe, Revolver, Rope, Wrench#### 2. Pile Area (Below Hand)

- [x] Game status log

- [x] Card selection interface  - **9 Rooms**: Kitchen, Ballroom, Conservatory, Dining Room, Billiard Room, Library, Lounge, Hall, StudyTwo buttons displayed below the hand:

- [x] Player targeting dropdown

- **Discard Pile Button**: Shows count (e.g., "Discard (5)")

### Technical Features

- [x] Socket.io real-time communication### Game Initialization- **Guess Pile Button**: Shows count (e.g., "Guess (3)")

- [x] Game state management

- [x] Player connection handling1. **Mystery Cards (Case File)**: 3 cards (1 character, 1 weapon, 1 room) are set aside face-down

- [x] Username persistence (localStorage)

2. **Card Distribution**: Remaining 18 cards distributed evenly among 4 players**Button Behavior**:

## 🎯 How to Win

3. **Turn Order**: Players take turns clockwise- Click button → Opens modal/popup showing all cards in that pile

1. **Pay Attention**: Track every guess and response

2. **Use Deduction**: Process of elimination is key- Cards in popup are draggable and clickable

3. **Strategic Guessing**: Target players you think have specific cards

4. **Timing**: Only accuse when you're confident!### Game Objective- Right-click card in popup → Option to "Return to Hand"



---Be the first to correctly deduce the 3 mystery cards through suggestions and logical deduction.- Cards can be reorganized within the pile by dragging



*Built with ❤️ for card game enthusiasts*


### Turn Actions#### 3. Pile Hierarchy

On your turn, you can:- **Discard Pile**: General cards you've ruled out

1. **Make a Suggestion**: Select a character + weapon + room combination- **Guess Pile**: Descendant of discard pile - cards you think might be in the mystery

2. **Players Respond** (clockwise order):- Cards in Guess Pile are considered "more important" than Discard

   - Each player checks if they have ANY of the suggested cards

   - First player with matching card(s) shows ONE card privately to you#### 4. Turn Management Area

   - Only you see the shown card (others just know a card was shown)- Current turn indicator (whose turn it is)

   - If a player has multiple matches, they choose which one to show- Suggestion form (Character + Weapon + Room dropdowns)

3. **Track Information**: Use the Detective Notes to track your deduction- "Make Suggestion" button

4. **Make an Accusation** (optional, once per game):- "Make Accusation" button (highlighted differently)

   - Make a final guess about the mystery cards

   - If correct: You win! 🎉#### 5. Players Status Area

   - If wrong: You're eliminated but must still respond to suggestions- Shows all 4 players with:

  - Username

### Winning  - Card count

- First player to make a correct accusation wins  - Turn indicator

- If all but one player is eliminated, the remaining player wins by default  - Status (active/eliminated)



---#### 6. Game Log (Side Panel)

- Recent suggestions

## 🚀 Quick Start- Who showed cards to whom

- Accusations and results

### Prerequisites

- Node.js v14.0.0 or higher### Card Interaction Details

- npm v6.0.0 or higher

#### Card States

### Installation1. **Normal**: Card at baseline position

2. **Highlighted**: Card raised ~20px above others, slight glow

1. **Clone or download the project**3. **Dragging**: Semi-transparent, follows cursor

4. **In Pile**: Displayed in grid in modal

2. **Install dependencies:**

   ```bash#### Drag & Drop Behavior

   npm install- **Within Hand**: Reorder cards by dragging

   ```- **To Pile**: Right-click context menu (not drag-to-pile)

- **From Pile**: Right-click → Return to Hand

3. **Start the server:**- **Repositioning in Pile**: Click drag within modal

   ```bash

   npm start#### Card Showing Mechanism

   ```- Right-click card → "Show to [Player Name]"

- Only that specific player sees a temporary modal with the card

4. **Open your browser:**- Modal auto-closes after 3 seconds or on click

   Navigate to `http://localhost:3000`- Other players see notification: "[Player] showed a card to [Player]"



5. **Get 4 players to join and start playing!**### Visual Design Requirements



---#### Card Design

- **Character Cards**: Red/burgundy background with emoji/icon

## 🌐 Online Play with NGROK- **Weapon Cards**: Orange/gold background with emoji/icon

- **Room Cards**: Green background with emoji/icon

To share the game with remote players:- Card dimensions: ~100px wide, maintain aspect ratio

- Card name clearly visible

1. **Install ngrok:**- Hover effect: slight shadow

   ```bash- Highlighted: raised position + glow effect

   npm install -g ngrok

   ```#### Color Scheme

- Background: Dark gradient (poker table feel)

2. **Start the game server:**- Cards: Colorful based on category

   ```bash- Buttons: Clear, distinct colors

   npm start- Highlighted card: Golden glow

   ```- Turn indicator: Yellow/gold

- Piles: Distinct button styles

3. **In another terminal, start ngrok:**

   ```bash## 🔧 Technical Implementation Requirements

   ngrok http 3000

   ```### Technology Stack

- **Backend**: Node.js + Express

4. **Share the ngrok URL** (looks like `https://xxxx.ngrok.io`) with your friends- **Real-time**: Socket.io

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)

---- **Drag & Drop**: HTML5 Drag and Drop API



## 🛠️ Technology Stack### Core Features to Implement



| Component | Technology |#### 1. Session Management

|-----------|------------|- Username-based player identification

| Backend | Node.js + Express |- Reconnection support (localStorage)

| Real-time Communication | Socket.io |- 4-player limit enforcement

| Frontend | HTML5, CSS3, Vanilla JavaScript |

| Styling | Custom CSS with gradients, shadows, animations |#### 2. Game State Management

| Fonts | Google Fonts (Cinzel, Roboto) |```javascript

{

---  players: {}, // username → player data

  mysteryCards: {character, weapon, room},

## 📁 Project Structure  playerHands: {}, // username → array of cards

  playerPiles: {}, // username → {discard: [], guess: []}

```  currentTurn: "username",

cluedosuspect/  gameStarted: boolean,

├── server.js              # Main server with game logic  suggestions: [], // history

├── package.json           # Dependencies and scripts  eliminations: [] // players who made wrong accusations

├── README.md              # This file}

└── public/```

    ├── index.html         # Login/lobby page

    ├── game.html          # Main game interface#### 3. Socket Events

    ├── styles.css         # All styling (UNO PC-style)**Client → Server**:

    └── game.js            # Frontend game logic- `join-game(username)`

```- `rejoin-game(username)`

- `make-suggestion({character, weapon, room})`

---- `show-card({to: username, card: cardName})`

- `make-accusation({character, weapon, room})`

## 🎮 Game Cards Reference- `move-card({card, from, to})` // hand/discard/guess

- `reorder-cards({location, cardOrder})`

### Characters 👤

| Card | Icon |**Server → Client**:

|------|------|- `joined-game(gameState)`

| Miss Scarlet | 👩‍🦰 |- `game-started(initialState)`

| Colonel Mustard | 🎖️ |- `suggestion-made({player, suggestion})`

| Mrs. White | 👩‍🍳 |- `card-shown-private({from, card})` // only to recipient

| Mr. Green | 🤵 |- `card-shown-public({from, to})` // to everyone else

| Mrs. Peacock | 👗 |- `turn-changed(currentTurn)`

| Professor Plum | 🎓 |- `game-won({winner, mystery})`

- `accusation-wrong({player, accusation})`

### Weapons 🔪- `player-eliminated(username)`

| Card | Icon |

|------|------|## Quick Start

| Candlestick | 🕯️ |

| Dagger | 🗡️ |1. Install dependencies:

| Lead Pipe | 🔧 |   ```bash

| Revolver | 🔫 |   npm install

| Rope | 🪢 |   ```

| Wrench | 🔩 |

2. Start the server:

### Rooms 🚪   ```bash

| Card | Icon |   npm start

|------|------|   ```

| Kitchen | 🍳 |

| Ballroom | 💃 |3. Open your browser and go to `http://localhost:3000`

| Conservatory | 🌿 |

| Dining Room | 🍽️ |4. Get 4 players to join and start playing!

| Billiard Room | 🎱 |

| Library | 📚 |## For NGROK Sharing

| Lounge | 🛋️ |

| Hall | 🚪 |To share the game online:

| Study | 📖 |1. Install ngrok: `npm install -g ngrok`

2. Start the game server: `npm start`

---3. In another terminal: `ngrok http 3000`

4. Share the ngrok URL with your friends

## 🔄 Version History

## 🎨 UI/UX Flow

### v2.0.0 (Current)

- ✨ Complete UI revamp with UNO PC-style design### Login Flow

- 🎨 Modern card game aesthetics with gradients and shadows1. User opens `http://localhost:3000`

- 📝 Interactive Detective Notes with persistence2. Enters unique username

- 🔄 Improved turn flow with clockwise response system3. Clicks "Join Game"

- ❌ Player elimination system for wrong accusations4. Waits for 4 players (shows waiting screen)

- 🔗 Better reconnection handling5. Game auto-starts when 4 players joined

- 📱 Responsive design for mobile devices

- 🎯 Auto-check shown cards in evidence### Game Flow

- 🎉 Beautiful modals for game events1. **Initial View**: Player sees their cards laid out horizontally in hand area

2. **Turn Indicator**: Shows whose turn it is

### v1.0.03. **Making Suggestion** (if your turn):

- Initial release with basic game functionality   - Select character, weapon, room from dropdowns

   - Click "Make Suggestion"

---   - Wait for responses (shown privately if you're the suggester)

4. **Responding to Suggestion** (if not your turn):

## 🤝 Contributing   - If you have matching cards, they auto-highlight

   - Right-click a highlighted card → "Show to [Suggester]"

Feel free to submit issues and enhancement requests!   - Card is shown privately to suggester

5. **Managing Cards**:

---   - Left-click to highlight/select card

   - Drag cards to reorder in hand

## 📜 License   - Right-click cards to move to piles or show to players

   - Click pile buttons to view/manage pile contents

MIT License - feel free to use this for your own projects!6. **Making Accusation**:

   - Click "Make Accusation" button

---   - Confirmation dialog appears

   - If correct: Win screen

## 🎲 Enjoy Your Mystery-Solving Adventure!    - If wrong: You're eliminated, game continues



Made with ❤️ for detective game enthusiasts### Evidence Sharing Flow

1. Player right-clicks their card
2. Context menu shows "Show to [Player Name]" for each other player
3. Clicks player name
4. Modal appears ONLY on selected player's screen showing the card
5. Other players see notification: "[Player] showed a card to [Player]"
6. Modal auto-closes after 3s or on click

## 🚀 Implementation Steps for AI Agents

### Phase 1: Core Setup ✅ (Already Complete)
1. ✅ Set up Node.js + Express + Socket.io server
2. ✅ Implement username-based session management
3. ✅ Create basic login and game pages
4. ✅ Implement 4-player lobby and auto-start

### Phase 2: Game Logic Enhancement
1. Update game state to include playerPiles (discard/guess per player)
2. Implement card movement between hand and piles
3. Add elimination tracking for wrong accusations
4. Maintain game history for replay

### Phase 3: New Card UI (UNO PC Style)
1. Redesign game.html with horizontal card layout
2. Create card component with category styling and emojis
3. Implement card highlighting on click (raised position)
4. Implement card state management (hand/discard/guess)

### Phase 4: Drag & Drop System
1. Implement HTML5 drag and drop for card reordering in hand
2. Implement right-click context menu component
3. Implement move-to-pile functionality via context menu
4. Create pile modal popups with grid display
5. Implement drag within piles for reorganization
6. Add "Return to Hand" option in pile modals

### Phase 5: Evidence Sharing System
1. Add "Show to Player" in context menu
2. Implement private card viewing modal (targeted socket emission)
3. Implement public notifications for other players
4. Add auto-close timer (3s) for modals
5. Track evidence sharing in game log

### Phase 6: Polish & Testing
1. Add smooth animations and transitions
2. Implement responsive card scaling based on hand size
3. Add visual feedback for all interactions
4. Improve game log with detailed history
5. Test with 4 simultaneous connections

## 📝 Project Structure

```
├── server.js              # Main server with enhanced game logic
├── package.json           # Dependencies and scripts
├── public/
│   ├── index.html         # Login page
│   ├── game.html          # Main game page (UNO PC style layout)
│   ├── styles.css         # Card game styling
│   ├── game.js            # Game logic and socket handlers
│   ├── cards.js           # Card data and management
│   ├── dragdrop.js        # Drag & drop handlers
│   └── contextmenu.js     # Context menu component
└── README.md              # This comprehensive guide
```

## 🧪 Testing Checklist

- [ ] 4 players can join successfully
- [ ] Game starts automatically with 4 players
- [ ] Cards displayed horizontally like UNO PC
- [ ] Left-click highlights card (raises it)
- [ ] Drag reorders cards in hand
- [ ] Right-click opens context menu
- [ ] Cards can be moved to discard pile
- [ ] Cards can be moved to guess pile
- [ ] Pile buttons show correct count
- [ ] Pile modals display cards in grid
- [ ] Cards can be returned from piles to hand
- [ ] Cards can be dragged within piles
- [ ] Evidence sharing shows to correct player only
- [ ] Evidence sharing notification for others
- [ ] Suggestions work with turn system
- [ ] Accusations eliminate players correctly
- [ ] Win condition triggers correctly
- [ ] Reconnection works after browser refresh

## 🔒 Key Design Assumptions

1. **Local Play Only**: Players sit next to each other, no chat needed
2. **Trust Model**: Players are honest (can physically see each other)
3. **No Request/Answer Dialog**: Players just show cards when they have them
4. **Evidence = Cards**: Players show their actual cards to each other
5. **Pile Organization**: Players organize cards in their own piles for deduction

## 🎯 Success Criteria

The implementation is successful when:
1. ✅ UI looks like UNO PC with horizontal card layout
2. ✅ All cards are draggable and repositionable
3. ✅ Right-click context menu works smoothly
4. ✅ Piles work with modal popups and card management
5. ✅ Evidence sharing shows cards privately to selected player only
6. ✅ Game flows smoothly from start to win
7. ✅ Players can reconnect after refresh
8. ✅ No state inconsistencies or UI bugs

---

## 🎴 Card Data Reference

**Characters** 👤: Miss Scarlet, Colonel Mustard, Mrs. White, Mr. Green, Mrs. Peacock, Professor Plum

**Weapons** 🔪: Candlestick, Dagger, Lead Pipe, Revolver, Rope, Wrench

**Rooms** 🏠: Kitchen, Ballroom, Conservatory, Dining Room, Billiard Room, Library, Lounge, Hall, Study

---

**Version**: 2.0 - UNO PC Style Rebuild  
**Last Updated**: November 30, 2025  
**Status**: Ready for implementation  
**Target**: Fully functional card game with drag-drop UI and private evidence sharing
