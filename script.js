let songs = [
  {
    title: "Song 1",
    artist: "Tanishk Bagchi",
    src: "songs/song1.mp3"
  },
  {
    title: "Song 2",
    artist: "Arijit Singh",
    src: "songs/song2.mp3"
  }
];

let currentSong = 0;
let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");

function loadSong(index) {
  audio.src = songs[index].src;
  title.innerText = songs[index].title;
  artist.innerText = songs[index].artist;
}

function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
}

/* Progress Bar */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Volume Control */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Auto Play */
audio.addEventListener("ended", nextSong);

/* Initial Load */
loadSong(currentSong);