// Game data
const games = [
  {
    id: 1,
    name: "Tesouro Dourado",
    price: "R$ 5,00",
    maxPrize: "R$ 50.000",
    icon: "👑",
    color: "linear-gradient(135deg, #fbbf24, #f59e0b)",
    popularity: "Mais Popular",
    odds: "1:4.5",
  },
  {
    id: 2,
    name: "Diamante Real",
    price: "R$ 10,00",
    maxPrize: "R$ 100.000",
    icon: "💎",
    color: "linear-gradient(135deg, #60a5fa, #3b82f6)",
    popularity: "Premium",
    odds: "1:3.8",
  },
  {
    id: 3,
    name: "Fortuna Imperial",
    price: "R$ 20,00",
    maxPrize: "R$ 500.000",
    icon: "💜",
    color: "linear-gradient(135deg, #a78bfa, #8b5cf6)",
    popularity: "VIP",
    odds: "1:3.2",
  },
  {
    id: 4,
    name: "Sorte de Ouro",
    price: "R$ 2,00",
    maxPrize: "R$ 10.000",
    icon: "🪙",
    color: "linear-gradient(135deg, #34d399, #10b981)",
    popularity: "Iniciante",
    odds: "1:5.0",
  },
  {
    id: 5,
    name: "Estrela da Sorte",
    price: "R$ 15,00",
    maxPrize: "R$ 250.000",
    icon: "⭐",
    color: "linear-gradient(135deg, #f472b6, #ec4899)",
    popularity: "Especial",
    odds: "1:3.5",
  },
  {
    id: 6,
    name: "Raio Dourado",
    price: "R$ 25,00",
    maxPrize: "R$ 1.000.000",
    icon: "⚡",
    color: "linear-gradient(135deg, #fb923c, #f97316)",
    popularity: "Jackpot",
    odds: "1:2.8",
  },
]

// Winners data
const winners = [
  { player: "João S.", game: "Raio Dourado", prize: "R$ 1.000.000", date: "Hoje" },
  { player: "Maria L.", game: "Fortuna Imperial", prize: "R$ 500.000", date: "Ontem" },
  { player: "Pedro R.", game: "Diamante Real", prize: "R$ 100.000", date: "2 dias" },
  { player: "Ana C.", game: "Estrela da Sorte", prize: "R$ 250.000", date: "3 dias" },
  { player: "Carlos M.", game: "Tesouro Dourado", prize: "R$ 50.000", date: "1 semana" },
]

// Scratch card functionality
class ScratchCard {
  constructor(canvasId, width, height) {
    this.canvas = document.getElementById(canvasId)
    this.ctx = this.canvas.getContext("2d")
    this.canvas.width = width
    this.canvas.height = height
    this.isDrawing = false
    this.scratchedArea = 0
    this.totalArea = width * height
    this.gameId = null
    this.resultShown = false

    this.init()
  }

  init() {
    // Fill canvas with scratch-off material
    this.ctx.fillStyle = "#c0c0c0"
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Add texture
    this.ctx.fillStyle = "#e0e0e0"
    for (let i = 0; i < 100; i++) {
      this.ctx.fillRect(Math.random() * this.canvas.width, Math.random() * this.canvas.height, 2, 2)
    }

    // Add "RASPE AQUI" text
    this.ctx.fillStyle = "#999"
    this.ctx.font = "bold 16px Arial"
    this.ctx.textAlign = "center"
    this.ctx.fillText("RASPE AQUI", this.canvas.width / 2, this.canvas.height / 2)

    this.setupEventListeners()
  }

  setupEventListeners() {
    // Mouse events
    this.canvas.addEventListener("mousedown", (e) => this.startScratch(e))
    this.canvas.addEventListener("mousemove", (e) => this.scratch(e))
    this.canvas.addEventListener("mouseup", () => this.stopScratch())

    // Touch events
    this.canvas.addEventListener("touchstart", (e) => {
      e.preventDefault()
      this.startScratch(e.touches[0])
    })
    this.canvas.addEventListener("touchmove", (e) => {
      e.preventDefault()
      this.scratch(e.touches[0])
    })
    this.canvas.addEventListener("touchend", (e) => {
      e.preventDefault()
      this.stopScratch()
    })
  }

