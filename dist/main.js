var _a, _b;
// Variables Declaration
const prepare = {
    cards: [],
    selectedCard_1: null,
    selectedCard_2: null,
    selectedIndex_1: -1,
    selectedIndex_2: -1,
    progress: 0,
    fullTrack: new Audio('./assets/audio/fulltrack.mp3'),
    flipAudio: new Audio('./assets/audio/flip.mp3'),
    goodAudio: new Audio('./assets/audio/good.mp3'),
    failAudio: new Audio('./assets/audio/fail.mp3'),
    gameOverAudio: new Audio('./assets/audio/game-over.mp3')
};
prepare.fullTrack.loop = true;
const numberOfCards = 20;
const tempNumbers = [];
let cardsHtmlContent = '';
//#region Functions Declaration
const getRandomInt = (min, max) => {
    let result = 0;
    let exists = true;
    min = Math.ceil(min);
    max = Math.floor(max);
    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!tempNumbers.find((no) => no === result.toString())) {
            exists = false;
            tempNumbers.push(result.toString());
        }
    }
    return result;
};
const toggleFlip = (index) => {
    prepare.fullTrack.play();
    const card = prepare.cards[index];
    if (card.flip === '' && card.clickable) {
        flip(card, index);
        selectCard(card, index);
    }
};
const flip = (card, index) => {
    prepare.flipAudio.play();
    if (card) {
        card.flip = card.flip === '' ? 'flip' : '';
        document.getElementById(`card-flip-${index}`).className = card.flip;
    }
};
const selectCard = (card, index) => {
    if (!prepare.selectedCard_1) {
        prepare.selectedCard_1 = card;
        prepare.selectedIndex_1 = index;
    }
    else if (!prepare.selectedCard_2) {
        prepare.selectedCard_2 = card;
        prepare.selectedIndex_2 = index;
    }
    if (prepare.selectedCard_1 && prepare.selectedCard_2) {
        if (prepare.selectedCard_1.src === prepare.selectedCard_2.src) {
            // Match!
            prepare.selectedCard_1.clickable = false;
            prepare.selectedCard_2.clickable = false;
            prepare.selectedCard_1 = null;
            prepare.selectedCard_2 = null;
            stopAudio(prepare.failAudio);
            stopAudio(prepare.goodAudio);
            prepare.goodAudio.play();
            changeProgress();
            checkFinish();
        }
        else {
            // No match
            setTimeout(() => {
                stopAudio(prepare.failAudio);
                stopAudio(prepare.goodAudio);
                prepare.failAudio.play();
                if (prepare.selectedCard_1 && prepare.selectedCard_2) {
                    flip(prepare.selectedCard_1, prepare.selectedIndex_1);
                    flip(prepare.selectedCard_2, prepare.selectedIndex_2);
                }
                prepare.selectedCard_1 = null;
                prepare.selectedCard_2 = null;
            }, 1000);
        }
    }
};
const changeProgress = () => {
    var _a;
    const matched = ((_a = prepare.cards) === null || _a === void 0 ? void 0 : _a.filter(card => !card.clickable).length) || 0;
    const progress = (matched / numberOfCards) * 100;
    const progressElement = document.getElementById('progress');
    if (progressElement) {
        progressElement.style.width = `${progress}%`;
        progressElement.innerText = `${Math.floor(progress)}%`;
        progressElement.setAttribute('aria-valuenow', String(Math.floor(progress)));
    }
};
const checkFinish = () => {
    var _a;
    const matched = ((_a = prepare.cards) === null || _a === void 0 ? void 0 : _a.filter(card => !card.clickable).length) || 0;
    if (matched === numberOfCards) {
        stopAudio(prepare.fullTrack);
        stopAudio(prepare.failAudio);
        stopAudio(prepare.goodAudio);
        prepare.gameOverAudio.play();
    }
};
const stopAudio = (audio) => {
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
};
//#endregion
//#region Game Logic
for (let index = 0; index < numberOfCards / 2; index++) {
    const card = {
        id: getRandomInt(0, numberOfCards),
        src: `./assets/images/${index}.jpg`,
        file: `${index}.jpg`,
        flip: '',
        clickable: true,
        index
    };
    prepare.cards.push(Object.assign({}, card));
    prepare.cards.push(Object.assign(Object.assign({}, card), { id: getRandomInt(0, numberOfCards) }));
}
(_a = prepare.cards) === null || _a === void 0 ? void 0 : _a.sort((a, b) => a.id > b.id ? 1 : -1);
(_b = prepare.cards) === null || _b === void 0 ? void 0 : _b.forEach((item, index) => {
    cardsHtmlContent += `
    <span class="col-6 col-sm-4 col-md-3 col-lg-2">
      <div onclick="toggleFlip(${index})" class="card-flip">
        <div id="card-flip-${index}">
          <div class="card-front">
            <div class="card">
              <img class="card-image" src="./assets/back.jpg" alt="card back">
              <span class="card-content">${index + 1}</span>
            </div>
          </div>
          <div class="card-back">
            <div class="card">
              <img src="./assets/images/${item.index}.jpg"
                   alt="card ${item.index}"
                   style="height:120px; width:100%; object-fit:contain; display:block;">
            </div>
          </div>
        </div>
      </div>
    </span>
  `;
});
document.getElementById('cards').innerHTML = cardsHtmlContent;
// expose toggleFlip globally so onclick in HTML can call it
window.toggleFlip = toggleFlip;
export {};
//#endregion
//# sourceMappingURL=main.js.map