document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('userTableBody');
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

    if (users.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-state">
                    No users registered yet.
                </td>
            </tr>
        `;
        return;
    }

    users.forEach(user => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${escapeHTML(user.firstName)} ${escapeHTML(user.lastName)}</td>
            <td>${escapeHTML(user.email)}</td>
            <td>${escapeHTML(user.phone)}</td>
            <td>${escapeHTML(user.gender)}</td>
            <td>${escapeHTML(user.dob)}</td>
            <td>${escapeHTML(user.address)}</td>
        `;
        
        tableBody.appendChild(row);
    });

    // Simple XSS prevention
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag])
        );
    }
});
