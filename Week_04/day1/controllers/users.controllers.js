import User from '../models/User.js';

export const getUsers = async (req, res) => {
    try {
        const filter = req.user.role === 'librarian'
            ? { role: 'member' }
            : (req.query.role ? { role: req.query.role } : {});
        const users = await User.find(filter)
            .select('-password_hash')
            .sort({ createdAt: -1 });

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const allowedRoles = ['admin', 'librarian', 'member'];
        const { role } = req.body;

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({ message: 'Invalid role' });
        }

        if (req.params.id === req.user.userId && role !== 'admin') {
            return res.status(400).json({ message: 'An admin cannot remove their own admin role' });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true, runValidators: true }
        ).select('-password_hash');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
