const form = document.querySelector('form');
const input = document.getElementById('input');
const tasksList = document.querySelector('.tasks');

// Add task on form submit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (input.value.trim() === '') return;
    
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${input.value}</span>
        <div class="task-buttons">
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;
    
    // Complete button
    li.querySelector('.complete-btn').addEventListener('click', () => {
        li.classList.toggle('completed');
    });
    
    // Delete task
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
    
    tasksList.appendChild(li);
    input.value = '';
    input.focus();
});