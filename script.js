const button = document.getElementById("startButton");

button.addEventListener("click", showMenu);



 function showMenu() {

document.querySelector(".container").innerHTML = `

<h1>✨ Our Love Adventure ✨</h1>

<p>Choose your next chapter ❤️</p>

<div class="menu">

<button onclick="chulbuliyaLetters()">💌 Chulbuliya's Love Letters</button>

<button onclick="ourLongDistanceStory()">📖 Our Story</button>

<button onclick="memories()">📸 Our Memories</button>

<button onclick="future()">🌍 Our Future</button>

<button onclick="song()">🎵 Our Song</button>

<button onclick="secret()">🎁 Secret Surprise</button>
<button onclick="quiz()">💕 Little Quiz</button>

</div>

`;

}

function chulbuliyaLetters(){

document.querySelector(".container").innerHTML = `

<h1>💌 Chulbuliya's Love Letter</h1>

<p>

My Dearest Chulbuliya,

Every day I thank life for bringing you into my world.

Your smile makes ordinary days feel extraordinary.

No matter where life takes us, you'll always have a special place in my heart.

❤️

With all my love,

Sumit

</p>

<button onclick="showMenu()">⬅ Back</button>

`;

}

function ourLongDistanceStory(){

document.querySelector(".container").innerHTML = `

<h1>📖 Our Long-Distance Story</h1>

<p>

We met online and started as friends, never knowing where our journey would take us.

Today, I can't imagine my life without you. Even though distance keeps us apart, you've become the most beautiful part of my life.

You are the best thing that has happened to me this year, and every day with you makes me believe that our story is only just beginning.

I love you more than words can ever express. ❤️🌻

</p>

<button onclick="showMenu()">⬅ Back</button>

`;

}

function memories() {

    document.querySelector(".container").innerHTML = `

    <h1>📸 Our Favourite Memory</h1>

    <img src="images/photo1.png" class="memory-photo" alt="Our Favourite Memory">

    <p>
    Every moment I've shared with you, even from miles away, has become one of the most beautiful memories of my life.
    No distance could ever change how special you are to me. ❤️
    </p>

    <button onclick="showMenu()">⬅ Back</button>

    `;

}

function future() {

    document.querySelector(".container").innerHTML = `

    <h1>🌍 Our Future</h1>

    <p>
    I don't know what the future has planned for us,
    but I know one thing for sure...

    I want you to be a part of every chapter of my life.

    More adventures, more laughter, more memories,
    and one day, no more distance between us.

    We're going to have the best chemistry,
    the strongest bond, and a lifetime full of unforgettable moments together.

    ❤️
    </p>

    <button onclick="showMenu()">⬅ Back</button>

    `;

}

function song() {

    document.querySelector(".container").innerHTML = `

    <h1>🎵 A Song That Reminds Me of You</h1>

    <p>
    Every time I listen to this song, it reminds me of you.
    No matter how far apart we are, you'll always be close to my heart. ❤️
    </p>

    <a href="https://www.youtube.com/watch?v=0-CgL9Vc0Sw" target="_blank">
        <button>🎧 Play Our Song</button>
    </a>

    <br><br>

    <button onclick="showMenu()">⬅ Back</button>

    `;

}

function secret() {

    document.querySelector(".container").innerHTML = `

    <h1>❤️ One Last Thing...</h1>

    <p>
    If you've made it this far, thank you for taking this little journey with me.

    Every page was made with love, every word came straight from my heart, and every memory reminded me how lucky I am to have you.

    This isn't the end of our story...

    It's just the beginning of a lifetime filled with love, laughter, adventures, and countless beautiful memories together.

    I love you, Chulbuliya. Always. ❤️
    </p>

    <button onclick="showMenu()">🏠 Back to Menu</button>

    `;

}
function surprise() {

    document.querySelector(".container").innerHTML = `

    <h1>🎁 One Last Thing...</h1>

    <h2>❤️ Thank You ❤️</h2>

    <p>
    Thank you for taking the time to explore this little website I made just for you.
    Every page, every word, and every memory was created with love.

    I hope this brought a smile to your face.

    I love you, Chulbuliya. ❤️
    </p>

    <button onclick="showMenu()">⬅ Back to Menu</button>

    `;

}
function quiz() {

    document.querySelector(".container").innerHTML = `

    <h1>💕 One Last Question</h1>

    <p>Do you know how much I love you?</p>

    <button onclick="correctAnswer()">❤️ More than anything</button>

    <br><br>

    <button onclick="wrongAnswer()">😊 A little</button>

    <br><br>

    <button onclick="wrongAnswer()">🤔 I'm not sure</button>

    `;

}

function correctAnswer(){

    document.querySelector(".container").innerHTML = `

    <h1>🥰 Correct!</h1>

    <p>

    You are my favourite person,
    my biggest blessing,
    and the best thing that has ever happened to me.

    I love you endlessly. ❤️

    </p>

    <button onclick="showMenu()">⬅ Back</button>

    `;

}

function wrongAnswer(){

    alert("Nope! The correct answer is ❤️ More than anything ❤️");

}