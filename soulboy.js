
// 初始化音乐播放器
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const playerContainer = document.getElementById('player-container');
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const progress = document.getElementById('progress');
    const currentTimeDisplay = document.getElementById('current-time-display');
    const durationDisplay = document.getElementById('duration');
    const volumeSlider = document.getElementById('volume-slider');
    const playlist = document.getElementById('playlist');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const albumArt = document.getElementById('album-art');
    const currentTimeElement = document.getElementById('current-time');
   
    
    // 创建音频上下文
    const audio = new Audio();
    audio.volume = volumeSlider.value;
    
    // 示例音乐数据
     const musicData = [
       {
            title: "Prologue",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/01-Prologue.mp3",
            duration: "3:35"
        },
        {
            title: "妹妹",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/02-妹妹.mp3",
            duration: "4:19"
        },
        {
            title: "春风吹",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/03-春风吹.mp3",
            duration: "3:45"
        },
          {
            title: "每天每天",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/04-每天每天.mp3",
            duration: "4:06"
        },
        {
            title: "女人",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src:"课程考核6.23/MP3/2005-Soulboy[mp3]/05-女人.mp3",
            duration: "3:59"
        },
        {
            title: "叫我怎么说",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/06-叫我怎么说.mp3",
            duration: "3:36"
        },
        {
            title: "哪怕",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/07-哪怕.mp3",
            duration: "4:48"
        },
        {
            title: "南音",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/08-南音.mp3",
            duration: "3:31"
        },
        {
            title: "我们能不能",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/09-我们能不能.mp3",
          
            duration: "4:07"
        },
        {
            title: "跳",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/10-跳.mp3",
            duration: "4:19"
        },
        {
            title: "总结",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/11-总结.mp3",
            duration: "3:18"
        },
          {
            title: "赶场",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/12-赶场.mp3",
          
            duration: "4:07"
        },
        {
            title: "等著你回来",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/13-等著你回来.mp3",
            duration: "4:19"
        },
        {
            title: "认识你",
            artist: "方大同",
            cover: "images/soulboy.jpg",
            src: "课程考核6.23/MP3/2005-Soulboy[mp3]/14-认识你 (hidden track).mp3",
            duration: "3:18"
        }
    ];
    
    let currentSongIndex = 0;
    let isPlaying = false;
    
    // 初始化播放列表
    function initPlaylist() {
        playlist.innerHTML = '';
        musicData.forEach((song, index) => {
            const li = document.createElement('li');
            li.dataset.index = index;
            
            li.innerHTML = `
                <div class="album-thumb" style="background-image: url('${song.cover}')"></div>
                <div class="song-details">
                    <div class="title">${song.title}</div>
                    <div class="artist">${song.artist}</div>
                </div>
                <div class="song-duration">${song.duration}</div>
            `;
            
            li.addEventListener('click', () => {
                loadSong(index);
                playSong();
            });
            
            playlist.appendChild(li);
        });
    }
    
    // 加载歌曲
    function loadSong(index) {
        const song = musicData[index];
        audio.src = song.src;
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        albumArt.style.backgroundImage = `url('${song.cover}')`;
        
        // 更新播放列表中的当前歌曲
        document.querySelectorAll('#playlist li').forEach((li, i) => {
            if (i === index) {
                li.classList.add('playing');
            } else {
                li.classList.remove('playing');
            }
        });
        
        currentSongIndex = index;
    }
    
    // 播放歌曲
    function playSong() {
        isPlaying = true;
        playerContainer.classList.add('playing');
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        audio.play();
        
        // 更新时间显示
        updateCurrentTime();
    }
    
    // 暂停歌曲
    function pauseSong() {
        isPlaying = false;
        playerContainer.classList.remove('playing');
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        audio.pause();
    }
    
    // 切换播放/暂停
    function togglePlay() {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    }
    
    // 上一首
    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = musicData.length - 1;
        }
        loadSong(currentSongIndex);
        playSong();
    }
    
    // 下一首
    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex > musicData.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        playSong();
    }
    
    // 更新进度条
    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width  `${progressPercent}%`;
        
        // 更新时间显示
       currentTimeDisplay.textContent = formatTime(currentTime);
    }
    
    // 设置进度条
    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        
        audio.currentTime = (clickX / width) * duration;
    }
    
    // 格式化时间
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }
    
    // 更新当前时间显示
    function updateCurrentTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        currentTimeElement.textContent = `${hours}:${minutes}`;
    }
    
    
    
    // 事件监听器
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
    audio.addEventListener('loadedmetadata', () => {
        durationDisplay.textContent = formatTime(audio.duration);
    });
    progressBar.addEventListener('click', setProgress);
    volumeSlider.addEventListener('input', () => {
        audio.volume = volumeSlider.value;
    });
    
    // 初始化
    initPlaylist();
    loadSong(0);
    updateCurrentTime();
    
    // 每分钟更新一次时间
    setInterval(updateCurrentTime, 60000);
});