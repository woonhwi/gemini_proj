// Game state
let deck = [];
let playerHand = [];
let opponentHand = [];
let field = [];
let playerCaptured = [];
let opponentCaptured = [];
let turn = 0; // 0 for player, 1 for AI
let playerScore = { gwang: 0, yeol: 0, tti: 0, pi: 0, total: 0, goCount: 0, yaks: [], previousYaks: [] };
let opponentScore = { gwang: 0, yeol: 0, tti: 0, pi: 0, total: 0, goCount: 0, yaks: [], previousYaks: [] };
let selectedPlayerCard = null; // Card selected from player's hand
let activeTimeout = null; // To manage setTimeout calls

// Card data (Corrected and with 'yeol' cards)
const hwatuCards = [
    // 1월 (송학)
    { id: '1-gwang', month: 1, type: 'gwang', name: '송학광', img: '1_gwang.png' },
    { id: '1-tti-hong', month: 1, type: 'tti', name: '송학홍단', img: '1_tti_hong.png', isHongdan: true },
    { id: '1-pi-a', month: 1, type: 'pi', name: '송학피1', img: '1_pi_a.png' },
    { id: '1-pi-b', month: 1, type: 'pi', name: '송학피2', img: '1_pi_b.png' },
    // 2월 (매조)
    { id: '2-yeol', month: 2, type: 'yeol', name: '매조', img: '2_yeol.png', isGodori: true },
    { id: '2-tti-hong', month: 2, type: 'tti', name: '매조홍단', img: '2_tti_hong.png', isHongdan: true },
    { id: '2-pi-a', month: 2, type: 'pi', name: '매조피1', img: '2_pi_a.png' },
    { id: '2-pi-b', month: 2, type: 'pi', name: '매조피2', img: '2_pi_b.png' },
    // 3월 (벚꽃)
    { id: '3-gwang', month: 3, type: 'gwang', name: '벚꽃광', img: '3_gwang.png' },
    { id: '3-tti-hong', month: 3, type: 'tti', name: '벚꽃홍단', img: '3_tti_hong.png', isHongdan: true },
    { id: '3-pi-a', month: 3, type: 'pi', name: '벚꽃피1', img: '3_pi_a.png' },
    { id: '3-pi-b', month: 3, type: 'pi', name: '벚꽃피2', img: '3_pi_b.png' },
    // 4월 (흑싸리)
    { id: '4-yeol', month: 4, type: 'yeol', name: '흑싸리', img: '4_yeol.png', isGodori: true },
    { id: '4-tti-cho', month: 4, type: 'tti', name: '흑싸리초단', img: '4_tti_cho.png', isChodan: true },
    { id: '4-pi-a', month: 4, type: 'pi', name: '흑싸리피1', img: '4_pi_a.png' },
    { id: '4-pi-b', month: 4, type: 'pi', name: '흑싸리피2', img: '4_pi_b.png' },
    // 5월 (난초)
    { id: '5-yeol', month: 5, type: 'yeol', name: '난초', img: '5_yeol.png' },
    { id: '5-tti-cho', month: 5, type: 'tti', name: '난초초단', img: '5_tti_cho.png', isChodan: true },
    { id: '5-pi-a', month: 5, type: 'pi', name: '난초피1', img: '5_pi_a.png' },
    { id: '5-pi-b', month: 5, type: 'pi', name: '난초피2', img: '5_pi_b.png' },
    // 6월 (모란)
    { id: '6-yeol', month: 6, type: 'yeol', name: '모란', img: '6_yeol.png' },
    { id: '6-tti-cheong', month: 6, type: 'tti', name: '모란청단', img: '6_tti_cheong.png', isCheongdan: true },
    { id: '6-pi-a', month: 6, type: 'pi', name: '모란피1', img: '6_pi_a.png' },
    { id: '6-pi-b', month: 6, type: 'pi', name: '모란피2', img: '6_pi_b.png' },
    // 7월 (홍싸리)
    { id: '7-yeol', month: 7, type: 'yeol', name: '홍싸리', img: '7_yeol.png' },
    { id: '7-tti-hong', month: 7, type: 'tti', name: '홍싸리홍단', img: '7_tti_hong.png', isHongdan: true },
    { id: '7-pi-a', month: 7, type: 'pi', name: '홍싸리피1', img: '7_pi_a.png' },
    { id: '7-pi-b', month: 7, type: 'pi', name: '홍싸리피2', img: '7_pi_b.png' },
    // 8월 (공산)
    { id: '8-gwang', month: 8, type: 'gwang', name: '공산광', img: '8_gwang.png' },
    { id: '8-yeol', month: 8, type: 'yeol', name: '공산', img: '8_yeol.png', isGodori: true },
    { id: '8-pi-a', month: 8, type: 'pi', name: '공산피1', img: '8_pi_a.png' },
    { id: '8-pi-b', month: 8, type: 'pi', name: '공산피2', img: '8_pi_b.png' },
    // 9월 (국진)
    { id: '9-yeol', month: 9, type: 'yeol', name: '국진', img: '9_yeol.png', isSsangpi: true },
    { id: '9-tti-cheong', month: 9, type: 'tti', name: '국진청단', img: '9_tti_cheong.png', isCheongdan: true },
    { id: '9-pi-a', month: 9, type: 'pi', name: '국진피1', img: '9_pi_a.png' },
    { id: '9-pi-b', month: 9, type: 'pi', name: '국진피2', img: '9_pi_b.png' },
    // 10월 (단풍)
    { id: '10-yeol', month: 10, type: 'yeol', name: '단풍', img: '10_yeol.png' },
    { id: '10-tti-cheong', month: 10, type: 'tti', name: '단풍청단', img: '10_tti_cheong.png', isCheongdan: true },
    { id: '10-pi-a', month: 10, type: 'pi', name: '단풍피1', img: '10_pi_a.png' },
    { id: '10-pi-b', month: 10, type: 'pi', name: '단풍피2', img: '10_pi_b.png' },
    // 11월 (오동)
    { id: '11-gwang', month: 11, type: 'gwang', name: '오동광', img: '11_gwang.png', isSsangpi: true },
    { id: '11-pi-a', month: 11, type: 'pi', name: '오동피1', img: '11_pi_a.png' },
    { id: '11-pi-b', month: 11, type: 'pi', name: '오동피2', img: '11_pi_b.png' },
    { id: '11-pi-c', month: 11, type: 'pi', name: '오동피3', img: '11_pi_c.png' },
    // 12월 (비)
    { id: '12-gwang', month: 12, type: 'gwang', name: '비광', img: '12_gwang.png' },
    { id: '12-yeol', month: 12, type: 'yeol', name: '비', img: '12_yeol.png' },
    { id: '12-tti', month: 12, type: 'tti', name: '비띠', img: '12_tti.png' },
    { id: '12-pi', month: 12, type: 'pi', name: '비피', img: '12_pi.png', isSsangpi: true },
];

