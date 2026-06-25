// Flip 7 Digital Game Engine

// Sound effects simulation (using Web Audio API to play cool synth beeps for card flips, bust, stay, and win)
const AudioFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },
  playFlip() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  },
  playBust() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  },
  playStay() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.setValueAtTime(880, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  },
  playWin() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(0.15, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.3);
    });
  }
};

// Deck Creator Class
class Deck {
  constructor() {
    this.cards = [];
    this.reset();
  }

  reset() {
    this.cards = [];
    
    // 1. Number Cards (0-12) Pyramid
    // 0: 1 card, 1: 1 card, 2: 2 cards, 3: 3 cards, etc.
    for (let val = 0; val <= 12; val++) {
      const count = val === 0 ? 1 : val;
      for (let i = 0; i < count; i++) {
        this.cards.push({
          id: `num-${val}-${i}`,
          type: 'number',
          value: val,
          display: val.toString(),
          label: this.numberToText(val),
          colorClass: val === 7 ? 'text-tertiary-container' : 'text-primary-container',
          borderClass: val === 7 ? 'border-tertiary-container' : 'border-primary'
        });
      }
    }

    // 2. Multiplier Cards
    // x2: 3 cards, x3: 1 card
    for (let i = 0; i < 3; i++) {
      this.cards.push({
        id: `mult-2-${i}`,
        type: 'multiplier',
        value: 2,
        display: 'x2',
        label: 'DOUBLE',
        colorClass: 'text-secondary',
        borderClass: 'border-on-secondary-container'
      });
    }
    this.cards.push({
      id: `mult-3-0`,
      type: 'multiplier',
      value: 3,
      display: 'x3',
      label: 'TRIPLE',
      colorClass: 'text-secondary font-bold',
      borderClass: 'border-on-secondary-container'
    });

    // 3. Add-on Cards
    // +2: 2 cards, +4: 2 cards, +6: 1 card
    for (let i = 0; i < 2; i++) {
      this.cards.push({
        id: `addon-2-${i}`,
        type: 'addon',
        value: 2,
        display: '+2',
        label: 'BONUS TWO',
        colorClass: 'text-secondary',
        borderClass: 'border-on-secondary-container'
      });
      this.cards.push({
        id: `addon-4-${i}`,
        type: 'addon',
        value: 4,
        display: '+4',
        label: 'BONUS FOUR',
        colorClass: 'text-secondary',
        borderClass: 'border-on-secondary-container'
      });
    }
    this.cards.push({
      id: `addon-6-0`,
      type: 'addon',
      value: 6,
      display: '+6',
      label: 'BONUS SIX',
      colorClass: 'text-secondary',
      borderClass: 'border-on-secondary-container'
    });

    // 4. Action Cards
    // Second Chance: 2, Freeze: 2, Flip Three: 2
    for (let i = 0; i < 2; i++) {
      this.cards.push({
        id: `action-sc-${i}`,
        type: 'action',
        actionType: 'second-chance',
        display: '🛡️',
        label: 'SECOND CHANCE',
        colorClass: 'text-tertiary',
        borderClass: 'border-tertiary'
      });
      this.cards.push({
        id: `action-fz-${i}`,
        type: 'action',
        actionType: 'freeze',
        display: '❄️',
        label: 'FREEZE',
        colorClass: 'text-action-blue',
        borderClass: 'border-action-blue'
      });
      this.cards.push({
        id: `action-f3-${i}`,
        type: 'action',
        actionType: 'flip-three',
        display: '⚡',
        label: 'FLIP THREE',
        colorClass: 'text-action-green',
        borderClass: 'border-action-green'
      });
    }

    this.shuffle();
  }

  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  draw() {
    if (this.cards.length === 0) {
      this.reset();
    }
    return this.cards.pop();
  }

  numberToText(n) {
    const words = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN", "ELEVEN", "TWELVE"];
    return words[n] || n.toString();
  }
}

