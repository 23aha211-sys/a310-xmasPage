const tree = document.getElementById('tree');
const btn = document.getElementById('partyBtn');
const audio = document.getElementById('xmasSound');

const snowBtn = document.getElementById('snowBtn');

const fBtn = document.getElementById('flashBtn');
const flashS = document.getElementById('flashSound');

let isParty = false;
let isSnowing = false;

let dandLet = 0;;

btn.addEventListener('click', async () => {
    isParty = !isParty;

    if (isParty) {
        tree.classList.add('party');
        btn.textContent = '♪ 演出停止';

        try {
            audio.currentTime = 0;
            await audio.play();
        } catch (e) {
            console.warn('Audion play was blocked:',e);
        }
    } else {
        tree.classList.remove('party');

        btn.textContent = '✨ クリック演出';

        audio.pause();
        audio.currentTime = 0;
    }
});

snowBtn.addEventListener('click', () => {
    isSnowing = !isSnowing;

    document.body.classList.toggle('snowing');

    if (isSnowing) {
        snowBtn.textContent = '❄ 雪を止む';
    } else {
        snowBtn.textContent = '❄ 雪を降らす';
    }
});

fBtn.addEventListener('click', async () => {
    dandLet = Math.floor(Math.random() * 65536);
    if (dandLet > 21845) {
        flashS.currentTime = 0;
        await flashS.play();
    }
})