// DOM elements (assigned once in initializeDomElements)
let messageBox;
let playerHandDiv;
let opponentHandDiv;
let fieldDiv;
let deckDiv;
let playerCapturedDiv;
let opponentCapturedDiv;
let playerCapturedDisplayDiv;
let opponentCapturedDisplayDiv;
let drawnCardStageDiv;
let goBtn;
let stopBtn;

let playerGwangCardsDiv;
let playerYeolCardsDiv;
let playerTtiCardsDiv;
let playerPiCardsDiv;

let opponentGwangCardsDiv;
let opponentYeolCardsDiv;
let opponentTtiCardsDiv;
let opponentPiCardsDiv;

// Utility functions
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function renderCard(card, targetDiv, clickHandler = null) {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    cardElement.dataset.cardId = card.id;

    if (card.img) {
        cardElement.style.setProperty('--card-image', `url('./images/${card.img}')`);
    } else {
        cardElement.textContent = card.name; // Display name if no image
        cardElement.style.backgroundColor = '#888'; // A default background for text cards
        cardElement.style.color = '#fff';
        cardElement.style.fontSize = '0.7em';
        cardElement.style.padding = '2px';
        cardElement.style.textAlign = 'center';
        cardElement.style.lineHeight = '1.2';
    }

    if (clickHandler) {
        cardElement.addEventListener('click', clickHandler);
    }
    targetDiv.appendChild(cardElement);
}

