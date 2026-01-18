const songs = [
    "music/song1.mp3",
    "music/song2.mp3",
    "music/song3.mp3"
];

const titles = ["Song 1", "Song 2", "Song 3"];

let currentSong = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("song-title");

function playPause() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    audio.src = songs[currentSong];
    title.innerText = titles[currentSong];
    audio.play();
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    audio.src = songs[currentSong];
    title.innerText = titles[currentSong];
    audio.play();
}

function setVolume(value) {
    audio.volume = value;
}
