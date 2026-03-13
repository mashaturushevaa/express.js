import express from 'express';

const app = express();
const PORT = 3000;

// Middleware для розпізнавання вхідних даних у форматі JSON
app.use(express.json());

// Використовуємо пам'ять для зберігання задач (як вказано в завданні)
const tasks = [];
let nextId = 1; // Змінна для автоматичної генерації унікальних ID

// 1. GET /tasks - повернення списку всіх задач
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

// 2. GET /tasks/:id - перегляд задачі по id
app.get('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ error: "Задачу не знайдено" });
    }
    res.status(200).json(task);
});

// 3. POST /tasks - додавання задачі
app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Поле 'title' є обов'язковим" });
    }

    const newTask = {
        id: nextId++,
        title: title
    };
    
    tasks.push(newTask);
    res.status(201).json(newTask); // 201 - Created
});

// 4. PATCH /tasks/:id - оновлення задачі по id
app.patch('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const { title } = req.body;
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ error: "Задачу не знайдено" });
    }

    if (title) {
        task.title = title;
    }

    res.status(200).json(task);
});

// 5. DELETE /tasks/:id - видалення задачі по id
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: "Задачу не знайдено" });
    }

    // Видаляємо 1 елемент з масиву
    tasks.splice(taskIndex, 1);
    res.status(204).send(); // 204 - No Content (успішно видалено)
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`API Сервер запущено на http://localhost:${PORT}`);
});