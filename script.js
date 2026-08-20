const games = [
    {
        id: 1,
        name: "Grand Theft Auto V",
        genre: "Action",
        platform: "PC",
        rating: 4.7,
        releaseDate: "September 17, 2013",
        developer: "Rockstar North",
        publisher: "Rockstar Games",
        description: "An open-world action game set in the fictional state of San Andreas, following three criminals whose lives become intertwined.",
        image: "images/gta5.jpg"
    },
    {
        id: 2,
        name: "Minecraft",
        genre: "Adventure",
        platform: "PC",
        rating: 4.8,
        releaseDate: "November 18, 2011",
        developer: "Mojang Studios",
        publisher: "Mojang Studios",
        description: "A sandbox game where players explore, gather resources, build structures, and survive in a procedurally generated world.",
        image: "images/minecraft.jpg"
    },
    {
        id: 3,
        name: "The Witcher 3",
        genre: "RPG",
        platform: "PC",
        rating: 4.9,
        releaseDate: "May 19, 2015",
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        description: "An open-world RPG following Geralt of Rivia as he searches for his adopted daughter while navigating a war-torn world.",
        image: "images/witcher3.jpg"
    },
    {
        id: 4,
        name: "Red Dead Redemption 2",
        genre: "Action",
        platform: "PC",
        rating: 4.9,
        releaseDate: "October 26, 2018",
        developer: "Rockstar Studios",
        publisher: "Rockstar Games",
        description: "An open-world western adventure following Arthur Morgan and the Van der Linde gang during the decline of the Wild West.",
        image: "images/rdr2.jpg"
    },
    {
        id: 5,
        name: "Elden Ring",
        genre: "RPG",
        platform: "PC",
        rating: 4.8,
        releaseDate: "February 25, 2022",
        developer: "FromSoftware",
        publisher: "Bandai Namco Entertainment",
        description: "A challenging open-world action RPG set in the mysterious Lands Between, featuring exploration, combat, and extensive character customization.",
        image: "images/elden-ring.jpg"
    },
    {
        id: 6,
        name: "FIFA 24",
        genre: "Sports",
        platform: "PC",
        rating: 4.3,
        releaseDate: "September 29, 2023",
        developer: "EA Sports",
        publisher: "Electronic Arts",
        description: "A football simulation game featuring real-world teams, players, competitions, and multiple game modes.",
        image: "images/fifa24.jpg"
    },
    {
        id: 7,
        name: "God of War",
        genre: "Action",
        platform: "PlayStation",
        rating: 4.8,
        releaseDate: "April 20, 2018",
        developer: "Santa Monica Studio",
        publisher: "Sony Interactive Entertainment",
        description: "Kratos and his son Atreus journey through the Norse realms while confronting gods, monsters, and their own past.",
        image: "images/god-of-war.jpg"
    },
    {
        id: 8,
        name: "Forza Horizon 5",
        genre: "Racing",
        platform: "Xbox",
        rating: 4.7,
        releaseDate: "November 5, 2021",
        developer: "Playground Games",
        publisher: "Xbox Game Studios",
        description: "An open-world racing game set in a vibrant representation of Mexico, featuring hundreds of cars and diverse racing events.",
        image: "images/forza5.jpg"
    },
    {
        id: 9,
        name: "Hogwarts Legacy",
        genre: "Adventure",
        platform: "PC",
        rating: 4.5,
        releaseDate: "February 10, 2023",
        developer: "Avalanche Software",
        publisher: "Warner Bros. Games",
        description: "An open-world action RPG set in the Wizarding World where players attend Hogwarts and uncover an ancient magical secret.",
        image: "images/hogwarts.jpg"
    },
    {
        id: 10,
        name: "Cyberpunk 2077",
        genre: "RPG",
        platform: "PC",
        rating: 4.4,
        releaseDate: "December 10, 2020",
        developer: "CD Projekt Red",
        publisher: "CD Projekt",
        description: "An open-world RPG set in Night City, where players take the role of V, a mercenary searching for a way to survive in a futuristic society.",
        image: "images/cyberpunk.jpg"
    },
    {
        id: 11,
        name: "The Last of Us Part I",
        genre: "Action",
        platform: "PlayStation",
        rating: 4.8,
        releaseDate: "September 2, 2022",
        developer: "Naughty Dog",
        publisher: "Sony Interactive Entertainment",
        description: "A story-driven action adventure following Joel and Ellie as they travel across a post-apocalyptic United States.",
        image: "images/last-of-us.jpg"
    },
    {
        id: 12,
        name: "Hades",
        genre: "Roguelike",
        platform: "PC",
        rating: 4.6,
        releaseDate: "September 17, 2020",
        developer: "Supergiant Games",
        publisher: "Supergiant Games",
        description: "A fast-paced roguelike dungeon crawler where Zagreus fights through the Underworld while attempting to escape from his father Hades.",
        image: "images/hades.jpg"
    },
    {
        id: 13,
        name: "Rocket League",
        genre: "Sports",
        platform: "PC",
        rating: 4.4,
        releaseDate: "July 7, 2015",
        developer: "Psyonix",
        publisher: "Psyonix",
        description: "A competitive game that combines football with rocket-powered cars, featuring fast-paced matches and aerial gameplay.",
        image: "images/rocket-league.jpg"
    },
    {
        id: 14,
        name: "Assassin's Creed Valhalla",
        genre: "Adventure",
        platform: "Xbox",
        rating: 4.2,
        releaseDate: "November 10, 2020",
        developer: "Ubisoft Montreal",
        publisher: "Ubisoft",
        description: "An open-world action adventure where players control Viking warrior Eivor during the Viking invasion of England.",
        image: "images/ac-valhalla.jpg"
    },
    {
        id: 15,
        name: "Counter-Strike 2",
        genre: "Shooter",
        platform: "PC",
        rating: 4.5,
        releaseDate: "September 27, 2023",
        developer: "Valve",
        publisher: "Valve",
        description: "A competitive tactical first-person shooter featuring team-based matches between terrorists and counter-terrorists.",
        image: "images/cs2.jpg"
    },
    {
        id: 16,
        name: "Sekiro: Shadows Die Twice",
        genre: "Action",
        platform: "PC",
        rating: 4.9,
        releaseDate: "March 22, 2019",
        developer: "FromSoftware",
        publisher: "Activision",
        description: "A challenging action adventure following a shinobi seeking revenge and attempting to rescue his kidnapped master.",
        image: "images/sekiro.jpg"
    },
    {
        id: 17,
        name: "Hollow Knight",
        genre: "Metroidvania",
        platform: "PC",
        rating: 4.8,
        releaseDate: "February 24, 2017",
        developer: "Team Cherry",
        publisher: "Team Cherry",
        description: "A hand-drawn exploration adventure set in the ruined underground kingdom of Hallownest, filled with enemies, secrets, and challenging bosses.",
        image: "images/hollow-knight.jpg"
    },
    {
        id: 18,
        name: "Gran Turismo 7",
        genre: "Racing",
        platform: "PlayStation",
        rating: 4.6,
        releaseDate: "March 4, 2022",
        developer: "Polyphony Digital",
        publisher: "Sony Interactive Entertainment",
        description: "A realistic racing simulator featuring a large collection of cars, tracks, customization options, and competitive racing.",
        image: "images/gran-turismo7.jpg"
    },
    {
        id: 19,
        name: "Resident Evil 4",
        genre: "Horror",
        platform: "PC",
        rating: 4.7,
        releaseDate: "March 24, 2023",
        developer: "Capcom",
        publisher: "Capcom",
        description: "A survival horror game following Leon S. Kennedy as he searches for the president's kidnapped daughter in a mysterious rural European region.",
        image: "images/resident-evil4.jpg"
    },
    {
        id: 20,
        name: "Baldur's Gate 3",
        genre: "RPG",
        platform: "PC",
        rating: 4.9,
        releaseDate: "August 3, 2023",
        developer: "Larian Studios",
        publisher: "Larian Studios",
        description: "A story-rich fantasy RPG based on Dungeons & Dragons, featuring exploration, turn-based combat, character choices, and branching narratives.",
        image: "images/baldurs-gate3.jpg"
    }
];

