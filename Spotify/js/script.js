
// let's write Javascript 

// convert seconds into minutes:seconds format to add in playbar 

function formatTime(totalSeconds) {
    // 1. Ensure we are dealing with a whole integer
    if (isNaN(totalSeconds) || totalSeconds < 0)
        return "00:00"
    const secondsInt = Math.floor(totalSeconds);

    // 2. Get the total minutes and leftover seconds
    const minutes = Math.floor(secondsInt / 60);
    const seconds = secondsInt % 60;

    // 3. Force both numbers to have at least 2 digits (adds leading zeros if needed)
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

let currentsong = new Audio();
async function getsongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let response = await a.text();
    console.log(response)
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    console.log(as);



    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            // songs.push(element.href);
            songs.push(element.href.split("/%5Csongs%5C")[1]);
        }
    }
    return songs
}


const playmusic = (track) => {
    // let audio = new Audio("/songs/" + track)
    currentsong.src = "/songs/" + track;
    currentsong.play();
    play.src = "img/pause.svg"


    document.querySelector(".song_info").innerHTML = track;
    document.querySelector(".song_time").innerHTML = "";
}

async function main() {

    // get the list of all songs
    var songs = await getsongs();

    // show all the songs in the playlist 
    let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0];
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li> <img class="inverted" src="img/music.svg" alt="">
                            <div class="info">
                                <div class="name"> ${song.replaceAll("%20", " ")}</div>
                               
                            </div>
                            <div class="playnow">
                                <span>Play now</span>
                                <img class="inverted"  src="img/play.svg" alt="">
                            </div></li>`;
    }

    // attach and event listner to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })



    // Attach an event listner to play next , previous
    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.src = "img/pause.svg"
        }
        else {
            currentsong.pause()
            play.src = "img/play.svg"
        }
    })

    // listen for timeupdate event
    currentsong.addEventListener("timeupdate", () => {
        console.log(currentsong.currentTime, currentsong.duration);
        document.querySelector(".song_time").innerHTML = `${formatTime(currentsong.currentTime)}/${formatTime(currentsong.duration)}`
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%";
    })

    // add an event listner to seekbar
    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
        document.querySelector(".circle").style.left = percent + "%";
        currentsong.currentTime = ((currentsong.duration) * percent) / 100;

    })

    // add an event listner to hamburger

    document.querySelector(".hamburger").addEventListener("click", () => {
        const sidebar = document.querySelector(".left");
        if (sidebar.style.left === "0px") {
            sidebar.style.left = "-600px";
        } else {
            sidebar.style.left = "0px";
        }
    });

    document.querySelector(".right").addEventListener("click", () => {
        const sidebar = document.querySelector(".left")
        if (sidebar.style.left === "0px") {
            sidebar.style.left = "-600px"

        }
    })

    const cards = document.querySelectorAll(".card_container .card");
    cards.forEach((card, index) => {
        card.style.cursor = "pointer"; // optional visual cue
        card.addEventListener("click", () => {
            if (songs[index]) {
                playmusic(songs[index]);
            }
            document.querySelector(".song_info").innerHTML = songs[index].replaceAll("%20", " ");
        });
    });


    // add an event listner to previous  button 
    previous.addEventListener("click", () => {

        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        console.log("next clicked")
        if ((index - 1) >= 0) {
            let nextSong = songs[index - 1]
            playmusic(nextSong);
            document.querySelector(".song_info").innerHTML = nextSong.replaceAll("%20", " ");
        }
    })

    // add an event listner to next  button 
    forward.addEventListener("click", () => {

        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        console.log("next clicked")
        if ((index + 1) < songs.length) {
            let nextSong = songs[index + 1]
            playmusic(nextSong);
            document.querySelector(".song_info").innerHTML = nextSong.replaceAll("%20", " ");
        }
    })

}

main();