// Game State Controller
const Game = {
  playerName: 'Player One',
  players: [], // { id, name, score, currentCards, state: 'playing'|'stay'|'busted', isBot, specials: [], secondChanceActive: bool }
  deck: new Deck(),
  currentTurnIndex: 0,
  roundNum: 1,
  poolPoints: 0,
  matchHistory: [],
  activeSpecialCard: null, // Card currently selected for use
  isGameActive: false,
  logLines: [],

  initGame(name) {
    this.playerName = name || 'Player One';
    this.isGameActive = true;
    this.roundNum = 1;
    this.deck = new Deck();
    
    // Create standard match players: Player + 3 Bots
    this.players = [
      {
        id: 'player',
        name: this.playerName,
        score: 0,
        currentCards: [],
        state: 'playing',
        isBot: false,
        specials: [],
        secondChanceActive: false
      },
      {
        id: 'bot-jd',
        name: 'Jane Doe',
        score: 0,
        currentCards: [],
        state: 'playing',
        isBot: true,
        specials: [],
        secondChanceActive: false,
        avatarInitials: 'JD',
        avatarBg: 'bg-secondary-container text-on-secondary-container'
      },
      {
        id: 'bot-mr',
        name: 'Mike Ross',
        score: 0,
        currentCards: [],
        state: 'playing',
        isBot: true,
        specials: [],
        secondChanceActive: false,
        avatarInitials: 'MR',
        avatarBg: 'bg-tertiary-container text-on-tertiary-container'
      },
      {
        id: 'bot-sc',
        name: 'Sarah Connor',
        score: 0,
        currentCards: [],
        state: 'playing',
        isBot: true,
        specials: [],
        secondChanceActive: false,
        avatarInitials: 'SC',
        avatarBg: 'bg-primary-container text-on-primary-container'
      }
    ];

    this.logLines = [];
    this.addLog(`🎮 Match started! Room: Alpha-9. Target score: 200 pts.`);
    this.startRound();
  },

  startRound() {
    this.deck.reset();
    this.poolPoints = 0;
    this.currentTurnIndex = 0;
    
    // Reset player active round status
    this.players.forEach(p => {
      p.currentCards = [];
      p.state = 'playing';
      p.secondChanceActive = false;
      // Keep their specials from last round (action cards carried over), max 2 specials in inventory
    });

    this.addLog(`🔄 Round ${this.roundNum} begins! Dealing starting cards...`);

    // Deal 1 starting card face up to each player
    this.players.forEach(p => {
      const card = this.deck.draw();
      this.addCardToPlayer(p, card, true);
    });

    this.updateUI();
    this.playTurn();
  },

  addCardToPlayer(player, card, isInitial = false) {
    if (card.type === 'action') {
      // Second chance gets applied immediately as a shield
      if (card.actionType === 'second-chance') {
        player.secondChanceActive = true;
        player.currentCards.push(card);
        this.addLog(`🛡️ ${player.name} drew a Second Chance card! Protected from the next bust.`);
      } else {
        // Freeze and Flip Three go into Specials inventory (max 2 items)
        if (player.specials.length < 2) {
          player.specials.push(card);
          this.addLog(`⚡ ${player.name} obtained action card: ${card.label}.`);
        } else {
          this.addLog(`🎒 ${player.name}'s specials inventory is full. Discarded ${card.label}.`);
        }
      }
    } else {
      // It's a number, multiplier, or add-on card
      if (card.type === 'number') {
        // Check for bust
        const alreadyHasNum = player.currentCards.some(c => c.type === 'number' && c.value === card.value);
        if (alreadyHasNum) {
          if (player.secondChanceActive) {
            player.secondChanceActive = false;
            // Remove the second chance card from currentCards visually
            player.currentCards = player.currentCards.filter(c => c.actionType !== 'second-chance');
            this.addLog(`🛡️ ${player.name} flipped duplicate ${card.value}, but Second Chance shield SAVED them!`);
          } else {
            // Bust!
            player.state = 'busted';
            player.currentCards.push(card);
            this.addLog(`💥 ${player.name} flipped duplicate ${card.value} and BUSTED!`);
            if (player.id === 'player') AudioFX.playBust();
            return;
          }
        } else {
          player.currentCards.push(card);
          this.addLog(`🃏 ${player.name} flipped standard card: ${card.value}.`);
          if (player.id === 'player' && !isInitial) AudioFX.playFlip();

          // Check for Flip 7 Bonus!
          const uniqueNumsCount = new Set(player.currentCards.filter(c => c.type === 'number').map(c => c.value)).size;
          if (uniqueNumsCount === 7) {
            player.state = 'stay';
            player.hasFlip7Bonus = true;
            this.addLog(`🎉 FLIP 7! ${player.name} collected 7 unique numbers! +15 Bonus points! Round ends immediately!`);
            AudioFX.playWin();
            this.endRound();
            return;
          }
        }
      } else {
        // Modifiers: multiplier or add-on
        player.currentCards.push(card);
        this.addLog(`🌟 ${player.name} flipped modifier card: ${card.display} (${card.label}).`);
        if (player.id === 'player' && !isInitial) AudioFX.playFlip();
      }
    }
  },

  playTurn() {
    if (this.checkRoundEnd()) {
      this.endRound();
      return;
    }

    const currentPlayer = this.players[this.currentTurnIndex];

    if (currentPlayer.state !== 'playing') {
      this.nextTurn();
      return;
    }

    if (currentPlayer.isBot) {
      // Simulate Bot Turn
      this.updateActiveTurnIndicator();
      setTimeout(() => {
        this.executeBotTurn(currentPlayer);
      }, 1200);
    } else {
      // Human Turn
      this.updateActiveTurnIndicator();
      this.enableControls();
    }
  },

  nextTurn() {
    this.currentTurnIndex = (this.currentTurnIndex + 1) % this.players.length;
    this.playTurn();
  },

  executeBotTurn(bot) {
    if (bot.state !== 'playing') {
      this.nextTurn();
      return;
    }

    // Bot decision tree
    const stats = this.getPlayerRoundStats(bot);
    const scoreSum = stats.numberSum;
    const cardsCount = bot.currentCards.length;

    // 1. Bot checks if it has action cards to use
    if (bot.specials.length > 0) {
      const activeSpecial = bot.specials[0];
      
      // Decision: Use Freeze on the leading player if their round sum is high
      if (activeSpecial.actionType === 'freeze') {
        const leadPlayer = this.players.find(p => p.id === 'player' && p.state === 'playing' && this.getPlayerRoundStats(p).numberSum >= 12);
        if (leadPlayer) {
          bot.specials.shift(); // consume
          leadPlayer.state = 'stay';
          this.addLog(`❄️ ${bot.name} used FREEZE on ${leadPlayer.name}! They must Stay.`);
          this.updateUI();
          setTimeout(() => this.executeBotDecision(bot, scoreSum, cardsCount), 1000);
          return;
        }
      } 
      // Decision: Use Flip Three on another player who has many cards but no shield
      else if (activeSpecial.actionType === 'flip-three') {
        const target = this.players.find(p => p.state === 'playing' && p.id !== bot.id && !p.secondChanceActive && this.getPlayerRoundStats(p).numberSum >= 8);
        if (target) {
          bot.specials.shift(); // consume
          this.addLog(`⚡ ${bot.name} used FLIP THREE on ${target.name}!`);
          this.applyFlipThree(target);
          this.updateUI();
          setTimeout(() => this.nextTurn(), 2000);
          return;
        }
      }
    }

    this.executeBotDecision(bot, scoreSum, cardsCount);
  },

  executeBotDecision(bot, scoreSum, cardsCount) {
    // 2. Basic Hit/Stay threshold:
    // If sum is < 13, almost always Hit.
    // If sum is 13 or 14, Hit with 50% chance.
    // If sum >= 15, Stay.
    // If Second Chance is active, Hit with higher confidence.
    let hitProbability = 0;
    if (scoreSum < 12) {
      hitProbability = 0.95;
    } else if (scoreSum < 15) {
      hitProbability = bot.secondChanceActive ? 0.8 : 0.45;
    } else {
      hitProbability = bot.secondChanceActive ? 0.4 : 0.05;
    }

    if (Math.random() < hitProbability) {
      // Hit!
      const card = this.deck.draw();
      this.addCardToPlayer(bot, card);
      this.updateUI();
      
      if (bot.state === 'playing') {
        // Can roll another action if they want, but usually pass turn after draw
        setTimeout(() => this.nextTurn(), 1000);
      } else {
        // Busted or got Flip 7, handle accordingly
        setTimeout(() => this.nextTurn(), 1000);
      }
    } else {
      // Stay
      bot.state = 'stay';
      this.addLog(`✋ ${bot.name} chose to STAY.`);
      this.updateUI();
      setTimeout(() => this.nextTurn(), 800);
    }
  },

  applyFlipThree(target) {
    this.addLog(`⏳ ${target.name} must now flip 3 cards!`);
    let flips = 0;

    const performFlip = () => {
      if (target.state !== 'playing' || flips >= 3) {
        if (target.state === 'playing') {
          this.addLog(`✅ ${target.name} survived Flip Three!`);
        }
        return;
      }
      flips++;
      const card = this.deck.draw();
      this.addCardToPlayer(target, card);
      this.updateUI();

      if (target.state === 'playing') {
        setTimeout(performFlip, 800);
      }
    };

    setTimeout(performFlip, 800);
  },

  // UI Event Handlers
  playerHit() {
    this.disableControls();
    const card = this.deck.draw();
    const p = this.players[0]; // Player One
    this.addCardToPlayer(p, card);
    this.updateUI();

    if (p.state === 'playing') {
      setTimeout(() => this.nextTurn(), 1000);
    } else {
      setTimeout(() => this.nextTurn(), 1000);
    }
  },

  playerStay() {
    this.disableControls();
    const p = this.players[0];
    p.state = 'stay';
    this.addLog(`✋ You chose to STAY.`);
    AudioFX.playStay();
    this.updateUI();
    setTimeout(() => this.nextTurn(), 800);
  },

  usePlayerSpecial(specialIndex, targetPlayerId) {
    const p = this.players[0];
    const card = p.specials[specialIndex];
    if (!card) return;

    if (card.actionType === 'freeze') {
      const target = this.players.find(pl => pl.id === targetPlayerId);
      if (target && target.state === 'playing') {
        p.specials.splice(specialIndex, 1);
        target.state = 'stay';
        this.addLog(`❄️ You used FREEZE on ${target.name}! They must Stay.`);
        this.updateUI();
      }
    } else if (card.actionType === 'flip-three') {
      const target = this.players.find(pl => pl.id === targetPlayerId);
      if (target && target.state === 'playing') {
        p.specials.splice(specialIndex, 1);
        this.addLog(`⚡ You used FLIP THREE on ${target.name}!`);
        this.applyFlipThree(target);
        this.updateUI();
      }
    }
    
    // Clear selection
    this.activeSpecialCard = null;
    document.querySelectorAll('.special-btn').forEach(btn => btn.classList.remove('ring-4', 'ring-secondary'));
    this.hideTargetSelector();
  },

  checkRoundEnd() {
    // Round ends when all players have stayed or busted
    return this.players.every(p => p.state !== 'playing');
  },

  endRound() {
    this.addLog(`🏁 Round ended! Calculating scores...`);
    
    const roundWinners = [];
    let maxRoundScore = -1;

    // Calculate scores for everyone
    this.players.forEach(p => {
      const stats = this.getPlayerRoundStats(p);
      let roundScore = 0;
      
      if (p.state !== 'busted') {
        roundScore = (stats.numberSum + stats.addOnSum) * stats.multiplierTotal;
        if (p.hasFlip7Bonus) {
          roundScore += 15;
          p.hasFlip7Bonus = false; // reset
        }
      } else {
        roundScore = 0;
      }

      p.roundScore = roundScore;
      p.score += roundScore;
      this.addLog(`📊 ${p.name} round score: ${roundScore} (Total: ${p.score})`);

      if (roundScore > maxRoundScore) {
        maxRoundScore = roundScore;
      }
    });

    // Find winners of this round
    this.players.forEach(p => {
      if (p.roundScore === maxRoundScore && maxRoundScore > 0) {
        roundWinners.push(p);
      }
    });

    // Update match history
    const historyItem = {
      round: this.roundNum,
      scores: this.players.map(p => ({ name: p.name, roundScore: p.roundScore, totalScore: p.score })),
      winner: roundWinners.map(w => w.name).join(', ') || 'No one (All busted)'
    };
    this.matchHistory.push(historyItem);

    // Render Round Summary Screen
    setTimeout(() => {
      this.showRoundSummary(roundWinners, maxRoundScore);
    }, 1500);
  },

  getPlayerRoundStats(player) {
    let numberSum = 0;
    let multiplierTotal = 1;
    let addOnSum = 0;
    let highestCardVal = 0;

    player.currentCards.forEach(c => {
      if (c.type === 'number') {
        numberSum += c.value;
        if (c.value > highestCardVal) {
          highestCardVal = c.value;
        }
      } else if (c.type === 'multiplier') {
        // Modifiers stack multiplicatively
        multiplierTotal *= c.value;
      } else if (c.type === 'addon') {
        addOnSum += c.value;
      }
    });

    return { numberSum, multiplierTotal, addOnSum, highestCardVal };
  },

  showRoundSummary(roundWinners, maxRoundScore) {
    // Setup the round summary layout
    const winnerNameEl = document.getElementById('summary-winner-name');
    const winnerScoreEl = document.getElementById('summary-winner-score');
    const winnerAvatarEl = document.getElementById('summary-winner-avatar');
    
    // Sort players by round score
    const sortedRoundPlayers = [...this.players].sort((a, b) => b.roundScore - a.roundScore);
    const roundWinner = sortedRoundPlayers[0] && sortedRoundPlayers[0].roundScore > 0 ? sortedRoundPlayers[0] : null;

    if (roundWinner) {
      winnerNameEl.textContent = roundWinner.name;
      winnerScoreEl.textContent = `Round Score: ${roundWinner.roundScore} pts (Total: ${roundWinner.score})`;
      
      // Update winner avatar or text
      if (roundWinner.id === 'player') {
        winnerAvatarEl.innerHTML = `<img class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI_CAKnefo83Vp26JERczzE2-L1NZ7GlMm-_Xt4KzAdgaupKVxdlVuNjlj3o3RnlTq8Sk9r0_WopAlYVdRZpiF4DjkAOpWleAUHtZeUrxYuFXrc_HoTUAhxy9_RzRIDyRtRV1yr06OR7ioLyWXrmShd1rtPETipfgj4enM1wCMUVRCEKTCHuD7mgFplIu9MTH2yEpKXZ56g3BTXS5cAgqm484dy7j3vjZPvbwXDeQnbb30uBDg3QqaFtmjM4_baE9cM2eKHKbUUhah"/>`;
      } else {
        winnerAvatarEl.innerHTML = `<div class="w-full h-full rounded-full flex items-center justify-center font-display text-4xl text-white ${roundWinner.avatarBg}">${roundWinner.avatarInitials}</div>`;
      }
    } else {
      winnerNameEl.textContent = 'NO ONE';
      winnerScoreEl.textContent = 'Everyone busted this round!';
      winnerAvatarEl.innerHTML = `<div class="w-full h-full rounded-full bg-surface-dim flex items-center justify-center font-display text-4xl text-on-surface">💀</div>`;
    }

    // Update Bento Grid Stats based on round stats
    // 1. Highest flip
    let maxCardVal = 0;
    this.players.forEach(p => {
      const stats = this.getPlayerRoundStats(p);
      if (stats.highestCardVal > maxCardVal) maxCardVal = stats.highestCardVal;
    });
    document.getElementById('stat-highest-card').textContent = maxCardVal > 0 ? maxCardVal : '-';

    // 2. MVP card
    const mvpCard = maxCardVal > 0 ? maxCardVal : 'N/A';
    document.getElementById('stat-mvp-val').textContent = mvpCard;

    // 3. Saved times (Second Chance saves)
    // Random decoration for stats in mockup
    document.getElementById('stat-saves').textContent = Math.floor(Math.random() * 2) + 1;

    // Determine if match is over (someone reached 200 points)
    const matchWinner = this.players.find(p => p.score >= 200);
    const summaryBtn = document.getElementById('summary-action-btn');
    if (matchWinner) {
      winnerNameEl.textContent = `${matchWinner.name} WINS THE MATCH!`;
      winnerScoreEl.textContent = `Final Score: ${matchWinner.score} pts!`;
      summaryBtn.innerHTML = `<span class="material-symbols-outlined">replay</span> PLAY NEW GAME`;
      summaryBtn.onclick = () => {
        this.initGame(this.playerName);
        this.switchView('table');
      };
      this.addLog(`🏆 MATCH OVER! ${matchWinner.name} reached 200 points first!`);
    } else {
      summaryBtn.innerHTML = `<span class="material-symbols-outlined">play_arrow</span> NEXT ROUND`;
      summaryBtn.onclick = () => {
        this.roundNum++;
        this.startRound();
        this.switchView('table');
      };
    }

    this.switchView('summary');
    this.triggerConfetti();
  },

  getPlayerRankings() {
    return [...this.players].sort((a, b) => b.score - a.score);
  },

  // View Switching Router
  switchView(viewId) {
    document.querySelectorAll('.view-pane').forEach(el => {
      el.classList.remove('active');
      el.classList.add('hidden');
    });

    const activeEl = document.getElementById(`view-${viewId}`);
    if (activeEl) {
      activeEl.classList.remove('hidden');
      activeEl.classList.add('active');
    }

    // Refresh contents on specific view loads
    if (viewId === 'leaderboard') {
      this.renderLeaderboardView();
    }
  },

  // Log UI updates
  addLog(msg) {
    this.logLines.push(msg);
    const logContainer = document.getElementById('game-logs');
    if (logContainer) {
      const line = document.createElement('div');
      line.className = 'py-1 text-sm border-b border-outline-variant/10 text-on-surface-variant/90';
      line.textContent = msg;
      logContainer.appendChild(line);
      logContainer.scrollTop = logContainer.scrollHeight;
    }
  },

  // Confetti triggering on success/win
  triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    
    const confettiColors = ['#006a61', '#9c4400', '#2eb5a7', '#fe8438', '#ff797a'];
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      confetti.style.animationDelay = `${Math.random() * 3}s`;
      confetti.style.width = `${Math.random() * 8 + 6}px`;
      confetti.style.height = confetti.style.width;
      container.appendChild(confetti);
    }
  },

  // UI Dynamic Builders
  updateUI() {
    this.renderPlayerHand();
    this.renderBotsSidebar();
    this.updateDashboard();
  },

  renderPlayerHand() {
    const container = document.getElementById('game-row');
    if (!container) return;
    container.innerHTML = '';

    const p = this.players[0]; // Player One
    
    // Check if player busted
    const bustWarning = document.getElementById('bust-warning');
    if (p.state === 'busted') {
      bustWarning.classList.remove('hidden');
    } else {
      bustWarning.classList.add('hidden');
    }

    p.currentCards.forEach((c, idx) => {
      const cardEl = document.createElement('div');
      
      // Determine card design/background based on type
      let cardStyleClass = 'game-card text-on-surface';
      if (c.type === 'multiplier') {
        cardStyleClass += ' border-secondary bg-secondary-fixed';
      } else if (c.type === 'addon') {
        cardStyleClass += ' border-secondary bg-secondary-fixed';
      } else if (c.type === 'action') {
        if (c.actionType === 'second-chance') {
          cardStyleClass += ' border-tertiary bg-tertiary-container/30';
        } else if (c.actionType === 'freeze') {
          cardStyleClass += ' border-action-blue bg-blue-100';
        } else {
          cardStyleClass += ' border-action-green bg-green-100';
        }
      }

      cardEl.className = `${cardStyleClass} animate-card`;
      cardEl.style.animationDelay = `${idx * 0.05}s`;
      
      cardEl.innerHTML = `
        <div class="card-notch-top"></div>
        <div class="card-inner-border"></div>
        <span class="font-display font-bold text-4xl md:text-6xl ${c.colorClass}">${c.display}</span>
        <div class="mt-auto mb-4 w-full px-4 text-center">
          <div class="h-px bg-outline-variant w-full mb-1 opacity-40"></div>
          <p class="font-label text-[10px] text-on-surface-variant tracking-[0.1em] uppercase">${c.label}</p>
        </div>
        <div class="card-notch-bottom"></div>
      `;
      container.appendChild(cardEl);
    });

    // Render usable specials in inventory
    const specialsContainer = document.getElementById('player-specials');
    if (specialsContainer) {
      specialsContainer.innerHTML = '';
      p.specials.forEach((c, idx) => {
        const item = document.createElement('div');
        item.className = 'special-btn w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-dashed border-outline flex items-center justify-center bg-surface hover:bg-surface-container-high transition-colors relative cursor-pointer group';
        item.innerHTML = `
          <span class="material-symbols-outlined text-outline group-hover:text-primary">${c.actionType === 'freeze' ? 'ac_unit' : 'auto_awesome'}</span>
          <span class="absolute -top-1 -right-1 text-[8px] bg-primary text-white w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
        `;
        item.title = `Use ${c.label}`;
        item.onclick = () => {
          // Select special card to use
          this.activeSpecialCard = { card: c, index: idx };
          document.querySelectorAll('.special-btn').forEach(btn => btn.classList.remove('ring-4', 'ring-secondary'));
          item.classList.add('ring-4', 'ring-secondary');
          this.showTargetSelector(c);
        };
        specialsContainer.appendChild(item);
      });

      if (p.specials.length === 0) {
        specialsContainer.innerHTML = `
          <div class="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-dashed border-outline-variant flex items-center justify-center opacity-40">
            <span class="material-symbols-outlined text-outline">auto_awesome</span>
          </div>
        `;
      }
    }
  },

  renderBotsSidebar() {
    const container = document.getElementById('bots-container');
    if (!container) return;
    container.innerHTML = '';

    // Render other players (index 1, 2, 3)
    for (let i = 1; i < this.players.length; i++) {
      const b = this.players[i];
      const stats = this.getPlayerRoundStats(b);

      const botEl = document.createElement('div');
      
      let stateBadge = '';
      let botClass = 'p-3 bg-surface rounded-xl border border-outline-variant shadow-sm transition-all';
      
      if (b.state === 'stay') {
        stateBadge = `<span class="text-[10px] bg-primary-fixed/30 text-primary px-2 py-0.5 rounded-full font-bold">STAYED</span>`;
      } else if (b.state === 'busted') {
        stateBadge = `<span class="text-[10px] bg-error-container text-error px-2 py-0.5 rounded-full font-bold">BUSTED</span>`;
        botClass += ' opacity-50 grayscale';
      } else {
        stateBadge = `<span class="text-[10px] bg-secondary-container/20 text-secondary px-2 py-0.5 rounded-full font-bold animate-pulse">PLAYING</span>`;
      }

      botEl.className = botClass;
      
      // Build mini-cards list
      let miniCardsHtml = '';
      b.currentCards.forEach(c => {
        let cardTypeClass = '';
        if (c.type === 'multiplier' || c.type === 'addon') {
          cardTypeClass = 'modifier-card';
        } else if (c.type === 'action') {
          cardTypeClass = 'bust-card';
        }
        miniCardsHtml += `<div class="mini-card ${cardTypeClass}">${c.display}</div>`;
      });

      botEl.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full ${b.avatarBg} flex items-center justify-center text-[10px] font-bold">${b.avatarInitials}</div>
            <div>
              <p class="font-bold text-[13px]">${b.name}</p>
              <p class="text-[10px] text-primary font-bold uppercase">SUM: ${stats.numberSum} (Score: ${b.score})</p>
            </div>
          </div>
          ${stateBadge}
        </div>
        <div class="flex flex-wrap gap-1 mt-2">
          ${miniCardsHtml || '<span class="text-xs text-on-surface-variant opacity-50">No cards</span>'}
        </div>
      `;
      container.appendChild(botEl);
    }
  },

  updateDashboard() {
    const p = this.players[0]; // Player One
    const stats = this.getPlayerRoundStats(p);

    // Sum indicator
    const sumEl = document.getElementById('current-sum');
    if (sumEl) sumEl.textContent = stats.numberSum;

    // Mult indicator
    const multEl = document.getElementById('current-multiplier');
    if (multEl) multEl.textContent = `X${stats.multiplierTotal}`;

    // Score indicator
    const scoreEls = document.querySelectorAll('.dashboard-score');
    scoreEls.forEach(el => {
      el.textContent = p.score;
    });

    // Special card label
    const specialLabel = document.getElementById('active-special-label');
    if (specialLabel) {
      if (p.secondChanceActive) {
        specialLabel.textContent = 'ACTIVE SHIELD: SECOND CHANCE';
        specialLabel.classList.add('text-tertiary');
      } else {
        specialLabel.textContent = 'ACTIVE SPECIAL: NONE';
        specialLabel.classList.remove('text-tertiary');
      }
    }
  },

  updateActiveTurnIndicator() {
    const indicator = document.getElementById('active-turn-indicator');
    if (!indicator) return;

    const currentPlayer = this.players[this.currentTurnIndex];
    if (currentPlayer.id === 'player') {
      indicator.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
        ACTIVE TURN: <span class="text-white font-bold">YOU</span>
      `;
    } else {
      indicator.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-outline-variant animate-pulse"></span>
        ACTIVE TURN: <span class="text-white/80 font-bold">${currentPlayer.name}</span>
      `;
    }
  },

  enableControls() {
    const hitBtn = document.getElementById('btn-hit');
    const stayBtn = document.getElementById('btn-stay');
    if (hitBtn) {
      hitBtn.disabled = false;
      hitBtn.classList.remove('opacity-50', 'pointer-events-none');
    }
    if (stayBtn) {
      stayBtn.disabled = false;
      stayBtn.classList.remove('opacity-50', 'pointer-events-none');
    }
  },

  disableControls() {
    const hitBtn = document.getElementById('btn-hit');
    const stayBtn = document.getElementById('btn-stay');
    if (hitBtn) {
      hitBtn.disabled = true;
      hitBtn.classList.add('opacity-50', 'pointer-events-none');
    }
    if (stayBtn) {
      stayBtn.disabled = true;
      stayBtn.classList.add('opacity-50', 'pointer-events-none');
    }
  },

  // Action Targeting Dialog
  showTargetSelector(card) {
    const dialog = document.getElementById('target-selector-overlay');
    if (!dialog) return;
    
    const title = document.getElementById('target-selector-title');
    title.textContent = `Select opponent to target with ${card.label}`;

    const targetList = document.getElementById('target-selector-list');
    targetList.innerHTML = '';

    this.players.forEach(pl => {
      // Cannot target yourself, and player must be active (playing)
      if (pl.id !== 'player' && pl.state === 'playing') {
        const btn = document.createElement('button');
        btn.className = 'w-full py-3 px-4 bg-surface hover:bg-surface-container-high rounded-xl font-bold flex justify-between items-center border border-outline-variant transition-all';
        btn.innerHTML = `
          <span>${pl.name}</span>
          <span class="text-xs px-2 py-1 bg-primary/10 rounded-full text-primary">SUM: ${this.getPlayerRoundStats(pl).numberSum}</span>
        `;
        btn.onclick = () => {
          this.usePlayerSpecial(this.activeSpecialCard.index, pl.id);
        };
        targetList.appendChild(btn);
      }
    });

    if (targetList.children.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'text-center py-4 text-on-surface-variant opacity-60';
      empty.textContent = 'No active opponents to target.';
      targetList.appendChild(empty);
    }

    dialog.classList.remove('hidden');
    dialog.classList.add('flex');
  },

  hideTargetSelector() {
    const dialog = document.getElementById('target-selector-overlay');
    if (dialog) {
      dialog.classList.add('hidden');
      dialog.classList.remove('flex');
    }
  },

  // Leaderboard Screen Rendering
  renderLeaderboardView() {
    const rankings = this.getPlayerRankings();
    
    // Main podium updates
    const topPlayer = rankings[0];
    const topPlayerName = document.getElementById('leaderboard-top-name');
    const topPlayerScore = document.getElementById('leaderboard-top-score');
    const topPlayerAvatar = document.getElementById('leaderboard-top-avatar');

    if (topPlayer) {
      topPlayerName.textContent = topPlayer.name;
      topPlayerScore.textContent = `Score: ${topPlayer.score} pts`;

      if (topPlayer.id === 'player') {
        topPlayerAvatar.innerHTML = `<img class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI_CAKnefo83Vp26JERczzE2-L1NZ7GlMm-_Xt4KzAdgaupKVxdlVuNjlj3o3RnlTq8Sk9r0_WopAlYVdRZpiF4DjkAOpWleAUHtZeUrxYuFXrc_HoTUAhxy9_RzRIDyRtRV1yr06OR7ioLyWXrmShd1rtPETipfgj4enM1wCMUVRCEKTCHuD7mgFplIu9MTH2yEpKXZ56g3BTXS5cAgqm484dy7j3vjZPvbwXDeQnbb30uBDg3QqaFtmjM4_baE9cM2eKHKbUUhah"/>`;
      } else {
        topPlayerAvatar.innerHTML = `<div class="w-full h-full rounded-full flex items-center justify-center font-display text-4xl text-white ${topPlayer.avatarBg}">${topPlayer.avatarInitials}</div>`;
      }
    }

    // Leaderboard table body
    const tbody = document.getElementById('leaderboard-body-rows');
    if (tbody) {
      tbody.innerHTML = '';
      rankings.forEach((p, idx) => {
        const isUser = p.id === 'player';
        const tr = document.createElement('tr');
        tr.className = `${isUser ? 'bg-primary-container/10' : 'bg-white/50'} hover:scale-[1.01] transition-transform`;
        
        tr.innerHTML = `
          <td class="px-4 py-5 rounded-l-2xl font-display font-extrabold text-2xl ${isUser ? 'text-primary' : 'text-on-surface-variant/40'}">0${idx+1}</td>
          <td class="px-4 py-5">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full border-2 border-${isUser ? 'primary' : 'outline'} overflow-hidden bg-white flex items-center justify-center">
                ${isUser ? `<img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI_CAKnefo83Vp26JERczzE2-L1NZ7GlMm-_Xt4KzAdgaupKVxdlVuNjlj3o3RnlTq8Sk9r0_WopAlYVdRZpiF4DjkAOpWleAUHtZeUrxYuFXrc_HoTUAhxy9_RzRIDyRtRV1yr06OR7ioLyWXrmShd1rtPETipfgj4enM1wCMUVRCEKTCHuD7mgFplIu9MTH2yEpKXZ56g3BTXS5cAgqm484dy7j3vjZPvbwXDeQnbb30uBDg3QqaFtmjM4_baE9cM2eKHKbUUhah"/>` : `<span class="font-bold text-xs">${p.avatarInitials}</span>`}
              </div>
              <span class="${isUser ? 'font-bold text-lg' : 'font-medium'}">${p.name} ${isUser ? '(You)' : ''}</span>
            </div>
          </td>
          <td class="px-4 py-5 text-center font-bold ${isUser ? 'text-primary' : ''}">${p.score}</td>
          <td class="px-4 py-5 text-center">${this.matchHistory.filter(h => h.winner.includes(p.name)).length}</td>
          <td class="px-4 py-5 rounded-r-2xl text-center">
            <span class="font-bold text-tertiary">${isUser ? '12%' : idx === 1 ? '22%' : idx === 2 ? '38%' : '45%'}</span>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Render Round History log card
    const historyList = document.getElementById('history-rounds-list');
    if (historyList) {
      historyList.innerHTML = '';
      if (this.matchHistory.length === 0) {
        historyList.innerHTML = `<div class="text-center py-8 text-on-surface-variant opacity-60">No rounds played yet.</div>`;
      } else {
        // Render last 5 rounds
        const reversedHistory = [...this.matchHistory].reverse();
        reversedHistory.forEach((h, idx) => {
          const item = document.createElement('div');
          item.className = 'p-4 bg-white rounded-2xl border-2 border-outline-variant flex flex-col gap-2 shadow-sm';
          
          let roundScoresHtml = '';
          h.scores.forEach(s => {
            roundScoresHtml += `
              <div class="flex justify-between text-xs font-semibold">
                <span>${s.name}</span>
                <span class="text-primary">+${s.roundScore} (${s.totalScore} total)</span>
              </div>
            `;
          });

          item.innerHTML = `
            <div class="flex justify-between items-center pb-2 border-b border-outline-variant/30">
              <span class="font-display font-bold text-secondary">ROUND ${h.round}</span>
              <span class="px-2.5 py-0.5 bg-primary/10 rounded-full font-label text-[10px] text-primary">WINNER: ${h.winner}</span>
            </div>
            <div class="space-y-1 mt-1">
              ${roundScoresHtml}
            </div>
          `;
          historyList.appendChild(item);
        });
      }
    }
  }
};

window.Game = Game;
