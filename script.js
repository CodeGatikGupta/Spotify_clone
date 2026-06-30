// ------------------ All global elements --------------------

let crrSong = new Audio();
let crrAlbum = "";
const playBtn = document.querySelector("#playPause");
const nextBtn = document.querySelector("#nextSong");
const prevBtn = document.querySelector("#prevSong");
const songNameCnt = document.querySelector("#songDetails1 .songName");
const artistNameCnt = document.querySelector("#songDetails1 .songArtist");
const songTimeCnt = document.querySelector("#songDetails2 .songTime");
const seekBarCnt = document.querySelector("#seekBarCnt");
const seekBarCircle = document.querySelector("#seekBarCnt .circle");
const hamburger = document.querySelector("#hamburger");
const cross = document.querySelector("#cross");
const songsList = document.querySelector(".songsList");
const volumeIcon = document.querySelector("#volume");
const volumeSlider = document.querySelector("#volumeSlider");
const cardCnt = document.querySelector(".cardCnt");

// ------------------ Basic Functionality --------------------

const addThisSong = (songName) => {crrSong.pause();
  crrSong.currentTime = 0;
  crrSong.src = `songs_final/${crrAlbum}/${songName}.mp3`;
  // crrSong.play();
  // playBtn.src = "img/pause.svg";
  songNameCnt.innerText = songName;
  artistNameCnt.innerText = "Artist 1"; // Replace with actual artist name if available
};
const playThisSong = (songName) => {
  // crrSong.pause();
  // crrSong.currentTime = 0;
  // crrSong.src = `songs_final/${crrAlbum}/${songName}.mp3`;
  // crrSong.play();
  // playBtn.src = "img/pause.svg";
  // songNameCnt.innerText = songName;
  // artistNameCnt.innerText = "Artist 1"; // Replace with actual artist name if available
  addThisSong(songName);
  crrSong.play();
  playBtn.src = "img/pause.svg";
};

// ------------------ Imporant Functions  --------------------

async function getSongsList() {
  console.log(
    "Fetching songs list for album:",
    `http://127.0.0.1:5500/songs_final/${crrAlbum}`,
  );
  let fetched = await fetch(`http://127.0.0.1:5500/songs_final/${crrAlbum}`);
  let raw_data = await fetched.text();

  let div = document.createElement("div");
  div.innerHTML = raw_data;
  let A_s = div.getElementsByTagName("a");

  let songs = [];

  for (let i = 0; i < A_s.length; i++) {
    let a = A_s[i];

    if (a.href.endsWith(".mp3")) {
      let songName = a.href.split("/").pop();

      songName = songName.replace(/%20/g, " ");
      songName = songName.replace(/.mp3/g, "");

      songs.push(songName);
    }
  }
  return songs;
}
async function getAlbums() {
  console.log(
      "Fetching albums list:",
      `http://127.0.0.1:5500/songs_final`,
    );
  let fetched = await fetch(`http://127.0.0.1:5500/songs_final`);
  let raw_data = await fetched.text();

  let div = document.createElement("div");
  div.innerHTML = raw_data;
  let A_s = div.getElementsByTagName("a");

  let albums = [];

  for (let i = 0; i < A_s.length; i++) {
    let a = A_s[i];

    if (a.href.includes("songs_final/")) {
      let albumName = a.href.split("/").pop();
      albumName = albumName.replace(/%20/g, " ");
      albumName = albumName.replace(/.mp3/g, "");
      // console.log("Album found:", albumName);

      albums.push(albumName);
    }
  }
  return albums;
}

function addSongsToLibrary(songs) {
  songsList.innerHTML = "";
  for (const song of songs) {
    songsList.innerHTML += `<li>
              <div class="songCard">
                <div class="mainCnt">
                  <div class="imgCnt">
                    <img src="img/music.svg" class="invert" alt="Playlist" />
                  </div>
                  <div class="textCnt">
                    <h3>${song}</h3>
                    <p>Artist 1</p>
                  </div>
                </div>
                <div class="playCnt">
                  <img class="invert" src="img/play.svg" alt="Play" />
                </div>
              </div>
            </li>`;
  }
  Array.from(songsList.getElementsByTagName("li")).forEach((e) => {
    e.addEventListener("click", () => {
      let songName = e.querySelector(".textCnt h3").innerText.trim();
      playThisSong(songName);
    });
  });
}

// ------------------ playPuse Control --------------------

playBtn.addEventListener("click", () => {
  if (crrSong.src === "") {
    alert("Please select a song to play.");
    return;
  }
  if (crrSong.paused) {
    crrSong.play();
    playBtn.src = "img/pause.svg";
  } else {
    crrSong.pause();
    playBtn.src = "img/play.svg";
  }
});