  startScratch(e) {
    this.isDrawing = true
    this.scratch(e)
  }

  scratch(e) {
    if (!this.isDrawing) return

    const rect = this.canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    this.ctx.globalCompositeOperation = "destination-out"
    this.ctx.beginPath()
    this.ctx.arc(x, y, 20, 0, 2 * Math.PI)
    this.ctx.fill()

    this.updateScratchedArea()
  }

  stopScratch() {
    this.isDrawing = false
  }

  updateScratchedArea() {
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)
    let transparent = 0

    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparent++
    }

    this.scratchedArea = (transparent / (imageData.data.length / 4)) * 100

    if (this.scratchedArea > 50) {
      this.revealPrize()
    }
  }

  revealPrize() {
    if (this.resultShown) return
    this.resultShown = true

    // Clear the entire canvas to reveal the prize
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Determine win/lose and prize amount
    const isWinner = Math.random() > 0.7 // 30% chance to win
    const gameResult = document.getElementById("gameResult")
    let prize = 0

    if (isWinner) {
      const prizes = [100, 500, 1000, 5000, 10000, 50000]
      prize = prizes[Math.floor(Math.random() * prizes.length)]

      if (gameResult) {
        gameResult.textContent = `PARABÉNS! VOCÊ GANHOU R$ ${prize.toFixed(2)}!`
        gameResult.style.color = "#16a34a"
      }
    } else {
      if (gameResult) {
        gameResult.textContent = "Tente novamente!"
        gameResult.style.color = "#dc2626"
      }
    }

    // Add result to user's game history
    if (authSystem.currentUser && this.gameId) {
      authSystem.addGameResult(this.gameId, isWinner ? "win" : "lose", prize)
      authSystem.updateUI() // Update balance display
    }

    // Update winners table if it's a significant win
    if (prize >= 10000) {
      addWinner(authSystem.currentUser.name, games.find((g) => g.id === this.gameId)?.name, prize)
    }
  }

  reset() {
    this.scratchedArea = 0
    this.resultShown = false
    this.init()
    const gameResult = document.getElementById("gameResult")
    if (gameResult) {
      gameResult.textContent = ""
    }
  }
}

// Authentication and user management system
class AuthSystem {
  constructor() {
    this.currentUser = null
    this.users = JSON.parse(localStorage.getItem("users") || "[]")
    this.adminUsers = ["admin@raspadinha.com"] // Admin emails
    this.init()
  }

