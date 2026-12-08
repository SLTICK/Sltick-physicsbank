function enroll(lessonName, price) {
    alert(`ඔබ "${lessonName}" (Rs. ${price}) පාඨමාලාව සඳහා තෝරාගෙන ඇත.`);
}

function unlockAllPapers() {
    alert('All-Access Pass සක්‍රිය කිරීම සඳහා ගෙවුම් පිටුව වෙත යොමු කෙරේ.');
}

function filterPapers() {
    const query = document.getElementById('paperSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.paper-card');
    cards.forEach(card => {
        const year = card.getAttribute('data-year');
        if (year.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Generate Past Papers dynamically if on pastpapers.html
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('papersGrid');
    if (grid) {
        for (let year = 2026; year >= 1980; year--) {
            const card = document.createElement('div');
            card.className = 'paper-card';
            card.setAttribute('data-year', year.toString());
            card.innerHTML = `
                <h4>A/L Physics ${year}</h4>
                <p>Rs. 1,500</p>
                <button class="btn btn-sm" onclick="enroll('Past Paper ${year}', 1500)">මිලදී ගන්න</button>
            `;
            grid.appendChild(card);
        }
    }
});
