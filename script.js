
const interestData = {

  /* 音樂：PLAVE 兩首推薦歌曲 */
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
             target="_blank"
             rel="noopener noreferrer">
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
             target="_blank"
             rel="noopener noreferrer">
            ▶ 找到歌曲／觀看 MV
          </a>
        </div>
      </article>
    `
  },

  /* 小說：兩本推薦書 */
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
             target="_blank"
             rel="noopener noreferrer">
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
             target="_blank"
             rel="noopener noreferrer">
            查看書籍資訊 →
          </a>
        </div>
      </article>
    `
  },

  /* 鋼琴 */
  piano: {
    icon: "🎹",
    title: "Piano 鋼琴",
    description: "用琴鍵記錄喜歡的旋律 ♡",

    details: `
      <div class="recommendation">
        <h3>My Piano Journey</h3>
        <p>
          我喜歡鋼琴，也正在持續練習。
          希望未來可以學會更多喜歡的歌曲，
          享受用音樂表達自己的感覺。
        </p>
      </div>

      <div class="recommendation">
        <h3>My Piano Goal</h3>
        <p>
          希望能夠挑戰更多不同風格的鋼琴曲，
          也想練習自己喜歡的動漫與遊戲配樂。
        </p>
      </div>
    `
  },

  /* 動漫 */
  anime: {
    icon: "🌸",
    title: "Anime 動漫",
    description: "進入不同作品的奇妙世界。",

    details: `
      <div class="recommendation">
        <h3>My Anime World</h3>
        <p>
          我喜歡動漫中的故事、角色與不同的世界觀。
          每一部作品都能帶來不同的想像與感受。
        </p>
      </div>
    `
  },

  /* 甜點 */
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
           target="_blank"
           rel="noopener noreferrer">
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
           target="_blank"
           rel="noopener noreferrer">
          查看店家地圖 →
        </a>
      </div>
    `
  }
};

/* 取得彈出視窗 */
const modal = document.getElementById("interestModal");

/* 點擊興趣按鈕，顯示對應內容 */
function showInterest(type) {
  const data = interestData[type];

  if (!data) return;

  document.getElementById("interestIcon").textContent = data.icon;
  document.getElementById("interestTitle").textContent = data.title;
  document.getElementById("interestDescription").textContent = data.description;
  document.getElementById("interestDetails").innerHTML = data.details;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  document.getElementById("closeModal").focus();
}

/* 關閉彈出視窗 */
function closeInterest() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* 每個興趣按鈕都會開啟對應內容 */
document.querySelectorAll("[data-interest]").forEach(button => {
  button.addEventListener("click", () => {
    showInterest(button.dataset.interest);
  });
});

/* 點擊關閉按鈕 */
document.getElementById("closeModal").addEventListener("click", closeInterest);

/* 點擊視窗外面也能關閉 */
modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeInterest();
  }
});

/* 按下 ESC 關閉視窗 */
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("active")) {
    closeInterest();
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

