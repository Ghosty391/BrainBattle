class SnakeGame {
    constructor(canvasId, teamId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        this.teamId = teamId;
        
        this.config = {
            step: 0,
            maxStep: 8, // Скорость змейки
            sizeCell: 16,
            sizeBerry: 4
        };

        this.reset();
        this.animate();
    }

    reset() {
        // Начальная позиция змейки
        this.snake = {
            x: 160,
            y: 160,
            dx: this.config.sizeCell,
            dy: 0,
            tails: [],
            maxTails: 3
        };
        this.randomPositionBerry();
    }

    randomPositionBerry() {
        // Рандом ягодки строго по сетке 16px
        this.berry = {
            x: Math.floor(Math.random() * (this.canvas.width / this.config.sizeCell)) * this.config.sizeCell,
            y: Math.floor(Math.random() * (this.canvas.height / this.config.sizeCell)) * this.config.sizeCell
        };
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // ПРОВЕРКА: Таймер должен быть в window.isTimerRunning
        if (!window.isTimerRunning) return;

        if (++this.config.step < this.config.maxStep) return;
        this.config.step = 0;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.drawBerry();
        this.updateSnake();
    }

    drawBerry() {
        this.ctx.beginPath();
        this.ctx.fillStyle = "#FA0556"; // Красная ягода
        this.ctx.arc(
            this.berry.x + (this.config.sizeCell / 2), 
            this.berry.y + (this.config.sizeCell / 2), 
            this.config.sizeBerry, 0, 2 * Math.PI
        );
        this.ctx.fill();
    }

    updateSnake() {
        this.snake.x += this.snake.dx;
        this.snake.y += this.snake.dy;

        // Границы
        if (this.snake.x < 0) this.snake.x = this.canvas.width - this.config.sizeCell;
        else if (this.snake.x >= this.canvas.width) this.snake.x = 0;

        if (this.snake.y < 0) this.snake.y = this.canvas.height - this.config.sizeCell;
        else if (this.snake.y >= this.canvas.height) this.snake.y = 0;

        // Движение хвоста
        this.snake.tails.unshift({ x: this.snake.x, y: this.snake.y });
        if (this.snake.tails.length > this.snake.maxTails) {
            this.snake.tails.pop();
        }

        this.snake.tails.forEach((el, index) => {
            // Рисуем сегмент
            this.ctx.fillStyle = (index === 0) ? "#FA0556" : "#A00034";
            this.ctx.fillRect(el.x, el.y, this.config.sizeCell - 1, this.config.sizeCell - 1);

            // Проверка на ягоду
            if (el.x === this.berry.x && el.y === this.berry.y) {
                this.snake.maxTails++;
                this.addScore(10); 
                this.randomPositionBerry();
            }

            // Проверка на столкновение с собой
            for (let i = index + 1; i < this.snake.tails.length; i++) {
                if (el.x === this.snake.tails[i].x && el.y === this.snake.tails[i].y) {
                    this.reset();
                }
            }
        });
    }

    addScore(points) {
        const scoreElement = document.querySelector(`#${this.teamId} .team__score-counter`);
        if (scoreElement) {
            scoreElement.textContent = parseInt(scoreElement.textContent) + points;
        }
    }

    changeDirection(dir) {
        if (dir === 'up' && this.snake.dy === 0) { this.snake.dy = -this.config.sizeCell; this.snake.dx = 0; }
        if (dir === 'down' && this.snake.dy === 0) { this.snake.dy = this.config.sizeCell; this.snake.dx = 0; }
        if (dir === 'left' && this.snake.dx === 0) { this.snake.dx = -this.config.sizeCell; this.snake.dy = 0; }
        if (dir === 'right' && this.snake.dx === 0) { this.snake.dx = this.config.sizeCell; this.snake.dy = 0; }
    }
}

// Инициализация
window.snakeGame1 = new SnakeGame('canvas-team-1', 'team-1');
window.snakeGame2 = new SnakeGame('canvas-team-2', 'team-2');

// Управление кнопками
window.addEventListener('keydown', (e) => {
    if (!window.isTimerRunning) return;

    // Команда 1 (WASD)
    if (e.code === 'KeyW') window.snakeGame1.changeDirection('up');
    if (e.code === 'KeyS') window.snakeGame1.changeDirection('down');
    if (e.code === 'KeyA') window.snakeGame1.changeDirection('left');
    if (e.code === 'KeyD') window.snakeGame1.changeDirection('right');

    // Команда 2 (Стрелки)
    if (e.code === 'ArrowUp') window.snakeGame2.changeDirection('up');
    if (e.code === 'ArrowDown') window.snakeGame2.changeDirection('down');
    if (e.code === 'ArrowLeft') window.snakeGame2.changeDirection('left');
    if (e.code === 'ArrowRight') window.snakeGame2.changeDirection('right');
    
    // Блокируем скролл для стрелок
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
});