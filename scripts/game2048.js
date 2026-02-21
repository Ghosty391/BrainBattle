class Game2048 {
    constructor(containerId, teamId) {
        this.container = document.getElementById(containerId);
        this.teamId = teamId;
        if (!this.container) {
            console.error(`Контейнер ${containerId} не найден!`);
            return;
        }
        this.grid = Array(4).fill().map(() => Array(4).fill(0));
        this.init();
    }

    init() {
        this.grid = Array(4).fill().map(() => Array(4).fill(0));
        this.addTile();
        this.addTile();
        this.draw();
    }

    addTile() {
        let emptyCells = [];
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if (this.grid[r][c] === 0) emptyCells.push({r, c});
            }
        }
        if (emptyCells.length > 0) {
            let {r, c} = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.grid[r][c] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    draw() {
        const cells = this.container.querySelectorAll('.grid-cell');
        cells.forEach(cell => {
            const r = parseInt(cell.dataset.row);
            const c = parseInt(cell.dataset.col);
            const val = this.grid[r][c];
            cell.textContent = val === 0 ? "" : val;
            cell.dataset.value = val === 0 ? "" : val;
        });
    }

    move(direction) {
        // Проверка переменной из основного файла. 
        // window.isTimerRunning гарантирует поиск в глобальной области
        if (!window.isTimerRunning) return;

        const teamBlock = document.getElementById(this.teamId);
        const movesCounter = teamBlock.querySelector('.team__moves-counter');
        let moves = parseInt(movesCounter.textContent);
        
        if (moves <= 0) return; 

        let moved = false;

        // Логика поворотов для универсального движения влево
        if (direction === 'right' || direction === 'left') {
            if (direction === 'right') this.reverseGrid();
            moved = this.slideGrid();
            if (direction === 'right') this.reverseGrid();
        } else {
            this.transposeGrid();
            if (direction === 'down') this.reverseGrid();
            moved = this.slideGrid();
            if (direction === 'down') this.reverseGrid();
            this.transposeGrid();
        }

        if (moved) {
            this.addTile();
            this.draw();
            movesCounter.textContent = moves - 1; // Уменьшаем ходы
        }
    }

    slideGrid() {
        let moved = false;
        for (let r = 0; r < 4; r++) {
            let oldRow = [...this.grid[r]];
            let row = this.grid[r].filter(v => v !== 0);
            for (let i = 0; i < row.length - 1; i++) {
                if (row[i] === row[i+1]) {
                    row[i] *= 2;
                    // Начисление очков в глобальный счёт команды
                    const scoreCounter = document.getElementById(this.teamId).querySelector('.team__score-counter');
                    scoreCounter.textContent = parseInt(scoreCounter.textContent) + row[i];
                    row.splice(i+1, 1);
                }
            }
            while (row.length < 4) row.push(0);
            this.grid[r] = row;
            if (JSON.stringify(oldRow) !== JSON.stringify(row)) moved = true;
        }
        return moved;
    }

    reverseGrid() { this.grid.forEach(row => row.reverse()); }
    transposeGrid() {
        this.grid = this.grid[0].map((_, i) => this.grid.map(row => row[i]));
    }
}

// Глобальные переменные для доступа из других файлов
window.game1 = new Game2048('team-1', 'team-1');
window.game2 = new Game2048('team-2', 'team-2');

// Слушатель клавиш
window.addEventListener('keydown', (e) => {
    // Список клавиш, которые мы хотим "перехватить"
    const keysToBlock = [
        'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 
        'Space', 'PageUp', 'PageDown'
    ];

    if (keysToBlock.includes(e.code)) {
        // Отключаем стандартное поведение браузера (скролл)
        e.preventDefault();
    }

    if (!window.isTimerRunning) return;
        switch(e.code) {
            // Команда 1
            case 'KeyW': window.game1.move('up'); break;
            case 'KeyS': window.game1.move('down'); break;
            case 'KeyA': window.game1.move('left'); break;
            case 'KeyD': window.game1.move('right'); break;
            // Команда 2
            case 'ArrowUp': window.game2.move('up'); break;
            case 'ArrowDown': window.game2.move('down'); break;
            case 'ArrowLeft': window.game2.move('left'); break;
            case 'ArrowRight': window.game2.move('right'); break;
        }
});