const card = document.querySelector(".games");

const searchBar = document.querySelector("#mySearch");
const searchBtn = document.querySelector("#search-button");
const home = document.querySelector(".home");

const genreSelect = document.getElementById("genre");
const platformSelect = document.getElementById("platform");
const sortSelect = document.getElementById("sort");

const filterButton = document.getElementById("filter-button");
const resetButton = document.getElementById("reset-button");

//create game cards
function createGameCard(game) {
    const { id, name, genre, platform, rating, image } = game;

    const child = document.createElement("div");

    child.dataset.id = id;

    child.innerHTML = `
        <img 
            class="game-image" 
            src="${image}" 
            alt="${name}"
        >

        <h3>${name}</h3>
        <p>Genre: ${genre}</p>
        <p>Platform: ${platform}</p>
        <p>Rating: ⭐ ${rating}</p>
    `;

    card.appendChild(child);
}

//show all games
function start() {
    card.innerHTML = "";
    genreSelect.value = "";
    platformSelect.value = "";
    sortSelect.value = "";
    games.forEach(game => {
        createGameCard(game);
    });
}



//game details
function showGameDetails(game) {
    const {
        name,
        genre,
        platform,
        rating,
        releaseDate,
        developer,
        publisher,
        description,
        image
    } = game;

    card.innerHTML = "";

    const details = document.createElement("div");

    details.classList.add("game-details");

    details.innerHTML = `
        <img 
            src="${image}" 
            alt="${name}"
        >

        <h3>${name}</h3>

        <p>Genre: ${genre}</p>
        <p>Platform: ${platform}</p>
        <p>Rating: ⭐ ${rating}</p>
        <p>Release Date: ${releaseDate}</p>
        <p>Developer: ${developer}</p>
        <p>Publisher: ${publisher}</p>
        <p>${description}</p>
    `;

    const backButton = document.createElement("button");

    backButton.textContent = "← Back";
    backButton.classList.add("back-button");

    backButton.addEventListener("click", start);

    details.appendChild(backButton);

    card.appendChild(details);
}



