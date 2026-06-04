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
  },

  healing: {
  name: "Mika",
  templates: [
    (text) => `${text}。没关系的，慢慢来，我会陪着你。`,
    (text) => `嗯，我知道了。${text}。你已经做得很好了。`,
    (text) => `${text}。先深呼吸一下，好吗？`
  ]
},

yandere: {
  name: "Yunoha",
  templates: [
    (text) => `${text}。你只需要记住，我永远都会在你身边，谁也不能把你带走。`,
    (text) => `嗯，${text}。如果有人妨碍你的话，我会处理掉的哦。`,
    (text) => `${text}。别害怕，我只是太在乎你了而已。`
  ]
},

ojousama: {
  name: "Kaguya",
  templates: [
    (text) => `${text}。这种程度的事情，对我来说当然轻而易举。`,
    (text) => `哼，${text}。你应该为能听到我的判断感到荣幸。`,
    (text) => `${text}。不过既然是你的请求，我也不是不能稍微帮一下。`
  ]
},

genki: {
  name: "Nana",
  templates: [
    (text) => `${text}！好耶，那我们现在就冲吧！`,
    (text) => `诶嘿，${text}！感觉突然燃起来了！`,
    (text) => `${text}！没问题没问题，只要有精神就一定能做到！`
  ]
},

dokuzetsu: {
  name: "Shiori",
  templates: [
    (text) => `${text}。这种事都要我说出来吗？真拿你没办法。`,
    (text) => `哈？${text}。你终于意识到这一点了啊。`,
    (text) => `${text}。虽然很明显，不过你能想到也算进步了。`
  ]
},

knight: {
  name: "Celeste",
  templates: [
    (text) => `${text}。以我的剑与誓言为证，我会守护这份决定。`,
    (text) => `明白了，${text}。我将以骑士之名贯彻到底。`,
    (text) => `${text}。无论前方有多少阻碍，我都会站在你身前。`
  ]
},

sleepy: {
  name: "Noa",
  templates: [
    (text) => `${text}……嗯，我听到了。可以等我睡醒再认真处理吗？`,
    (text) => `唔，${text}。听起来很重要，但我的被窝也很重要。`,
    (text) => `${text}。如果这是主线任务的话，我大概会接……大概。`
  ]
}
}

  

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