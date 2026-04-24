function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.add('d-none'); // For Bootstrap sections
        p.classList.remove('active'); // For Custom sections
    });

    // Show the selected page
    const target = document.getElementById(pageId);
    if (pageId === 'home' || pageId === 'detail') {
        target.classList.add('active');
    } else {
        target.classList.remove('d-none');
    }
}

function showDetail(name, role, bio) {
    document.getElementById('detail-name').innerText = name;
    document.getElementById('detail-role').innerText = role;
    document.getElementById('detail-bio').innerText = bio;
    showPage('detail');
}