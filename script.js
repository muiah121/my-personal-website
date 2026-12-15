
const interestData = {
  music: {
    icon: "🎵",
    title: "PLAVE Music",
    description: "兩首我很喜歡的 PLAVE 歌曲 ♡",
    details: `
      <article class="music-card">
        <div class="music-cover">
          <div>
            <strong>기다릴게</strong>
            <small>WAIT FOR YOU</small>
          </div>
        </div>
        <div class="music-info">
          <h3>기다릴게 (Wait for you)</h3>
          <p class="artist">PLAVE｜出道曲</p>
          <p class="music-caption">
            溫柔又充滿情感的旋律，是我很喜歡的 PLAVE 歌曲。
          </p>
          <a class="music-link"
             href="https://www.youtube.com/results?search_query=PLAVE+기다릴게+official+MV"
             target="_blank" rel="noopener noreferrer">
            ▶ 找到歌曲／觀看 MV
          </a>
        </div>
      </article>
      <article class="music-card">
        <div class="music-cover second">
          <div>
            <strong>The 6th<br>Summer</strong>
            <small>여섯 번째 여름</small>
          </div>
        </div>
        <div class="music-info">
          <h3>The 6th Summer (여섯 번째 여름)</h3>
          <p class="artist">PLAVE｜六夏</p>
          <p class="music-caption">
            充滿青春與夏日氣息，旋律和歌詞都很有感染力。
          </p>
          <a class="music-link"
             href="https://www.youtube.com/results?search_query=PLAVE+The+6th+Summer+official+MV"
             target="_blank" rel="noopener noreferrer">
            ▶ 找到歌曲／觀看 MV
          </a>
        </div>
      </article>`
  },

  novel: {
    icon: "📖",
    title: "My Book List",
    description: "兩本我想推薦的小說 ♡",
    details: `
      <article class="book-card">
        <div class="book-cover">
          <span>📕</span>
          <strong>請解開<br>故事謎底</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">01 · Mystery</span>
          <h3>《請解開故事謎底》</h3>
          <p>
            喜歡懸疑、推理與解謎故事的人可以看看。
            跟著故事中的線索，一步步探索隱藏在事件背後的謎團。
          </p>
          <a href="https://www.google.com/search?q=請解開故事謎底+小說"
             target="_blank" rel="noopener noreferrer">
            查看書籍資訊 →
          </a>
        </div>
      </article>
      <article class="book-card">
        <div class="book-cover second">
          <span>🐑</span>
          <strong>仿生人會夢見<br>電子羊嗎？</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">02 · Science Fiction</span>
          <h3>《仿生人會夢見電子羊嗎？》</h3>
          <p>
            作者：菲利普・K・迪克。
            透過人類與仿生人的故事，探討生命、情感與人性的界線。
          </p>
          <a href="https://www.google.com/search?q=仿生人會夢見電子羊嗎"
             target="_blank" rel="noopener noreferrer">
            查看書籍資訊 →
          </a>
        </div>
      </article>`
  },

  piano: {
    icon: "🎹",
    title: "Piano 鋼琴",
    description: "最近想學習的鋼琴曲 ♡",
    details: `
      <article class="book-card">
        <div class="book-cover second">
          <span>🎬</span>
          <strong>La La Land<br>City of Stars</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">Piano Practice</span>
          <h3>學習鋼琴《La La Land》</h3>
          <p>
            想學習電影《La La Land》中的鋼琴曲，
            從熟悉旋律、練習節奏開始，慢慢把喜歡的音樂彈出來。
          </p>
          <a href="https://www.youtube.com/results?search_query=La+La+Land+City+of+Stars+piano+tutorial"
             target="_blank" rel="noopener noreferrer">
            尋找鋼琴教學 →
          </a>
        </div>
      </article>`
  },

  anime: {
    icon: "🌸",
    title: "Anime 動漫推薦",
    description: "三部我想推薦的動漫作品 ♡",
    details: `
      <article class="book-card">
        <div class="book-cover">
          <span>🧝</span>
          <strong>葬送的<br>芙莉蓮</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">01 · Fantasy</span>
          <h3>《葬送的芙莉蓮》</h3>
          <p>
            以勇者隊伍冒險結束後的世界為起點，
            描寫精靈魔法使芙莉蓮重新理解時間、回憶與人類情感的旅程。
          </p>
          <a href="https://www.google.com/search?q=葬送的芙莉蓮+動畫"
             target="_blank" rel="noopener noreferrer">
            查看作品資訊 →
          </a>
        </div>
      </article>
      <article class="book-card">
        <div class="book-cover second">
          <span>🏝️</span>
          <strong>約定的<br>夢幻島</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">02 · Mystery</span>
          <h3>《約定的夢幻島》</h3>
          <p>
            故事從一間看似幸福的孤兒院展開，
            孩子們逐漸發現隱藏的真相，並努力尋找逃離的方法。
          </p>
          <a href="https://www.google.com/search?q=約定的夢幻島+動畫"
             target="_blank" rel="noopener noreferrer">
            查看作品資訊 →
          </a>
        </div>
      </article>
      <article class="book-card">
        <div class="book-cover">
          <span>👻</span>
          <strong>地縛少年<br>花子君</strong>
        </div>
        <div class="book-info">
          <span class="recommend-label">03 · Supernatural</span>
          <h3>《地縛少年花子君》</h3>
          <p>
            以校園七大不可思議為背景，
            講述少女八尋寧寧與校園怪異「花子君」相遇後發生的奇幻故事。
          </p>
          <a href="https://www.google.com/search?q=地縛少年花子君+動畫"
             target="_blank" rel="noopener noreferrer">
            查看作品資訊 →
          </a>
        </div>
      </article>`
  },

  dessert: {
    icon: "🍓",
    title: "Dessert 甜點",
    description: "甜點是日常生活中的小小幸福 ♡",
    details: `
      <div class="recommendation">
        <h3>布朗尼哥 Brownie Bro</h3>
        <p>
          喜歡巧克力風味甜點的人，
          可以把這家店加入自己的甜點清單。
        </p>
        <a href="https://www.google.com/maps/search/?api=1&query=布朗尼哥+Brownie+Bro+新莊"
           target="_blank" rel="noopener noreferrer">
          查看店家地圖 →
        </a>
      </div>
      <div class="recommendation">
        <h3>輔大食科系霜淇淋</h3>
        <p>
          校園裡可以留意的甜點選擇，
          適合想吃冰涼甜食的時候。
        </p>
        <a href="https://www.google.com/maps/search/?api=1&query=輔大食科系霜淇淋"
           target="_blank" rel="noopener noreferrer">
          查看店家地圖 →
        </a>
      </div>`
  }
};