// ------------------ Prev and Next Button Controls --------------------
prevBtn.addEventListener("click", async () => {
  let songs = await getSongsList();
  console.log("Prev button clicked");
  if (crrSong.src === "") {
    alert("Please select a song to play.");
    return;
  }
  let songName = crrSong.src.split("/").pop().replace(/%20/g, " ").replace(/.mp3/g, "");
  let index = songs.indexOf(songName);
  if (index > 0) {
    playThisSong(songs[index - 1]);
  }
});

nextBtn.addEventListener("click", async () => {
  let songs = await getSongsList();
  if (crrSong.src === "") {
    alert("Please select a song to play.");
    return;
  }
  let songName = crrSong.src.split("/").pop().replace(/%20/g, " ").replace(/.mp3/g, "");
  let index = songs.indexOf(songName);

  if (index < songs.length - 1) {
    playThisSong(songs[index + 1]);
  }
});
// ------------------ SeekBar and circle controls --------------------

function formatTime(seconds) {
  if (isNaN(seconds)) {
    return "0:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

crrSong.addEventListener("timeupdate", () => {
  // console.log(crrSong.currentTime, crrSong.duration);
  songTimeCnt.innerText = `${formatTime(crrSong.currentTime)} / ${formatTime(crrSong.duration)}`;
  seekBarCircle.style.left = `${(crrSong.currentTime / crrSong.duration) * (seekBarCnt.offsetWidth - seekBarCircle.offsetWidth)}px`;
});

seekBarCnt.addEventListener("click", (e) => {
  console.log(e.offsetX, seekBarCnt.offsetWidth);
  seekBarCircle.style.left = `${(e.offsetX / seekBarCnt.offsetWidth) * (seekBarCnt.offsetWidth - seekBarCircle.offsetWidth)}px`;
  crrSong.currentTime = (e.offsetX / seekBarCnt.offsetWidth) * crrSong.duration;
});

// ------------------ Hamburger controls --------------------
hamburger.addEventListener("click", () => {
  console.log("Hamburger clicked");
  const leftCnt = document.querySelector(".left");
  leftCnt.style.left = "0%";
  cross.style.display = "block";
});
cross.addEventListener("click", () => {
  console.log("Cross clicked");
  const leftCnt = document.querySelector(".left");
  leftCnt.style.left = "-120%";
  cross.style.display = "none";
});

// ------------------ Volume Slider --------------------

volumeSlider.addEventListener("input", () => {
  crrSong.volume = volumeSlider.value / 100;
  if (crrSong.volume === 0) {
    volumeIcon.src = "img/mute.svg";
  } else {
    volumeIcon.src = "img/volume.svg";
  }
});

volumeIcon.addEventListener("click", () => {
  if (crrSong.volume > 0) {
    crrSong.volume = 0;
    volumeSlider.value = 0;
    volumeIcon.src = "img/mute.svg";
  } else {
    crrSong.volume = 0.5; // Set to a default volume level
    volumeSlider.value = 50;
    volumeIcon.src = "img/volume.svg";
  }
});

// ------------------ Functions to execute at start of code --------------------
async function processAlbum(album) {
  crrAlbum = album;
  let songs = await getSongsList();
  addSongsToLibrary(songs);
  playThisSong(songs[0]);
}

async function main() {
  // add cards 
  let albums = await getAlbums();
  cardCnt.innerHTML = "";
  for (const album of albums) {
    let jsonData = await fetch(`songs_final/${album}/info.json`);
    let albumData = await jsonData.json();
    cardCnt.innerHTML += ` <div data-album="${album}" class="card">
              <div class="imgCnt">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="32" cy="32" r="32" fill="#1DB954" />
                  <path d="M43 32L26 42.3923V21.6077L43 32Z" fill="black" />
                </svg>
                <img
                  src="songs_final/${album}/cover.jpg"
                  alt="${albumData.title}"
                />
              </div>

              <div class="textCnt">
                <h2>${albumData.title}</h2>
                <p>
                  ${albumData.description}
                </p>
              </div>
            </div>`;
  }
    

  // processAlbum("a");
  Array.from(document.querySelectorAll(".card")).forEach((card) => {
    card.addEventListener("click", () => {
      let album = card.getAttribute("data-album");
      processAlbum(album);
    });
  });
  crrAlbum = albums[0];
  let songs = await getSongsList();
  addSongsToLibrary(songs);
  addThisSong(songs[0]);
  
}

main();
