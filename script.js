data = [
    {
        id: 1,
        title: "Jujutsu Kaisen",
        description: "A high school student gets involved in the world of curses and sorcery.",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
        watched: false
    },
    {
        id: 2,
        title: "ChainsawMan",
        description: "A young man becomes a devil hunter after merging with a chainsaw devil.",
        image: "https://www.knihydobrovsky.cz/thumbs/book-detail/mod_eshop/produkty/412660110/3.jpg",
        watched: false
    },
    {
        id: 3,
        title: "Dandadan",
        description: "A young girl discovers a mysterious creature in her home.",
        image: "https://m.media-amazon.com/images/M/MV5BYWFhOWMxNTYtZThiMi00ZmQ5LTlmODktN2QwNzUyZjMyZGQzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        watched: false
    },
    {
        id: 4,
        title: "Blue lock",
        description: "A soccer player is recruited into a special training program to become the best striker in the world.",
        image: "https://upload.wikimedia.org/wikipedia/en/c/c6/Blue_Lock_manga_volume_1.png",
        watched: false
    },
    {
        id: 5,
        title: "One piece",
        description: "A group of pirates search for the ultimate treasure, the One Piece.",
        image: "https://upload.wikimedia.org/wikipedia/en/9/90/One_Piece%2C_Volume_61_Cover_%28Japanese%29.jpg",
        watched: false
    },
    {
        id: 6,
        title: "Attack on Titan",
        description: "Humanity fights for survival against giant humanoid creatures called Titans.",
        image: "https://www.knihydobrovsky.cz/thumbs/book-detail/mod_eshop/produkty/492632322/attack-on-titan-4.jpg",
        watched: false
    }
]

const animeGrid = document.getElementById('anime-grid');

function displayAnime(data) {
    animeGrid.innerHTML = "";

    data.forEach(anime => {
        const card = `<div class="card">
            <img src="${anime.image}" alt="${anime.title}">
            <h3>${anime.title}</h3>
            <p>${anime.description}</p>
            <button class="watch-btn">${anime.watched ? "Watched" : "Watch"}</button>
        </div>`;
        animeGrid.innerHTML += card;
    })};


let currentPage = 0;
const itemsPerPage = 3;

displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

nextBtn.addEventListener('click', () => {
    if ((currentPage + 1) * itemsPerPage < data.length) {
        currentPage++;
        displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));
    }

});
prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));
    }
});








