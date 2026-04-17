/*--------------------
Vars
--------------------*/
let progress = 10
let startX = 0
let active = 0
let isDown = false

/*--------------------
Contants
--------------------*/
const speedWheel = 0.02
const speedDrag = -0.1

/*--------------------
Get Z
--------------------*/
const getZindex = (array, index) => (array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i)))

/*--------------------
Items
--------------------*/
const $items = document.querySelectorAll('.carousel-item')
const $cursors = document.querySelectorAll('.cursor')

const displayItems = (item, index, active) => {
  const zIndex = getZindex([...$items], active)[index]
  item.style.setProperty('--zIndex', zIndex)
  item.style.setProperty('--active', (index-active)/$items.length)
}

/*--------------------
Animate
--------------------*/
const animate = () => {
  progress = Math.max(0, Math.min(progress, 100))
  active = Math.floor(progress/100*($items.length-1))
  
  $items.forEach((item, index) => displayItems(item, index, active))
}
animate()

/*--------------------
Click on Items
--------------------*/
$items.forEach((item, i) => {
  item.addEventListener('click', () => {
    progress = (i/$items.length) * 100 + 10
    animate()
  })
})

/*--------------------
Handlers
--------------------*/
const handleWheel = e => {
  const wheelProgress = e.deltaY * speedWheel
  progress = progress + wheelProgress
  animate()
}

const handleMouseMove = (e) => {
  if (e.type === 'mousemove') {
    $cursors.forEach(($cursor) => {
      $cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    })
  }
  if (!isDown) return
  const x = e.clientX || (e.touches && e.touches[0].clientX) || 0
  const mouseProgress = (x - startX) * speedDrag
  progress = progress + mouseProgress
  startX = x
  animate()
}

const handleMouseDown = e => {
  isDown = true
  startX = e.clientX || (e.touches && e.touches[0].clientX) || 0
}

const handleMouseUp = () => {
  isDown = false
}


function togglePlay() {
  const video = document.getElementById('videoPlayer');
  const playButton = document.getElementById('playButton');

  if (video.style.display === 'none') {
      video.style.display = 'block'; // Show video
      playButton.style.display = 'none'; // Hide button
      video.src += "?autoplay=1"; // Autoplay video
  }
}

/*--------------------
Listeners
--------------------*/
document.addEventListener('mousewheel', handleWheel)
document.addEventListener('mousedown', handleMouseDown)
document.addEventListener('mousemove', handleMouseMove)
document.addEventListener('mouseup', handleMouseUp)
document.addEventListener('touchstart', handleMouseDown)
document.addEventListener('touchmove', handleMouseMove)
document.addEventListener('touchend', handleMouseUp)



const audio = document.getElementById('myAudio');
const playPauseButton = document.getElementById('playPauseButton');
const nextButton = document.getElementById('nextButton');

// Playlist (add as many songs as you want)
const songs = [
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362391/girl-I-NeedYou_xzlfhc.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362391/Mere-Nishan_dum7vt.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362390/Bairan-t_endxwd.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776366017/pal-pal-dil_l70nrw.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362391/ishq-bulava_gqvdwz.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362390/bargad_nbo1rg.mp3",
  "https://res.cloudinary.com/durm9ztuw/video/upload/v1776362390/Janam-Janam_jvsh1s.mp3"
];

let currentSongIndex = 0;

// Load first song
audio.src = songs[currentSongIndex];

// Play / Pause
playPauseButton.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playPauseButton.textContent = 'Pause';
  } else {
    audio.pause();
    playPauseButton.textContent = 'Play';
  }
});

// Next Song
nextButton.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length; // loop playlist
  audio.src = songs[currentSongIndex];
  audio.load();
  audio.play();
  playPauseButton.textContent = 'Pause';
});

// Auto play next when current ends
audio.addEventListener('ended', () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  audio.src = songs[currentSongIndex];
  audio.load();
  audio.play();
});

function checkScreenWidth() {
  const maxPhoneWidth = 768; // Typical max width for phones
  if (window.innerWidth > maxPhoneWidth) {
      alert("Welome Baby..❤️😘 Happy Birthday!!");
  }
}

window.onload = checkScreenWidth;