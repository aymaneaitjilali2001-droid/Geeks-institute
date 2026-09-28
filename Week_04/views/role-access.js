const HOME_BY_ROLE = {
    admin: 'admin.html',
    librarian: 'librarian.html',
    member: 'member.html'
};

async function requireRole(...roles) {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return null;
    }

    const response = await fetch('/backend-api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
        return null;
    }

    const user = await response.json();
    if (!roles.includes(user.role)) {
        window.location.href = HOME_BY_ROLE[user.role] || 'login.html';
        return null;
    }

    return user;
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

function configureNavigation(user) {
    if (user?.role !== 'admin') {
        return;
    }

    document.querySelectorAll('.nav-links').forEach((navigation) => {
        if (navigation.querySelector('[data-users-link]')) {
            return;
        }

        const usersLink = document.createElement('a');
        usersLink.href = 'users.html';
        usersLink.textContent = 'Utilisateurs';
        usersLink.dataset.usersLink = 'true';

        const logoutButton = navigation.querySelector('[data-logout]');
        navigation.insertBefore(usersLink, logoutButton || null);
    });
}