function updateDisplay() {
    // Clear existing cards
    playerHandDiv.innerHTML = '';
    opponentHandDiv.innerHTML = ''; // Opponent cards are always face down for now
    fieldDiv.innerHTML = '';
    playerCapturedDisplayDiv.innerHTML = ''; // Clear captured display
    opponentCapturedDisplayDiv.innerHTML = ''; // Clear captured display

    // Render player hand
    const fieldMonths = new Set(field.map(card => card.month)); // Get months of cards on the field
    playerHand.forEach(card => {
        const clickHandler = () => selectPlayerCard(card);
        const isSelected = selectedPlayerCard && selectedPlayerCard.id === card.id;
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');
        cardDiv.dataset.cardId = card.id;
        if (isSelected) cardDiv.classList.add('selected');

        // Add hint for matching cards
        if (fieldMonths.has(card.month)) {
            cardDiv.classList.add('match-hint');
        }


        if (card.img) {
            cardDiv.style.setProperty('--card-image', `url('./images/${card.img}')`);
        } else {
            cardDiv.textContent = card.name;
            cardDiv.style.backgroundColor = '#888';
            cardDiv.style.color = '#fff';
            cardDiv.style.fontSize = '0.7em';
            cardDiv.style.padding = '2px';
            cardDiv.style.textAlign = 'center';
            cardDiv.style.lineHeight = '1.2';
        }
        cardDiv.addEventListener('click', clickHandler);
        playerHandDiv.appendChild(cardDiv);
    });

    // Render opponent hand (face down)
    opponentHand.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card', 'back');
        opponentHandDiv.appendChild(cardElement);
    });

    // Render field
    field.forEach(card => {
        renderCard(card, fieldDiv); // No click handler needed for field cards
    });

    // Render captured cards
    // Clear categorized divs
    playerGwangCardsDiv.innerHTML = '';
    playerYeolCardsDiv.innerHTML = '';
    playerTtiCardsDiv.innerHTML = '';
    playerPiCardsDiv.innerHTML = '';
    opponentGwangCardsDiv.innerHTML = '';
    opponentYeolCardsDiv.innerHTML = '';
    opponentTtiCardsDiv.innerHTML = '';
    opponentPiCardsDiv.innerHTML = '';

    // Filter and render player captured cards
    playerCaptured.forEach(card => {
        if (card.type === 'gwang') renderCard(card, playerGwangCardsDiv);
        else if (card.type === 'yeol') renderCard(card, playerYeolCardsDiv);
        else if (card.type === 'tti') renderCard(card, playerTtiCardsDiv);
        else if (card.type === 'pi' || card.isSsangpi) renderCard(card, playerPiCardsDiv);
    });

    // Filter and render opponent captured cards
    opponentCaptured.forEach(card => {
        if (card.type === 'gwang') renderCard(card, opponentGwangCardsDiv);
        else if (card.type === 'yeol') renderCard(card, opponentYeolCardsDiv);
        else if (card.type === 'tti') renderCard(card, opponentTtiCardsDiv);
        else if (card.type === 'pi' || card.isSsangpi) renderCard(card, opponentPiCardsDiv);
    });

    // Update scores
    document.querySelector('#player-captured .score-summary .captured-gwang').textContent = `광: ${playerScore.gwang}`;
    document.querySelector('#player-captured .score-summary .captured-tti').textContent = `띠: ${playerScore.tti}`;
    document.querySelector('#player-captured .score-summary .captured-pi').textContent = `피: ${playerScore.pi}`;
    document.querySelector('#player-captured .score-summary .captured-yeol').textContent = `열: ${playerScore.yeol}`;

    document.querySelector('#opponent-captured .score-summary .captured-gwang').textContent = `광: ${opponentScore.gwang}`;
    document.querySelector('#opponent-captured .score-summary .captured-tti').textContent = `띠: ${opponentScore.tti}`;
    document.querySelector('#opponent-captured .score-summary .captured-pi').textContent = `피: ${opponentScore.pi}`;
    document.querySelector('#opponent-captured .score-summary .captured-yeol').textContent = `열: ${opponentScore.yeol}`;

    // Deck visibility
    deckDiv.style.display = deck.length > 0 ? 'block' : 'none';
}

function updateMessage(msg) {
    messageBox.textContent = msg;
}

// Game logic
function startGame() {
    if (activeTimeout) clearTimeout(activeTimeout); // Clear any pending game logic

    deck = [...hwatuCards];
    shuffle(deck);

    playerHand = [];
    opponentHand = [];
    field = [];
    playerCaptured = [];
    opponentCaptured = [];
    playerScore = { gwang: 0, yeol: 0, tti: 0, pi: 0, total: 0, goCount: 0, yaks: [], previousYaks: [] };
    opponentScore = { gwang: 0, yeol: 0, tti: 0, pi: 0, total: 0, goCount: 0, yaks: [], previousYaks: [] };
    turn = 0; // Player starts

    // Deal cards (10 for each player, 8 on field)
    for (let i = 0; i < 10; i++) {
        playerHand.push(deck.pop());
        opponentHand.push(deck.pop());
    }
    for (let i = 0; i < 8; i++) {
        field.push(deck.pop());
    }

    updateDisplay();
    updateMessage("게임 시작! 당신의 턴입니다. 손에서 낼 패를 선택하세요.");
}

