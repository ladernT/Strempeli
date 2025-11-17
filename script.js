document.addEventListener('DOMContentLoaded', () => {
    const moviePosters = document.querySelectorAll('.movie-poster');
    const videoPlayer = document.createElement('video');
    const main = document.querySelector('main');

    videoPlayer.setAttribute('controls', true);
    videoPlayer.style.display = 'none';
    videoPlayer.style.width = '100%';
    main.appendChild(videoPlayer);

    moviePosters.forEach(poster => {
        poster.addEventListener('click', () => {
            const movieUrl = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
            videoPlayer.src = movieUrl;
            videoPlayer.style.display = 'block';
            videoPlayer.play();
        });
    });
});
