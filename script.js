// Game state
let score = 0;
let lives = 3;
const CELL_SIZE = 20;
const BOARD_WIDTH = 28;
const BOARD_HEIGHT = 28; // Changed to make it square

// Game elements
let pacman = { x: 14, y: 20, direction: 'right' };
let ghost = { x: 14, y: 14 };
let dots = [];

// Game board layout (0: empty, 1: wall, 2: dot)
const layout = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,1,2,2,1,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,1,2,2,1,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,1,2,2,1,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,0,0,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Initialize game
function initGame() {
    createBoard();
    document.addEventListener('keydown', movePacman);
    setInterval(moveGhost, 400);
    setInterval(updateGame, 100);
}

// Create game board
function createBoard() {
    const gameBoard = document.getElementById('game-board');
    
    for (let y = 0; y < BOARD_HEIGHT; y++) {
        for (let x = 0; x < BOARD_WIDTH; x++) {
            if (layout[y][x] === 1) {
                // Create wall
                const wall = document.createElement('div');
                wall.classList.add('wall');
                wall.style.left = x * CELL_SIZE + 'px';
                wall.style.top = y * CELL_SIZE + 'px';
                wall.style.width = CELL_SIZE + 'px';
                wall.style.height = CELL_SIZE + 'px';
                gameBoard.appendChild(wall);
            } else if (layout[y][x] === 2) {
                // Create dot
                const dot = document.createElement('div');
                dot.classList.add('dot');
                dot.style.left = (x * CELL_SIZE + CELL_SIZE/2 - 3) + 'px';
                dot.style.top = (y * CELL_SIZE + CELL_SIZE/2 - 3) + 'px';
                gameBoard.appendChild(dot);
                dots.push({x, y, element: dot});
            }
        }
    }

    // Create Pac-Man
    const pacmanElement = document.createElement('div');
    pacmanElement.classList.add('pacman');
    pacmanElement.style.left = pacman.x * CELL_SIZE + 'px';
    pacmanElement.style.top = pacman.y * CELL_SIZE + 'px';
    gameBoard.appendChild(pacmanElement);

    // Create Ghost
    const ghostElement = document.createElement('div');
    ghostElement.classList.add('ghost');
    ghostElement.style.left = ghost.x * CELL_SIZE + 'px';
    ghostElement.style.top = ghost.y * CELL_SIZE + 'px';
    gameBoard.appendChild(ghostElement);
}

// Move Pac-Man
function movePacman(e) {
    const pacmanElement = document.querySelector('.pacman');
    let newX = pacman.x;
    let newY = pacman.y;

    switch(e.key) {
        case 'ArrowLeft':
            newX--;
            pacman.direction = 'left';
            break;
        case 'ArrowRight':
            newX++;
            pacman.direction = 'right';
            break;
        case 'ArrowUp':
            newY--;
            pacman.direction = 'up';
            break;
        case 'ArrowDown':
            newY++;
            pacman.direction = 'down';
            break;
    }

    if (!isWall(newX, newY)) {
        pacman.x = newX;
        pacman.y = newY;
        pacmanElement.style.left = pacman.x * CELL_SIZE + 'px';
        pacmanElement.style.top = pacman.y * CELL_SIZE + 'px';
        checkCollision();
        eatDot();
    }
}

// Move Ghost
function moveGhost() {
    const ghostElement = document.querySelector('.ghost');
    
    // Simple ghost AI - move towards Pac-Man
    const dx = pacman.x - ghost.x;
    const dy = pacman.y - ghost.y;
    
    let newX = ghost.x;
    let newY = ghost.y;

    // Decide whether to move horizontally or vertically
    if (Math.random() < Math.abs(dx) / (Math.abs(dx) + Math.abs(dy))) {
        newX += dx > 0 ? 1 : -1;
    } else {
        newY += dy > 0 ? 1 : -1;
    }

    // If the new position is not a wall, move there
    if (!isWall(newX, newY)) {
        ghost.x = newX;
        ghost.y = newY;
        ghostElement.style.left = ghost.x * CELL_SIZE + 'px';
        ghostElement.style.top = ghost.y * CELL_SIZE + 'px';
        checkCollision();
    }
}

// Check if position is wall
function isWall(x, y) {
    return layout[y] && layout[y][x] === 1;
}

// Check for collision between Pac-Man and Ghost
function checkCollision() {
    if (pacman.x === ghost.x && pacman.y === ghost.y) {
        lives--;
        document.getElementById('lives').textContent = `Lives: ${lives}`;
        
        if (lives <= 0) {
            alert('Game Over!');
            location.reload();
        } else {
            // Reset positions
            pacman.x = 14;
            pacman.y = 23;
            ghost.x = 14;
            ghost.y = 11;
            
            const pacmanElement = document.querySelector('.pacman');
            const ghostElement = document.querySelector('.ghost');
            
            pacmanElement.style.left = pacman.x * CELL_SIZE + 'px';
            pacmanElement.style.top = pacman.y * CELL_SIZE + 'px';
            ghostElement.style.left = ghost.x * CELL_SIZE + 'px';
            ghostElement.style.top = ghost.y * CELL_SIZE + 'px';
        }
    }
}

// Eat dots
function eatDot() {
    for (let i = dots.length - 1; i >= 0; i--) {
        if (dots[i].x === pacman.x && dots[i].y === pacman.y) {
            dots[i].element.remove();
            dots.splice(i, 1);
            score += 10;
            document.getElementById('score').textContent = `Score: ${score}`;
            
            if (dots.length === 0) {
                alert('You Win!');
                location.reload();
            }
        }
    }
}

// Update game state
function updateGame() {
    checkCollision();
}

// Start the game when the page loads
window.onload = initGame;