function selectPlayerCard(card) {
    if (turn !== 0 || selectedPlayerCard) return; // Not player's turn or a card is already being processed

    selectedPlayerCard = card;

    // Remove card from player's hand
    playerHand = playerHand.filter(c => c.id !== card.id);

    const matchingCards = field.filter(fCard => fCard.month === card.month);

    if (matchingCards.length === 0) {
        // No match, place card on field
        field.push(card);
        updateMessage(`낼 패가 없어 ${card.name}을(를) 바닥에 냈습니다.`);
    } else {
        // For simplicity, auto-capture the first match
        const match = matchingCards[0];
        captureCards(playerCaptured, [card, match]);
        field = field.filter(c => c.id !== match.id);
        updateMessage(`${card.name}으로 ${match.name}을(를) 잡았습니다.`);
    }

    // Short delay to show the action, then process the rest of the turn
    activeTimeout = setTimeout(() => processTurn(playerHand, playerCaptured, playerScore, 0), 500);
}

// This function is no longer needed as the process is automated
// function selectFieldCard(card) { ... }

function aiDecidesGoOrStop(opponentScore, playerScore, deck) {
    const aiScore = opponentScore.total;
    // High score? Stop.
    if (aiScore >= 7) return false;
    // Player is about to win? Stop.
    if (playerScore.total > 0) return false;
    // Deck is almost empty? Stop.
    if (deck.length < 10) return false;
    // Score is low, risk it. Go.
    if (aiScore <= 4) return true;
    // Default to stopping
    return false;
}

function processTurn(currentHand, currentCaptured, currentScore, turnOwner) {
    if (deck.length === 0) {
        updateMessage("덱이 비었습니다! 게임 종료.");
        endGame();
        return;
    }

    const drawnCard = deck.pop();
    updateMessage(`덱에서 ${drawnCard.name}을(를) 뒤집었습니다.`);

    // --- Animation Step 1: Show the drawn card in the staging area ---
    drawnCardStageDiv.innerHTML = ''; // Clear previous card
    const drawnCardElement = document.createElement('div');
    drawnCardElement.classList.add('card', 'highlight');
    if (drawnCard.img) {
        drawnCardElement.style.setProperty('--card-image', `url('./images/${drawnCard.img}')`);
    } else {
        drawnCardElement.textContent = drawnCard.name;
    }
    const label = document.createElement('div');
    label.classList.add('drawn-card-label');
    label.textContent = "뒤집힌 패";
    drawnCardStageDiv.appendChild(label); // Add label to the stage
    drawnCardStageDiv.appendChild(drawnCardElement); // Add card to the stage

    // --- Animation Step 2: After a delay, process the card ---
    activeTimeout = setTimeout(() => {
        drawnCardStageDiv.innerHTML = ''; // Clear the stage

        const matchingFieldCards = field.filter(fCard => fCard.month === drawnCard.month);

        if (matchingFieldCards.length === 0) {
            field.push(drawnCard);
        } else {
            const match = matchingFieldCards[0];
            captureCards(currentCaptured, [drawnCard, match]);
            field = field.filter(c => c.id !== match.id);
        }

        const { total, yaks } = updateScore(currentScore, currentCaptured);
        currentScore.total = total;
        currentScore.yaks = yaks;

        const newYaks = currentScore.yaks.filter(yak => !currentScore.previousYaks.includes(yak));
        if (newYaks.length > 0) {
            updateMessage(`새로운 족보: ${newYaks.join(', ')}!`);
        }
        currentScore.previousYaks = [...currentScore.yaks];

        updateDisplay();
        
        // Check for Go/Stop
        if (turnOwner === 0) { // Player's turn
            if (currentScore.total >= 3) {
                goBtn.classList.remove('hidden');
                stopBtn.classList.remove('hidden');
                updateMessage("3점 이상입니다! '고' 또는 '스톱'을 선택하세요.");
                return; 
            }
        } else { // AI's turn
            if (currentScore.total >= 3) {
                if (aiDecidesGoOrStop(currentScore, playerScore, deck)) {
                    currentScore.goCount++;
                    updateMessage(`상대방이 ${currentScore.goCount}고를 선언했습니다!`);
                    turn = (turn + 1) % 2; // Switch to player's turn
                    nextTurn();
                } else {
                    updateMessage(`상대방이 ${currentScore.total}점으로 '스톱'을 선언했습니다!`);
                    activeTimeout = setTimeout(endGame, 1000); // Store this timeout
                }
                return; // Decision made, stop further processing in this turn
            }
        }

        // Check if hands are empty, which ends the game
        if (playerHand.length === 0 || opponentHand.length === 0) {
            updateMessage("한쪽의 패가 모두 소진되어 게임을 종료합니다.");
            activeTimeout = setTimeout(endGame, 1000); // Store this timeout
            return;
        }

        // Switch turn
        turn = (turn + 1) % 2;
        nextTurn();

    }, 1000); // 1 second delay for the animation
}