  init() {
    // Check if user is logged in
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser)
      this.updateUI()
    }
  }

  register(userData) {
    // Check if user already exists
    if (this.users.find((user) => user.email === userData.email)) {
      throw new Error("Usuário já existe com este email")
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // In real app, this would be hashed
      balance: 0,
      gameHistory: [],
      purchaseHistory: [],
      createdAt: new Date().toISOString(),
      isAdmin: this.adminUsers.includes(userData.email),
    }

    this.users.push(newUser)
    localStorage.setItem("users", JSON.stringify(this.users))

    return newUser
  }

  login(email, password) {
    const user = this.users.find((u) => u.email === email && u.password === password)
    if (!user) {
      throw new Error("Email ou senha incorretos")
    }

    this.currentUser = user
    localStorage.setItem("currentUser", JSON.stringify(user))
    this.updateUI()

    return user
  }

  logout() {
    this.currentUser = null
    localStorage.removeItem("currentUser")
    this.updateUI()
  }

  updateProfile(userData) {
    if (!this.currentUser) return

    const userIndex = this.users.findIndex((u) => u.id === this.currentUser.id)
    if (userIndex !== -1) {
      this.users[userIndex] = { ...this.users[userIndex], ...userData }
      this.currentUser = this.users[userIndex]

      localStorage.setItem("users", JSON.stringify(this.users))
      localStorage.setItem("currentUser", JSON.stringify(this.currentUser))
    }
  }

  addBalance(amount) {
    if (!this.currentUser) return

    this.currentUser.balance += amount
    this.updateProfile({ balance: this.currentUser.balance })

    // Add to purchase history
    const purchase = {
      id: Date.now(),
      type: "balance_add",
      amount: amount,
      date: new Date().toISOString(),
      description: `Adição de saldo: R$ ${amount.toFixed(2)}`,
    }

    this.currentUser.purchaseHistory.unshift(purchase)
    this.updateProfile({ purchaseHistory: this.currentUser.purchaseHistory })
  }

  purchaseGame(gameId, gamePrice) {
    if (!this.currentUser) throw new Error("Usuário não logado")
    if (this.currentUser.balance < gamePrice) throw new Error("Saldo insuficiente")

    this.currentUser.balance -= gamePrice

    const purchase = {
      id: Date.now(),
      type: "game_purchase",
      gameId: gameId,
      amount: gamePrice,
      date: new Date().toISOString(),
      description: `Compra de raspadinha: ${games.find((g) => g.id === gameId)?.name}`,
    }

    this.currentUser.purchaseHistory.unshift(purchase)
    this.updateProfile({
      balance: this.currentUser.balance,
      purchaseHistory: this.currentUser.purchaseHistory,
    })
  }

  addGameResult(gameId, result, prize = 0) {
    if (!this.currentUser) return

    const gameResult = {
      id: Date.now(),
      gameId: gameId,
      gameName: games.find((g) => g.id === gameId)?.name,
      result: result,
      prize: prize,
      date: new Date().toISOString(),
    }

    if (prize > 0) {
      this.currentUser.balance += prize
    }

    this.currentUser.gameHistory.unshift(gameResult)
    this.updateProfile({
      balance: this.currentUser.balance,
      gameHistory: this.currentUser.gameHistory,
    })
  }

  updateUI() {
    const navActions = document.getElementById("navActions")
    const userMenu = document.getElementById("userMenu")

    if (this.currentUser) {
      navActions.style.display = "none"
      userMenu.style.display = "flex"

      document.getElementById("userName").textContent = this.currentUser.name
      document.getElementById("userBalance").textContent = `R$ ${this.currentUser.balance.toFixed(2)}`

      // Update balance displays
      const balanceElements = document.querySelectorAll("#currentBalance, #modalUserBalance")
      balanceElements.forEach((el) => {
        if (el) el.textContent = `R$ ${this.currentUser.balance.toFixed(2)}`
      })

      // Show admin button if user is admin
      if (this.currentUser.isAdmin) {
        this.showAdminAccess()
      }
    } else {
      navActions.style.display = "flex"
      userMenu.style.display = "none"
    }
  }

  showAdminAccess() {
    // Add admin button to user menu
    const userDropdown = document.querySelector(".user-dropdown")
    if (userDropdown && !document.getElementById("adminBtn")) {
      const adminBtn = document.createElement("button")
      adminBtn.id = "adminBtn"
      adminBtn.className = "btn btn-outline"
      adminBtn.textContent = "Admin"
      adminBtn.onclick = showAdminPanel
      userDropdown.insertBefore(adminBtn, userDropdown.firstChild)
    }
  }

  forgotPassword(email) {
    const user = this.users.find((u) => u.email === email)
    if (!user) {
      throw new Error("Email não encontrado")
    }

    // In a real app, this would send an email
    // For demo, we'll just show a success message
    return true
  }
}

// Payment system integration
class PaymentSystem {
  constructor() {
    this.stripePublicKey = "pk_test_your_stripe_public_key" // Replace with real key
  }

  async processPayment(paymentData) {
    // Simulate payment processing
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 95% success rate
        if (Math.random() > 0.05) {
          resolve({
            success: true,
            transactionId: "txn_" + Date.now(),
            amount: paymentData.amount,
          })
        } else {
          reject(new Error("Falha no processamento do pagamento"))
        }
      }, 2000)
    })
  }

  formatCardNumber(value) {
    return value
      .replace(/\s/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim()
  }

  formatExpiry(value) {
    return value.replace(/\D/g, "").replace(/(\d{2})(\d)/, "$1/$2")
  }

  validateCard(cardData) {
    const errors = []

    if (!cardData.number || cardData.number.replace(/\s/g, "").length < 16) {
      errors.push("Número do cartão inválido")
    }

    if (!cardData.expiry || !/^\d{2}\/\d{2}$/.test(cardData.expiry)) {
      errors.push("Data de validade inválida")
    }

    if (!cardData.cvc || cardData.cvc.length < 3) {
      errors.push("CVC inválido")
    }

    if (!cardData.name || cardData.name.trim().length < 2) {
      errors.push("Nome no cartão inválido")
    }

    return errors
  }
}

