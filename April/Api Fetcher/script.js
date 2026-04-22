document.getElementById('fetchData').addEventListener('click', () => {
    fetch('./json.txt')
        .then(response => response.json())
        .then(data => {
            displayData(data);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            document.getElementById('dataContainer').innerHTML = '<p style="color: red;">Error loading data!</p>';
        });
});

function displayData(data) {
    const container = document.getElementById('dataContainer');
    container.innerHTML = '';

    if (data.status === 'success' && data.data) {
        data.data.forEach(user => {
            const card = createUserCard(user);
            container.appendChild(card);
        });
    }
}

function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';

    const statusClass = user.isActive ? 'active' : 'inactive';
    const statusText = user.isActive ? 'Active' : 'Inactive';

    card.innerHTML = `
        <div class="user-header">
            <div class="user-name">${user.name}</div>
            <span class="status ${statusClass}">${statusText}</span>
        </div>
        <div class="user-info">
            <div class="info-item"><span class="info-label">Email:</span> ${user.email}</div>
            <div class="info-item"><span class="info-label">Role:</span> ${user.role}</div>
            <div class="info-item"><span class="info-label">Location:</span> ${user.location}</div>
        </div>
        <div class="skills">
            <div class="skills-title">Skills:</div>
            ${user.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
        <div class="projects">
            <div class="projects-title">Projects:</div>
            ${user.projects.map(project => `
                <div class="project-item">
                    <span>${project.title}</span>
                    <span class="project-status ${project.completed ? 'completed' : 'pending'}">
                        ${project.completed ? 'Completed' : 'Pending'}
                    </span>
                </div>
            `).join('')}
        </div>
    `;

    return card;
}