//finding game using id
function findGame(id) {
    return games.find(game => game.id === id);
}



//clicking on a card
card.addEventListener("click", function (e) {

    const clickedCard = e.target.closest("[data-id]");

    if (!clickedCard) {
        return;
    }

    const gameId = Number(clickedCard.dataset.id);

    const game = findGame(gameId);

    if (game) {
        showGameDetails(game);
    }
});



//search
function searchedGame(userInput) {

    const searchTerm = userInput.trim().toLowerCase();

    const results = games.filter(game =>
        game.name.toLowerCase().includes(searchTerm)
    );

    card.innerHTML = "";

    if (results.length === 0) {
        card.innerHTML = `
            <p class="no-results">
                No games found.
            </p>
        `;

        return;
    }

    results.forEach(game => {
        createGameCard(game);
    });
}


//performing search
function performSearch() {

    const userInput = searchBar.value;

    if (userInput.trim() === "") {
        start();
        return;
    }

    searchedGame(userInput);
}
//applying game filters
function applyGameFilters(genre, platform, sort){
    let neededGames = games;
    if (genre){
        neededGames = neededGames.filter(function(curr){
            return curr.genre.toLowerCase() === genre;
        })
    }
    if (platform){
         neededGames = neededGames.filter(function(curr){
            return curr.platform.toLowerCase() === platform;
        })
    }
    if (sort){
        if (sort === "ratinglh"){
            neededGames = [...neededGames].sort((a,b) => a.rating - b.rating);
        }
        else if (sort === "ratinghl"){
            neededGames = [...neededGames].sort((a,b) => b.rating - a.rating);
        }
        else{
            neededGames = [...neededGames].sort((a,b) => a.name.localeCompare(b.name));
        }
    }
    card.innerHTML = '';
    neededGames.forEach(game => {
        createGameCard(game);
    });
    
   
    
}
//putting filters 

filterButton.addEventListener('click',function(e){
    const selectedGenre = genreSelect.value;
    const selectedPlatform = platformSelect.value;
    const selectedSort = sortSelect.value;

    console.log('Genre:', selectedGenre);
    console.log('Platform:', selectedPlatform);
    console.log('Sort:', selectedSort);

    if (!selectedGenre && !selectedPlatform && !selectedSort) {
        alert('Please select at least one filter!');
        return;
    }

    
    applyGameFilters(selectedGenre, selectedPlatform, selectedSort);
})
//resetting filters
resetButton.addEventListener('click', function(){
   start();
})

searchBtn.addEventListener("click", function (e) {
    e.preventDefault();

    performSearch();
});


searchBar.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        performSearch();
    }
});


home.addEventListener("click", start);

//initial call
start();