// Initialize systems
const authSystem = new AuthSystem()
const paymentSystem = new PaymentSystem()

// Initialize scratch cards
let heroScratchCard, demoScratchCard, gameScratchCard

document.addEventListener("DOMContentLoaded", () => {
  // Initialize games grid
  initializeGamesGrid()

  // Initialize winners table
  initializeWinnersTable()

  // Initialize scratch cards
  heroScratchCard = new ScratchCard("heroCanvas", 300, 200)
  demoScratchCard = new ScratchCard("demoCanvas", 400, 250)

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add card formatting
  const cardNumberInput = document.getElementById("cardNumber")
  const cardExpiryInput = document.getElementById("cardExpiry")
  const cardCvcInput = document.getElementById("cardCvc")

  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", (e) => {
      e.target.value = paymentSystem.formatCardNumber(e.target.value)
    })
  }

  if (cardExpiryInput) {
    cardExpiryInput.addEventListener("input", (e) => {
      e.target.value = paymentSystem.formatExpiry(e.target.value)
    })
  }

  if (cardCvcInput) {
    cardCvcInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4)
    })
  }
})

function initializeGamesGrid() {
  const gamesGrid = document.getElementById("gamesGrid")
  if (!gamesGrid) return

  gamesGrid.innerHTML = games
    .map(
      (game) => `
        <div class="game-card" onclick="openGameModal(${game.id})">
            <div class="game-header">
                <div class="game-icon" style="background: ${game.color}">
                    ${game.icon}
                </div>
                <div class="game-badge">${game.popularity}</div>
            </div>
            <h3 class="game-title">${game.name}</h3>
            <div class="game-info">
                <div class="game-info-row">
                    <span class="game-info-label">Preço:</span>
                    <span class="game-info-value game-price">${game.price}</span>
                </div>
                <div class="game-info-row">
                    <span class="game-info-label">Prêmio Máximo:</span>
                    <span class="game-info-value game-max-prize">${game.maxPrize}</span>
                </div>
                <div class="game-info-row">
                    <span class="game-info-label">Chance de Ganhar:</span>
                    <span class="game-info-value game-odds">${game.odds}</span>
                </div>
            </div>
            <button class="btn btn-primary" style="width: 100%;">
                Jogar Agora
            </button>
        </div>
    `,
    )
    .join("")
}