/* 取得興趣彈出視窗 */
const modal = document.getElementById("interestModal");

/* 顯示興趣內容 */
function showInterest(type) {
  const data = interestData[type];

  if (!data) return;

  document.getElementById("interestIcon").textContent = data.icon;
  document.getElementById("interestTitle").textContent = data.title;
  document.getElementById("interestDescription").textContent =
    data.description;
  document.getElementById("interestDetails").innerHTML = data.details;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  document.getElementById("closeModal").focus();
}

/* 關閉興趣彈出視窗 */
function closeInterest() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* 點擊興趣按鈕 */
document.querySelectorAll("[data-interest]").forEach(button => {
  button.addEventListener("click", () => {
    showInterest(button.dataset.interest);
  });
});

/* 點擊關閉按鈕 */
document.getElementById("closeModal").addEventListener(
  "click",
  closeInterest
);

/* 點擊興趣視窗外面關閉 */
modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeInterest();
  }
});

/* ===== 高中經歷作品介紹 ===== */

const experienceData = {
  arduino: {
    icon: "💡",
    title: "Arduino 電路實作",
    description: "高中｜電子電路學習經驗",
    subtitle: "LED 點燈電路",
    image: "assets/IMG_2938.jpeg",
    text: "在老師的指導與示範下，使用 Arduino UNO、麵包板及 LED 元件完成簡單的點燈電路。透過實際接線，認識基本電子元件與電路連接方式。"
  },

  mickey: {
    icon: "🐭",
    title: "C++ 圖形程式設計",
    description: "高中｜C++ 程式練習",
    subtitle: "米奇圖案輸出",
    image: "assets/IMG_2937.jpeg",
    text: "使用 C++ 撰寫程式，透過文字與符號的排列輸出米奇圖案。藉由這次練習，熟悉基本語法，並將程式邏輯轉換成視覺化的成果。"
  }
};

/* 取得經歷彈出視窗 */
const experienceModal = document.getElementById("experienceModal");
const closeExperienceButton =
  document.getElementById("closeExperienceModal");

/* 顯示高中作品內容 */
function showExperience(type) {
  const data = experienceData[type];

  if (!data) return;

  document.getElementById("experienceIcon").textContent = data.icon;
  document.getElementById("experienceTitle").textContent = data.title;
  document.getElementById("experienceDescription").textContent =
    data.description;
  document.getElementById("experienceSubtitle").textContent =
    data.subtitle;
  document.getElementById("experienceText").textContent = data.text;

  const image = document.getElementById("experienceImage");
  image.src = data.image;
  image.alt = data.title;

  experienceModal.classList.add("active");
  experienceModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeExperienceButton.focus();
}

/* 關閉高中作品視窗 */
function closeExperience() {
  experienceModal.classList.remove("active");
  experienceModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* 點擊高中經歷卡片 */
document.querySelectorAll("[data-experience]").forEach(item => {
  item.addEventListener("click", () => {
    showExperience(item.dataset.experience);
  });

  item.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showExperience(item.dataset.experience);
    }
  });
});

/* 點擊關閉按鈕 */
closeExperienceButton.addEventListener("click", closeExperience);

/* 點擊高中作品視窗外面關閉 */
experienceModal.addEventListener("click", event => {
  if (event.target === experienceModal) {
    closeExperience();
  }
});

/* 按下 ESC 關閉視窗 */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (modal.classList.contains("active")) {
      closeInterest();
    }

    if (experienceModal.classList.contains("active")) {
      closeExperience();
    }
  }
});

/* 滾動進入畫面時顯示區塊 */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});
