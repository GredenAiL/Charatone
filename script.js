const characters = {
  tsundere: {
    name: "Rinaka",
    templates: [
      (text) => `哼，${text}……别误会，我才不是特意这么说的，只是顺口而已。`,
      (text) => `${text}？这种事情我当然知道啦，笨蛋。`,
      (text) => `才、才不是因为在意你才说「${text}」的！`
    ]
  },

  kuudere: {
    name: "Airi",
    templates: [
      (text) => `${text}。这是最合理的判断。`,
      (text) => `我只是客观地说，${text}。没有别的意思。`,
      (text) => `${text}。如果你需要，我可以继续帮你分析。`
    ]
  },

  chuunibyou: {
    name: "Yume",
    templates: [
      (text) => `以吾之名宣告：${text}。命运的齿轮已经开始转动。`,
      (text) => `漆黑之月见证此刻——${text}！`,
      (text) => `${text}。这是被封印之书早已预言的结局。`
    ]
  },

  healing: {
    name: "Mika",
    templates: [
      (text) => `${text}。没关系的，慢慢来，我会陪着你。`,
      (text) => `嗯，我知道了。${text}。你已经做得很好了。`,
      (text) => `${text}。先深呼吸一下，好吗？`
    ]
  }
};

let selectedCharacter = "tsundere";

const characterCards = document.querySelectorAll(".character-card");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

characterCards.forEach((card) => {
  card.addEventListener("click", () => {
    characterCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    selectedCharacter = card.dataset.character;
  });
});

function generateLine() {
  const text = inputText.value.trim();

  if (!text) {
    outputText.textContent = "先输入一句话啦，不然我怎么施展台词魔法。";
    return;
  }

  const character = characters[selectedCharacter];
  const randomIndex = Math.floor(Math.random() * character.templates.length);
  outputText.textContent = character.templates[randomIndex](text);
}

function copyResult() {
  const text = outputText.textContent;

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = "已复制！";

    setTimeout(() => {
      copyBtn.textContent = "复制结果";
    }, 1200);
  });
}

generateBtn.addEventListener("click", generateLine);
copyBtn.addEventListener("click", copyResult);