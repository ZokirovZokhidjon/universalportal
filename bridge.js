import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCO079n6tlKKTXi1LjtSB1t0ddsxDMQUW4",
  authDomain: "universal-portal-108b7.firebaseapp.com",
  databaseURL: "https://universal-portal-108b7-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "universal-portal-108b7",
  storageBucket: "universal-portal-108b7.firebasestorage.app",
  messagingSenderId: "183555008981",
  appId: "1:183555008981:web:b38e59baef1d6861b6b55c"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getDatabase(app);

const path = window.location.pathname;
let pageName = path.split("/").pop().split(".")[0];

if (!pageName || pageName === "index") {
  pageName = "index";
}

const container = document.getElementById('post-display-area');
const sidebar = document.getElementById('sidebar-links');

// Фақат махсус #post-display-area ёки #sidebar-links блоклари бор саҳифалар учун ишлайди
if (container || sidebar) {
  onValue(ref(db, 'all_posts'), (snapshot) => {
    if (container) container.innerHTML = '';
    if (sidebar) sidebar.innerHTML = '';

    const data = snapshot.val();
    if (!data || typeof data !== 'object') {
      if (container) {
        container.innerHTML = `<p style="text-align:center; color:#7f8c8d;">Ҳозирча мақолалар йўқ.</p>`;
      }
      return;
    }

    const entries = Object.entries(data).reverse().filter(([, post]) => {
      if (!post || typeof post !== 'object') return false;
      if (pageName === "index" || pageName === "post") return true;
      const cat = String(post.category || post.section || '').toLowerCase().trim();
      return !cat || cat === pageName.toLowerCase() || cat.includes(pageName.toLowerCase());
    });

    if (!entries.length) {
      if (container) {
        container.innerHTML = `<p style="text-align:center; color:#7f8c8d;">"${pageName}" рукнида ҳозирча мақолалар йўқ.</p>`;
      }
      return;
    }

    entries.forEach(([key, post]) => {
      if (container) {
        container.innerHTML += `
          <article class="post-card">
            ${post.image ? `<img src="${post.image}" alt="${post.title || ''}">` : ''}
            <div class="post-body">
              <h2>${post.title || ''}</h2>
              <p style="font-size:13px; color:#888;">📅 ${post.time || ''}</p>
              <p>${post.content || post.text || ''}</p>
              ${post.video ? `<div class="video-box">${post.video}</div>` : ''}
            </div>
          </article>
        `;
      }

      if (sidebar) {
        sidebar.innerHTML += `<li><a href="post.html?id=${encodeURIComponent(key)}">➔ ${post.title || ''}</a></li>`;
      }
    });
  });
}