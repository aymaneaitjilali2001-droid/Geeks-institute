const getAllTasks = async (req, res) => {
    res.json({ message: 'Tasks fetched successfully' });
};

const createTask = async (req, res) => {
    res.json({ message: 'Task created successfully' });
};

const updateTask = async (req, res) => {
    res.json({ message: 'Task updated successfully' });
};

const deleteTask = async (req, res) => {
    res.json({ message: 'Task deleted successfully' });
};

const getTaskById = async (req, res) => {
    res.json({ message: 'Task fetched successfully' });
};

export { getAllTasks, createTask, updateTask, deleteTask, getTaskById };