function initializeWinnersTable() {
  const winnersTable = document.getElementById("winnersTable")
  if (!winnersTable) return

  winnersTable.innerHTML = winners
    .map(
      (winner) => `
        <tr>
            <td>${winner.player}</td>
            <td>${winner.game}</td>
            <td style="font-weight: 600; color: #16a34a;">${winner.prize}</td>
            <td>${winner.date}</td>
        </tr>
    `,
    )
    .join("")
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

function openGameModal(gameId) {
  if (!authSystem.currentUser) {
    openLoginModal()
    return
  }

  const game = games.find((g) => g.id === gameId)
  if (!game) return

  const modal = document.getElementById("gameModal")
  const modalTitle = document.getElementById("modalTitle")
  const gamePrice = document.getElementById("gamePrice")
  const modalUserBalance = document.getElementById("modalUserBalance")
  const purchaseBtn = document.getElementById("purchaseGameBtn")

  modalTitle.textContent = game.name
  gamePrice.textContent = game.price
  modalUserBalance.textContent = `R$ ${authSystem.currentUser.balance.toFixed(2)}`

  // Check if user has enough balance
  const price = Number.parseFloat(game.price.replace("R$ ", "").replace(",", "."))
  if (authSystem.currentUser.balance < price) {
    purchaseBtn.textContent = "Saldo Insuficiente"
    purchaseBtn.disabled = true
    purchaseBtn.onclick = () => showTab("balance")
  } else {
    purchaseBtn.textContent = "Comprar e Jogar"
    purchaseBtn.disabled = false
    purchaseBtn.onclick = () => purchaseGame()
  }

  // Store current game
  window.currentGame = game

  modal.classList.add("active")
}

function purchaseGame() {
  if (!window.currentGame || !authSystem.currentUser) return

  const price = Number.parseFloat(window.currentGame.price.replace("R$ ", "").replace(",", "."))

  try {
    authSystem.purchaseGame(window.currentGame.id, price)

    // Hide purchase info and show game
    document.getElementById("gamePurchaseInfo").style.display = "none"
    document.getElementById("gameArea").style.display = "block"
    document.getElementById("gameControls").style.display = "flex"

    // Generate random symbols for the game
    const symbols = ["🍀", "⭐", "💎", "👑", "🪙", "💰"]
    const gameSymbols = document.getElementById("gameSymbols")
    const gameSymbolsHtml = Array(3)
      .fill()
      .map(() => `<div class="symbol">${symbols[Math.floor(Math.random() * symbols.length)]}</div>`)
      .join("")

    gameSymbols.innerHTML = gameSymbolsHtml

    // Initialize game scratch card
    setTimeout(() => {
      gameScratchCard = new ScratchCard("gameCanvas", 500, 300)
      gameScratchCard.gameId = window.currentGame.id
    }, 100)

    showMessage("Jogo comprado com sucesso! Raspe a cartela para revelar o resultado.", "success")
  } catch (error) {
    showMessage(error.message, "error")
  }
}

// Authentication Modal Functions
function openLoginModal() {
  document.getElementById("loginModal").classList.add("active")
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("active")
  document.getElementById("loginForm").reset()
}

function openRegisterModal() {
  document.getElementById("registerModal").classList.add("active")
}

function closeRegisterModal() {
  document.getElementById("registerModal").classList.remove("active")
  document.getElementById("registerForm").reset()
}

function openForgotPasswordModal() {
  document.getElementById("forgotPasswordModal").classList.add("active")
}

function closeForgotPasswordModal() {
  document.getElementById("forgotPasswordModal").classList.remove("active")
  document.getElementById("forgotPasswordForm").reset()
}

function handleLogin(event) {
  event.preventDefault()

  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  try {
    authSystem.login(email, password)
    closeLoginModal()
    showMessage("Login realizado com sucesso!", "success")
  } catch (error) {
    showMessage(error.message, "error")
  }
}

function handleRegister(event) {
  event.preventDefault()

  const name = document.getElementById("registerName").value
  const email = document.getElementById("registerEmail").value
  const password = document.getElementById("registerPassword").value
  const confirmPassword = document.getElementById("registerConfirmPassword").value

  if (password !== confirmPassword) {
    showMessage("As senhas não coincidem", "error")
    return
  }

  try {
    const user = authSystem.register({ name, email, password })
    authSystem.login(email, password)
    closeRegisterModal()
    showMessage("Conta criada com sucesso!", "success")
  } catch (error) {
    showMessage(error.message, "error")
  }
}

function handleForgotPassword(event) {
  event.preventDefault()

  const email = document.getElementById("forgotEmail").value

  try {
    authSystem.forgotPassword(email)
    closeForgotPasswordModal()
    showMessage("Link de recuperação enviado para seu email!", "success")
  } catch (error) {
    showMessage(error.message, "error")
  }
}

function logout() {
  authSystem.logout()
  showMessage("Logout realizado com sucesso!", "info")
}

// User Panel Functions
function showUserPanel() {
  if (!authSystem.currentUser) return

  document.getElementById("userPanelModal").classList.add("active")

  // Populate profile form
  document.getElementById("profileName").value = authSystem.currentUser.name
  document.getElementById("profileEmail").value = authSystem.currentUser.email

  // Update balance display
  document.getElementById("currentBalance").textContent = `R$ ${authSystem.currentUser.balance.toFixed(2)}`

  // Load history
  loadGameHistory()
  loadPurchaseHistory()
}

function closeUserPanel() {
  document.getElementById("userPanelModal").classList.remove("active")
}

function showTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })

  // Remove active class from all tab buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show selected tab
  document.getElementById(tabName + "Tab").classList.add("active")

  // Add active class to clicked button
  event.target.classList.add("active")
}

function updateProfile(event) {
  event.preventDefault()

  const name = document.getElementById("profileName").value
  const email = document.getElementById("profileEmail").value

  try {
    authSystem.updateProfile({ name, email })
    showMessage("Perfil atualizado com sucesso!", "success")
  } catch (error) {
    showMessage(error.message, "error")
  }
}

