const padGrid = document.querySelector('.pad-grid');
const pads = document.querySelectorAll('.pad');
const windowInfo = document.querySelector('#window-info');
const sessionTimerDisplay = document.querySelector('#session-timer');
const metronomeBtn = document.querySelector('#metronome-btn');
const visualIndicator = document.querySelector('#visual-indicator');
const appHeader = document.querySelector('.app-header');
let metronomeInterval = null;
let isMetronomePlaying = false;
const metronomeBPM = 120;
const sessionStartTime = new Date();
const updateSessionTimer = () => {
    const now = new Date();
    const diffInSeconds = Math.floor((now - sessionStartTime) / 1000);
    const minutes = String(Math.floor(diffInSeconds / 60)).padStart(2, '0');
    const seconds = String(diffInSeconds % 60).padStart(2, '0');
    sessionTimerDisplay.textContent = `${minutes}:${seconds}`;
};
setInterval(updateSessionTimer, 1000); 
const triggerPad = (padElement) => {
    if (!padElement) return;
    document.querySelectorAll('.pad-video').forEach(vid => {
        vid.pause();
        const match = vid.src.match(/#t=([\d.]+)/);
        vid.currentTime = match ? parseFloat(match[1]) : 0; 
        const parentPad = vid.closest('.pad');
        parentPad.classList.remove('playing');
    });
    const videoEl = padElement.querySelector('video');
    if (videoEl) {
        const match = videoEl.src.match(/#t=([\d.]+)/);
        videoEl.currentTime = match ? parseFloat(match[1]) : 0; 
        videoEl.play();
        videoEl.onended = () => {
            padElement.classList.remove('playing');
        };
    }
    padElement.classList.add('playing');
    const randomColor = `hsl(${Math.floor(Math.random() * 360)}, 80%, 50%)`;
    visualIndicator.style.backgroundColor = randomColor;

};
padGrid.addEventListener('click', (event) => {
    const clickedPad = event.target.closest('.pad');
    if (clickedPad) {
        triggerPad(clickedPad);
    }
});
window.addEventListener('keydown', (event) => { 
    event.preventDefault();   
    const padElement = document.querySelector(`.pad[data-key="${event.key}"]`);
    if (padElement && !padElement.classList.contains('playing')) {
        triggerPad(padElement);
    }
});
const handleResize = () => {
    windowInfo.textContent = `Rozdzielczość: ${window.innerWidth} x ${window.innerHeight}`;
};
window.addEventListener('resize', handleResize);
handleResize(); 
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        appHeader.style.backgroundColor = 'rgba(30, 30, 30, 0.8)';
    } else {
        appHeader.style.backgroundColor = 'var(--panel-bg)';
    }
});
const toggleMetronome = () => {
    isMetronomePlaying = !isMetronomePlaying;
    const tickAudio = document.getElementById('metronom');
    if (isMetronomePlaying) {
        metronomeBtn.classList.add('metronome-active');
        const intervalMs = (60 / metronomeBPM) * 1000;
        document.querySelector('.led').style.animationDuration = `${intervalMs / 1000}s`;
        metronomeInterval = setInterval(() => {
            if(tickAudio) {
                tickAudio.currentTime = 0;
                tickAudio.play().catch(e => {}); 
            }
        }, intervalMs);
    } else {
        metronomeBtn.classList.remove('metronome-active');
        clearInterval(metronomeInterval);
    }
};
metronomeBtn.addEventListener('click', toggleMetronome);

window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault();
        toggleMetronome();
    }
});