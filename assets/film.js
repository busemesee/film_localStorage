document.addEventListener('DOMContentLoaded', function() {
    loadFilms();
});
document.getElementById('film-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const title    = document.getElementById('title').value;
    const director = document.getElementById('director').value;
    const url      = document.getElementById('url').value;
    if (title === '' || director === '' || url === '') {
        alert('Please fill in all fields!');
        return;
    }
    const newFilm = {
        title: title,
        director: director,
        url: url
    };
    saveFilm(newFilm);
    addFilmToTable(newFilm);
    showMessage();
    document.getElementById('film-form').reset();
});
document.getElementById('films').addEventListener('click', function(e) {
    if (e.target.classList.contains('delete-film')) {
        e.preventDefault();
        const row = e.target.closest('tr');
        const filmTitle = row.querySelector('.film-title').textContent;
        deleteFromStorage(filmTitle);
        row.remove();
    }
});
document.getElementById('clear-films').addEventListener('click', function(e) {
    e.preventDefault();
    localStorage.removeItem('films');
    document.getElementById('films').innerHTML = '';
});
function saveFilm(film) {
    const films = getFilmsFromStorage();
    films.push(film);
    localStorage.setItem('films', JSON.stringify(films));
}
function getFilmsFromStorage() {
    if (localStorage.getItem('films') === null) {
        return [];
    }
    return JSON.parse(localStorage.getItem('films'));
}
function loadFilms() {
    const films = getFilmsFromStorage();
    films.forEach(function(film) {
        addFilmToTable(film);
    });
}
function addFilmToTable(film) {
    const tbody = document.getElementById('films');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><img src="${film.url}" class="img-fluid img-thumbnail" style="width:80px;"></td>
        <td class="film-title">${film.title}</td>
        <td>${film.director}</td>
        <td><a href="#" class="btn btn-danger delete-film">Delete</a></td>
    `;
    tbody.appendChild(row);
}
function deleteFromStorage(filmTitle) {
    let films = getFilmsFromStorage();
    films = films.filter(function(film) {
        return film.title !== filmTitle;
    });
    localStorage.setItem('films', JSON.stringify(films));
}
function showMessage() {
    const message = document.querySelector('.table-message');
    message.style.display = 'block';
    setTimeout(function() {
        message.style.display = 'none';
    }, 2000);
}