function captureCards(targetCapturedArray, cardsToCapture) {
    captureCards.forEach(card => targetCapturedArray.push(card));
}

function updateScore(scoreObj, capturedCardsArray) {
    // Reset counts for calculation
    let piCount = 0;
    const gwangCards = [];
    const ttiCards = [];
    const yeolCards = [];
    const godoriCards = [];
    
    capturedCardsArray.forEach(card => {
        if (card.isGodori) godoriCards.push(card);
        if (card.isSsangpi) piCount += 2;
        else if (card.type === 'pi') piCount++;
        else if (card.type === 'gwang') gwangCards.push(card);
        else if (card.type === 'tti') ttiCards.push(card);
        else if (card.type === 'yeol') yeolCards.push(card);
    });

    scoreObj.gwang = gwangCards.length;
    scoreObj.yeol = yeolCards.length;
    scoreObj.tti = ttiCards.length;
    scoreObj.pi = piCount;

    let totalScore = 0;
    const yaks = [];

    // 광(Gwang) 점수
    const biGwang = gwangCards.find(c => c.id === '12-gwang');
    if (scoreObj.gwang === 5) {
        totalScore += 15; yaks.push("5광 (15점)");
    } else if (scoreObj.gwang === 4) {
        totalScore += 4; yaks.push("4광 (4점)");
    } else if (scoreObj.gwang === 3) {
        if (biGwang) { totalScore += 2; yaks.push("비삼광 (2점)"); }
        else { totalScore += 3; yaks.push("3광 (3점)"); }
    }

    // 띠(Tti) 점수
    const hongdanCount = ttiCards.filter(c => c.isHongdan).length;
    const cheongdanCount = ttiCards.filter(c => c.isCheongdan).length;
    const chodanCount = ttiCards.filter(c => c.isChodan).length;

    if (hongdanCount === 3) { totalScore += 3; yaks.push("홍단 (3점)"); }
    if (cheongdanCount === 3) { totalScore += 3; yaks.push("청단 (3점)"); }
    if (chodanCount === 3) { totalScore += 3; yaks.push("초단 (3점)"); }
    if (scoreObj.tti >= 5) {
        const ttiScore = scoreObj.tti - 4;
        totalScore += ttiScore;
        yaks.push(`띠 ${ttiScore}점`);
    }
    
    // 열(Yeol) 점수
    if (godoriCards.length === 3) {
        totalScore += 5; yaks.push("고도리 (5점)");
    }
    else if (scoreObj.yeol >= 5) {
        const yeolScore = scoreObj.yeol - 4;
        totalScore += yeolScore;
        yaks.push(`열 ${yeolScore}점`);
    }

    // 피(Pi) 점수
    if (scoreObj.pi >= 10) {
        const piScore = scoreObj.pi - 9;
        totalScore += piScore;
        yaks.push(`피 ${piScore}점`);
    }

    return { total: totalScore, yaks: yaks };
}



function nextTurn() {
    if (turn === 1) {
        updateMessage("상대방 턴입니다...");
        playerHandDiv.style.pointerEvents = 'none'; // AI 턴 동안 플레이어 클릭 방지
        activeTimeout = setTimeout(opponentTurn, 1500); 
    } else {
        updateMessage("당신의 턴입니다. 손에서 낼 패를 선택하세요.");
        playerHandDiv.style.pointerEvents = 'auto'; // 플레이어 턴에 다시 클릭 활성화
        selectedPlayerCard = null; 
    }
}