function addBalance(event) {
  event.preventDefault()

  const amount = Number.parseFloat(document.getElementById("addAmount").value)
  if (!amount) return

  // Open payment modal
  document.getElementById("paymentAmount").textContent = `R$ ${amount.toFixed(2)}`
  document.getElementById("paymentModal").classList.add("active")

  // Store amount for payment processing
  window.pendingPaymentAmount = amount
}

function closePaymentModal() {
  document.getElementById("paymentModal").classList.remove("active")
  document.getElementById("paymentForm").reset()
}

function processPayment(event) {
  event.preventDefault()

  const cardNumber = document.getElementById("cardNumber").value
  const cardExpiry = document.getElementById("cardExpiry").value
  const cardCvc = document.getElementById("cardCvc").value
  const cardName = document.getElementById("cardName").value

  const cardData = { number: cardNumber, expiry: cardExpiry, cvc: cardCvc, name: cardName }
  const errors = paymentSystem.validateCard(cardData)

  if (errors.length > 0) {
    showMessage(errors.join(", "), "error")
    return
  }

  // Show loading state
  const submitBtn = event.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Processando..."
  submitBtn.disabled = true

  paymentSystem
    .processPayment({
      amount: window.pendingPaymentAmount,
      card: cardData,
    })
    .then((result) => {
      authSystem.addBalance(window.pendingPaymentAmount)
      closePaymentModal()
      showMessage(`Saldo adicionado com sucesso! R$ ${window.pendingPaymentAmount.toFixed(2)}`, "success")

      // Update balance displays
      authSystem.updateUI()
      document.getElementById("currentBalance").textContent = `R$ ${authSystem.currentUser.balance.toFixed(2)}`
    })
    .catch((error) => {
      showMessage(error.message, "error")
    })
    .finally(() => {
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    })
}

function loadGameHistory() {
  const historyContainer = document.getElementById("gameHistory")
  if (!authSystem.currentUser || !authSystem.currentUser.gameHistory) {
    historyContainer.innerHTML = "<p>Nenhum jogo realizado ainda.</p>"
    return
  }

  const historyHtml = authSystem.currentUser.gameHistory
    .map(
      (game) => `
    <div class="history-item">
      <div class="item-info">
        <h4>${game.gameName}</h4>
        <p>${new Date(game.date).toLocaleDateString("pt-BR")}</p>
      </div>
      <div class="item-result ${game.result}">
        ${game.result === "win" ? `+R$ ${game.prize.toFixed(2)}` : "Sem prêmio"}
      </div>
    </div>
  `,
    )
    .join("")

  historyContainer.innerHTML = historyHtml || "<p>Nenhum jogo realizado ainda.</p>"
}

function loadPurchaseHistory() {
  const purchasesContainer = document.getElementById("purchaseHistory")
  if (!authSystem.currentUser || !authSystem.currentUser.purchaseHistory) {
    purchasesContainer.innerHTML = "<p>Nenhuma compra realizada ainda.</p>"
    return
  }

  const purchasesHtml = authSystem.currentUser.purchaseHistory
    .map(
      (purchase) => `
    <div class="purchase-item">
      <div class="item-info">
        <h4>${purchase.description}</h4>
        <p>${new Date(purchase.date).toLocaleDateString("pt-BR")}</p>
      </div>
      <div class="item-result">
        ${purchase.type === "balance_add" ? "+" : "-"}R$ ${purchase.amount.toFixed(2)}
      </div>
    </div>
  `,
    )
    .join("")

  purchasesContainer.innerHTML = purchasesHtml || "<p>Nenhuma compra realizada ainda.</p>"
}

// Admin Panel Functions
function showAdminPanel() {
  if (!authSystem.currentUser || !authSystem.currentUser.isAdmin) return

  document.getElementById("adminPanelModal").classList.add("active")
  loadAdminData()
}

function closeAdminPanel() {
  document.getElementById("adminPanelModal").classList.remove("active")
}

