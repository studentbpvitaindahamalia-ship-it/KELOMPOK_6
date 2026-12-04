// DATABASE MEDIA SEMENTARA
const media = {
    video: [],
    audio: [],
    gambar: []
};

// PLAYER AKTIF
let currentMedia = {
    video: null,
    audio: null
};

// NAVIGASI MENU
document.querySelectorAll('.sidebar button').forEach(button => {

    button.addEventListener('click', function() {

        const id = this.dataset.page;

        document.querySelectorAll('.panel').forEach(panel => {
            panel.classList.remove('active');
        });

        document.querySelectorAll('.sidebar button').forEach(btn => {
            btn.classList.remove('active');
        });

        document.getElementById(id).classList.add('active');

        this.classList.add('active');

    });

});

// EVENT UPLOAD
['video', 'audio', 'gambar'].forEach(type => {

    document.getElementById(type + 'Input')
        .addEventListener('change', function(event) {

            addMedia(event, type);

        });

});

// UPLOAD MEDIA
function addMedia(event, type) {

    const files = Array.from(event.target.files);

    files.forEach(file => {

        const validType = type === 'gambar'
            ? file.type.startsWith('image/')
            : file.type.startsWith(type + '/');

        if (!validType) {
            alert('Format file tidak sesuai!');
            return;
        }

        const url = URL.createObjectURL(file);

        media[type].push({
            name: file.name,
            url: url,
            type: file.type
        });

    });

    event.target.value = '';

    renderMedia(type);

    updateDashboard();

}

// MENAMPILKAN MEDIA
function renderMedia(type, keyword = '') {

    const gallery = document.getElementById(type + 'Gallery');

    gallery.innerHTML = '';

    const filtered = media[type].filter(item =>
        item.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (filtered.length === 0) {

        gallery.innerHTML = `
            <div class="empty">
                Belum ada media yang ditampilkan.
            </div>
        `;

        return;
    }

    filtered.forEach(item => {

        const index = media[type].indexOf(item);

        const div = document.createElement('div');

        div.className = 'item';

        // GAMBAR
        if (type === 'gambar') {

            const img = document.createElement('img');

            img.src = item.url;
            img.alt = item.name;

            div.appendChild(img);

        } else {

            const playButton = document.createElement('button');

            playButton.textContent = '▶ Putar';

            playButton.onclick = () => playMedia(item, type);

            div.appendChild(playButton);

        }

        // NAMA FILE
        const name = document.createElement('p');

        name.textContent = item.name;

        div.appendChild(name);

        // TOMBOL HAPUS
        const deleteButton = document.createElement('button');

        deleteButton.className = 'delete';

        deleteButton.textContent = 'Hapus';

        deleteButton.onclick = () => {

            if (currentMedia[type]?.src === item.url) {

                currentMedia[type].pause();
                currentMedia[type].remove();
                currentMedia[type] = null;

            }

            URL.revokeObjectURL(item.url);

            media[type].splice(index, 1);

            renderMedia(type);

            updateDashboard();

        };

        div.appendChild(deleteButton);

        gallery.appendChild(div);

    });

}

// PLAYER VIDEO DAN AUDIO
function playMedia(item, type) {

    const oldPlayer = currentMedia[type];

    if (oldPlayer) {

        oldPlayer.pause();
        oldPlayer.remove();

    }

    const container = document.getElementById(type + 'Gallery');

    const playerBox = document.createElement('div');

    playerBox.className = 'player';

    const player = document.createElement(type);

    player.controls = true;
    player.autoplay = true;
    player.src = item.url;

    if (type === 'video') {
        player.playsInline = true;
    }

    playerBox.appendChild(player);

    container.prepend(playerBox);

    currentMedia[type] = player;

}

// PENCARIAN MEDIA
document.querySelectorAll('.search').forEach(input => {

    input.addEventListener('input', function() {

        const type = this.dataset.search;

        renderMedia(type, this.value);

    });

});

// UPDATE DASHBOARD
function updateDashboard() {

    document.getElementById('totalVideo').textContent =
        media.video.length;

    document.getElementById('totalAudio').textContent =
        media.audio.length;

    document.getElementById('totalGambar').textContent =
        media.gambar.length;

}

// TAMPILAN AWAL
updateDashboard();