function opponentTurn() {
    let cardToPlay = null;
    let matchingFieldCard = null;

    // 간단한 AI: 짝이 맞는 첫 번째 카드를 찾는다
    for (const handCard of opponentHand) {
        const match = field.find(fCard => fCard.month === handCard.month);
        if (match) {
            cardToPlay = handCard;
            matchingFieldCard = match;
            break;
        }
    }

    // 짝이 없으면 첫 카드를 낸다
    if (!cardToPlay && opponentHand.length > 0) {
        cardToPlay = opponentHand[0];
    }

    if (cardToPlay) {
        opponentHand = opponentHand.filter(c => c.id !== cardToPlay.id);
        if (matchingFieldCard) {
            captureCards(opponentCaptured, [cardToPlay, matchingFieldCard]);
            field = field.filter(c => c.id !== matchingFieldCard.id);
            updateMessage(`상대방이 ${cardToPlay.name}과(와) ${matchingFieldCard.name}을(를) 잡았습니다.`);
        } else {
            field.push(cardToPlay);
            updateMessage(`상대방이 ${cardToPlay.name}을(를) 바닥에 냈습니다.`);
        }
    }

    // 턴의 나머지 과정(덱 뒤집기 등)을 공통 함수로 처리
    activeTimeout = setTimeout(() => processTurn(opponentHand, opponentCaptured, opponentScore, 1), 500);
}


function endGame() {
    goBtn.classList.add('hidden');
    stopBtn.classList.add('hidden');
    
    let finalPlayerScore = playerScore.total;
    let finalOpponentScore = opponentScore.total;

    if (playerScore.goCount > 0) {
        if (playerScore.goCount >= 3) {
            finalPlayerScore *= 2;
        } else {
            finalPlayerScore += playerScore.goCount;
        }
    }
    
    if (opponentScore.goCount > 0) {
        if (opponentScore.goCount >= 3) {
            finalOpponentScore *= 2;
        } else {
            finalOpponentScore += opponentScore.goCount;
        }
    }

    if (finalPlayerScore > finalOpponentScore) {
        updateMessage(`게임 종료! 플레이어 승리! (${finalPlayerScore}점 vs ${finalOpponentScore}점)`);
    } else if (finalOpponentScore > finalPlayerScore) {
        updateMessage(`게임 종료! 상대방 승리! (${finalPlayerScore}점 vs ${finalOpponentScore}점)`);
    } else {
        updateMessage(`게임 종료! 무승부! (${finalPlayerScore}점 vs ${finalOpponentScore}점)`);
    }
}

// Event Listeners
function handleGoClick() {
    playerScore.goCount++;
    updateMessage(`고를 선택했습니다! 현재 ${playerScore.goCount}고. 계속 진행합니다.`);
    goBtn.classList.add('hidden');
    stopBtn.classList.add('hidden');
    
    // Switch turn and continue
    turn = 1;
    nextTurn();
}

function handleStopClick() {
    updateMessage("스톱을 선택했습니다! 게임이 종료됩니다.");
    endGame();
}

function initializeDomElements() {
    // Assign DOM elements for buttons and attach listeners once
    messageBox = document.getElementById('message-box');
    playerHandDiv = document.getElementById('player-hand');
    opponentHandDiv = document.getElementById('opponent-hand');
    fieldDiv = document.getElementById('field');
    deckDiv = document.getElementById('deck');
    playerCapturedDiv = document.getElementById('player-captured');
    opponentCapturedDiv = document.getElementById('opponent-captured');
    playerCapturedDisplayDiv = document.getElementById('player-captured-display');
    opponentCapturedDisplayDiv = document.getElementById('opponent-captured-display');
    drawnCardStageDiv = document.getElementById('drawn-card-stage');
    goBtn = document.getElementById('go-btn');
    stopBtn = document.getElementById('stop-btn');

    playerGwangCardsDiv = document.getElementById('player-gwang-cards');
    playerYeolCardsDiv = document.getElementById('player-yeol-cards');
    playerTtiCardsDiv = document.getElementById('player-tti-cards');
    playerPiCardsDiv = document.getElementById('player-pi-cards');

    opponentGwangCardsDiv = document.getElementById('opponent-gwang-cards');
    opponentYeolCardsDiv = document.getElementById('opponent-yeol-cards');
    opponentTtiCardsDiv = document.getElementById('opponent-tti-cards');
    opponentPiCardsDiv = document.getElementById('opponent-pi-cards');

    if (goBtn) goBtn.addEventListener('click', handleGoClick);
    if (stopBtn) stopBtn.addEventListener('click', handleStopClick);
}

// Initialize game on load
document.addEventListener('DOMContentLoaded', () => {
    initializeDomElements(); // Initialize all DOM elements
    startGame(); // Call startGame directly
});