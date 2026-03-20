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
        title: "Chainsaw Man",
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

function displayAnime(currentData) {
    animeGrid.innerHTML = "";

    
    currentData.forEach(anime => {
        const watchedClass = anime.watched ? "watched" : "";
        const buttonText = anime.watched ? "Watched" : "Watch";
        
        const card = `
            <div class="card ${watchedClass}" data-id="${anime.id}">
                <img src="${anime.image}" alt="${anime.title}">
                <h3>${anime.title}</h3>
                <p class="anime-desc" style="display: none;">${anime.description}</p>
                <button class="detail-btn">Details</button>
                <button class="watch-btn">${buttonText}</button>
            </div>`;
        animeGrid.innerHTML += card;
    });

    
    const detailsButtons = document.querySelectorAll('.detail-btn');
    detailsButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.card');
            const description = card.querySelector('.anime-desc');
            description.style.display = (description.style.display === "none" || description.style.display === "") ? "block" : "none";
        });
    });

    const watchButtons = document.querySelectorAll('.watch-btn');
    watchButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.card');
            const animeId = parseInt(card.getAttribute('data-id'));
            
            
            const anime = data.find(a => a.id === animeId);
            anime.watched = !anime.watched;
            
            
            displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));
        });
    });
}

        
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

window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight'){
        if ((currentPage + 1) * itemsPerPage < data.length)
        {
            currentPage++;
            displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));
        }
    }
    else if (event.key === 'ArrowLeft'){
        if (currentPage > 0){
            currentPage--;
            displayAnime(data.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage));
        }
    }
})

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const descriptions = document.querySelectorAll('.anime-desc');
        descriptions.forEach(desc => {
            desc.style.display = 'none';
        })
    }
})








