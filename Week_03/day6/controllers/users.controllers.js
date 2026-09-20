const getAllUsers = async (req, res) => {
    res.json({ message: 'Users fetched successfully' , users: req.user });
};


const updateUser = async (req, res) => {
    res.json({ message: 'User updated successfully' });
};

const deleteUser = async (req, res) => {
    res.json({ message: 'User deleted successfully' });
};

const getUserById = async (req, res) => {
    res.json({ message: 'User fetched successfully' });
};

export { getAllUsers, updateUser, deleteUser, getUserById };