function showAdminTab(tabName) {
  // Hide all admin tabs
  document.querySelectorAll("#adminPanelModal .tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })

  // Remove active class from all admin tab buttons
  document.querySelectorAll(".admin-tabs .tab-btn").forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show selected tab
  document.getElementById("admin" + tabName.charAt(0).toUpperCase() + tabName.slice(1) + "Tab").classList.add("active")

  // Add active class to clicked button
  event.target.classList.add("active")
}

function loadAdminData() {
  loadAdminGames()
  loadAdminUsers()
  loadAdminStats()
}

function loadAdminGames() {
  const gamesContainer = document.getElementById("adminGamesList")
  const gamesHtml = games
    .map(
      (game) => `
    <div class="admin-game-item">
      <div class="admin-game-info">
        <h4>${game.name}</h4>
        <p>Preço: ${game.price} | Prêmio Máximo: ${game.maxPrize} | Chance: ${game.odds}</p>
      </div>
      <div class="admin-game-actions">
        <button class="btn btn-outline" onclick="editGame(${game.id})">Editar</button>
        <button class="btn btn-outline" onclick="toggleGame(${game.id})">Ativar/Desativar</button>
      </div>
    </div>
  `,
    )
    .join("")

  gamesContainer.innerHTML = gamesHtml
}

function loadAdminUsers() {
  const usersContainer = document.getElementById("adminUsersList")
  const usersHtml = authSystem.users
    .map(
      (user) => `
    <div class="user-item">
      <div class="user-info-admin">
        <h4>${user.name}</h4>
        <p>${user.email} | Saldo: R$ ${user.balance.toFixed(2)} | Cadastro: ${new Date(user.createdAt).toLocaleDateString("pt-BR")}</p>
      </div>
      <div class="user-actions">
        <button class="btn btn-outline" onclick="viewUserDetails(${user.id})">Ver Detalhes</button>
        <button class="btn btn-outline" onclick="adjustUserBalance(${user.id})">Ajustar Saldo</button>
      </div>
    </div>
  `,
    )
    .join("")

  usersContainer.innerHTML = usersHtml
}

function loadAdminStats() {
  const totalUsers = authSystem.users.length
  const totalGames = authSystem.users.reduce((sum, user) => sum + (user.gameHistory?.length || 0), 0)
  const totalPrizes = authSystem.users.reduce(
    (sum, user) => sum + (user.gameHistory?.reduce((gameSum, game) => gameSum + (game.prize || 0), 0) || 0),
    0,
  )
  const totalRevenue = authSystem.users.reduce(
    (sum, user) =>
      sum +
      (user.purchaseHistory?.reduce(
        (purchaseSum, purchase) => purchaseSum + (purchase.type === "game_purchase" ? purchase.amount : 0),
        0,
      ) || 0),
    0,
  )

  document.getElementById("totalUsers").textContent = totalUsers
  document.getElementById("totalGames").textContent = totalGames
  document.getElementById("totalPrizes").textContent = `R$ ${totalPrizes.toFixed(2)}`
  document.getElementById("totalRevenue").textContent = `R$ ${totalRevenue.toFixed(2)}`
}

// Utility Functions
function showMessage(message, type = "info") {
  // Remove existing messages
  const existingMessages = document.querySelectorAll(".message")
  existingMessages.forEach((msg) => msg.remove())

  // Create new message
  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${type}`
  messageDiv.textContent = message

  // Add to body
  document.body.appendChild(messageDiv)

  // Position at top
  messageDiv.style.position = "fixed"
  messageDiv.style.top = "100px"
  messageDiv.style.left = "50%"
  messageDiv.style.transform = "translateX(-50%)"
  messageDiv.style.zIndex = "9999"
  messageDiv.style.maxWidth = "500px"

  // Auto remove after 5 seconds
  setTimeout(() => {
    messageDiv.remove()
  }, 5000)
}

function addWinner(playerName, gameName, prize) {
  const newWinner = {
    player: playerName,
    game: gameName,
    prize: `R$ ${prize.toFixed(2)}`,
    date: "Agora",
  }

  winners.unshift(newWinner)
  if (winners.length > 10) winners.pop() // Keep only last 10

  initializeWinnersTable()
}

function startPlaying() {
  if (!authSystem.currentUser) {
    openLoginModal()
    return
  }
  scrollToSection("jogos")
}
