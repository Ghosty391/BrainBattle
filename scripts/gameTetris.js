// 1. Константы (обязательно должны быть в этом файле)
const TETROMINO_NAMES = ['I', 'J', 'L', 'O', 'S', 'Z', 'T'];
const TETROMINOES = {
    'I': [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    'J': [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    'L': [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
    'O': [[1, 1], [1, 1]],
    'S': [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    'Z': [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
    'T': [[0, 1, 0], [1, 1, 1], [0, 0, 0]]
};

// Вспомогательные функции
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function rotateMatrix(matrix) {
    return matrix[0].map((_, i) => matrix.map(row => row[i]).reverse());
}

// 2. Класс Тетриса
class TeamTetris {
    constructor(gridId, teamId) {
        this.gridElement = document.getElementById(gridId);
        if (!this.gridElement) {
            console.error(`Ошибка: Сетка с ID ${gridId} не найдена!`);
            return;
        }
        this.cells = this.gridElement.querySelectorAll('div');
        this.teamId = teamId;
        this.COLS = 10;
        this.ROWS = 13;
        this.init();
    }

    init() {
        this.playfield = new Array(this.ROWS).fill().map(() => new Array(this.COLS).fill(0));
        this.isGameOver = false;
        this.generateTetromino();
        this.draw();
    }

    generateTetromino() {
        const name = getRandomElement(TETROMINO_NAMES);
        const matrix = TETROMINOES[name];
        this.tetromino = {
            name,
            matrix,
            row: name === 'I' ? -2 : -1,
            column: Math.floor(this.COLS / 2 - matrix.length / 2)
        };
        if (!this.isValid()) this.isGameOver = true;
    }

    isValid() {
        const size = this.tetromino.matrix.length;
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                if (!this.tetromino.matrix[r][c]) continue;
                let newR = this.tetromino.row + r;
                let newC = this.tetromino.column + c;
                if (newC < 0 || newC >= this.COLS || newR >= this.ROWS) return false;
                if (newR >= 0 && this.playfield[newR][newC]) return false;
            }
        }
        return true;
    }

    moveDown() {
        if (this.isGameOver || !window.isTimerRunning) return;
        this.tetromino.row++;
        if (!this.isValid()) {
            this.tetromino.row--;
            this.placeTetromino();
        }
        this.draw();
    }

    handleMove(action) {
    if (!window.isTimerRunning || this.isGameOver) return;

    const teamBlock = document.getElementById(this.teamId);
    const movesCounter = teamBlock.querySelector('.team__moves-counter');
    let moves = parseInt(movesCounter.textContent);

    let moved = false;

    // --- БЕСПЛАТНЫЕ ДЕЙСТВИЯ ---
    if (action === 'left') { 
        this.tetromino.column--; 
        if (!this.isValid()) this.tetromino.column++; else moved = true; 
    }
    if (action === 'right') { 
        this.tetromino.column++; 
        if (!this.isValid()) this.tetromino.column--; else moved = true; 
    }
    if (action === 'drop') {
        while (this.isValid()) { this.tetromino.row++; }
        this.tetromino.row--;
        this.placeTetromino();
        moved = true;
    }

    // --- ПЛАТНЫЕ ДЕЙСТВИЯ (ПОВОРОТ) ---
    if (action === 'rotate') {
        // Проверяем наличие ходов только для поворота
        if (moves > 0) {
            const old = this.tetromino.matrix;
            this.tetromino.matrix = rotateMatrix(this.tetromino.matrix);
            
            if (!this.isValid()) {
                this.tetromino.matrix = old; 
            } else {
                movesCounter.textContent = moves - 1; // Списываем 1 ход
                moved = true;
            }
        } else {
            // Если ходов 0, можно добавить легкое "мигание" счетчика для фидбека
            movesCounter.style.color = 'red';
            setTimeout(() => movesCounter.style.color = 'white', 200);
        }
    }

    if (moved) {
        this.draw();
    }
}

    placeTetromino() {
        const size = this.tetromino.matrix.length;
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                if (!this.tetromino.matrix[r][c]) continue;
                if (this.tetromino.row + r < 0) { this.isGameOver = true; return; }
                this.playfield[this.tetromino.row + r][this.tetromino.column + c] = this.tetromino.name;
            }
        }
        this.clearLines();
        this.generateTetromino();
    }

    clearLines() {
        let lines = 0;
        for (let r = this.ROWS - 1; r >= 0; r--) {
            if (this.playfield[r].every(cell => !!cell)) {
                this.playfield.splice(r, 1);
                this.playfield.unshift(new Array(this.COLS).fill(0));
                lines++;
                r++;
            }
        }
        if (lines > 0) {
            const score = document.querySelector(`#${this.teamId} .team__score-counter`);
            score.textContent = parseInt(score.textContent) + (lines * 100);
        }
    }

    draw() {
        this.cells.forEach(c => c.className = '');
        this.playfield.forEach((row, r) => {
            row.forEach((cell, c) => {
                if (cell) this.cells[r * this.COLS + c].classList.add(cell);
            });
        });
        if (this.isGameOver) return;
        this.tetromino.matrix.forEach((row, r) => {
            row.forEach((val, c) => {
                if (val && this.tetromino.row + r >= 0) {
                    const idx = (this.tetromino.row + r) * this.COLS + (this.tetromino.column + c);
                    if (this.cells[idx]) this.cells[idx].classList.add(this.tetromino.name);
                }
            });
        });
    }
}

// 3. Инициализация после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    window.tetris1 = new TeamTetris('grid-team-1', 'team-1');
    window.tetris2 = new TeamTetris('grid-team-2', 'team-2');

    // Цикл авто-падения
    setInterval(() => {
        if (window.isTimerRunning) {
            window.tetris1.moveDown();
            window.tetris2.moveDown();
        }
    }, 1000);

    // Управление
    window.addEventListener('keydown', (e) => {
        if (!window.isTimerRunning) return;
        
        // Перехват стрелок для скролла
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();

        if (e.code === 'KeyA') window.tetris1.handleMove('left');
        if (e.code === 'KeyD') window.tetris1.handleMove('right');
        if (e.code === 'KeyW') window.tetris1.handleMove('rotate');
        if (e.code === 'KeyS') window.tetris1.handleMove('drop');

        if (e.code === 'ArrowLeft') window.tetris2.handleMove('left');
        if (e.code === 'ArrowRight') window.tetris2.handleMove('right');
        if (e.code === 'ArrowUp') window.tetris2.handleMove('rotate');
        if (e.code === 'ArrowDown') window.tetris2.handleMove('drop');
    });
});