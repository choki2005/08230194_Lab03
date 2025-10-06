/* 🌟 ------------------------------
   Dynamic Welcome Console
---------------------------------- */
const greetings = [
  "👋 Hello world, meet Sonam Choki!",
  "💡 Creativity + Code = Magic ✨",
  "🚀 Welcome to my interactive portfolio!",
  "🌸 Let’s explore something amazing together!"
];
console.log(greetings[Math.floor(Math.random() * greetings.length)]);

/* 🌈 ------------------------------
   Page Load Animation
---------------------------------- */
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 1.5s ease-in";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);

  // Welcome bubble
  const bubble = document.createElement("div");
  bubble.innerText = "🌼 Welcome, lovely visitor!";
  bubble.style.position = "fixed";
  bubble.style.top = "20px";
  bubble.style.right = "20px";
  bubble.style.background = "#ff69b4";
  bubble.style.color = "white";
  bubble.style.padding = "8px 14px";
  bubble.style.borderRadius = "20px";
  bubble.style.fontFamily = "sans-serif";
  bubble.style.fontSize = "13px";
  bubble.style.zIndex = "999";
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 3000);
});

/* 🌓 ------------------------------
   Dark / Light Mode Toggle
---------------------------------- */
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.classList.add("mode-toggle");
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 15px";
toggleBtn.style.border = "none";
toggleBtn.style.borderRadius = "25px";
toggleBtn.style.background = "#222";
toggleBtn.style.color = "white";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.zIndex = "999";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.innerText = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

/* ⌨️ ------------------------------
   Typewriter Effect on Tagline
---------------------------------- */
const tagline = document.querySelector(".tagline");
if (tagline) {
  const text = tagline.textContent;
  tagline.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      tagline.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }
  type();
}

/* 🧠 ------------------------------
   Skills Section Animation
---------------------------------- */
const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "Python", level: 70 },
  { name: "MySQL", level: 65 }
];

const skillsContainer = document.getElementById("skills-list");
if (skillsContainer) {
  skills.forEach(skill => {
    const skillDiv = document.createElement("div");
    skillDiv.classList.add("skill");
    skillDiv.innerHTML = `
      <span>${skill.name}</span>
      <div class="skill-bar"><div class="skill-fill" data-level="${skill.level}" style="width:0"></div></div>
    `;
    skillsContainer.appendChild(skillDiv);
  });

  window.addEventListener("scroll", () => {
    const pos = skillsContainer.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      document.querySelectorAll(".skill-fill").forEach(bar => {
        bar.style.width = bar.getAttribute("data-level") + "%";
        bar.style.transition = "width 1.5s ease-out";
      });
    }
  });
}

/* 💼 ------------------------------
   Projects Section
---------------------------------- */
const projects = [
  { title: "Portfolio Website", desc: "A personal portfolio to showcase my skills, projects, and contact information.", link: "#" },
  { title: "Calculator App", desc: "A simple calculator app built using HTML, CSS, and JavaScript.", link: "#" },
  { title: "Weather App", desc: "A weather app using API to display real-time weather information.", link: "#" }
];

const projectsContainer = document.getElementById("projects-list");
if (projectsContainer) {
  projects.forEach((proj, i) => {
    const card = document.createElement("div");
    card.classList.add("project-card");
    card.innerHTML = `
      <h3>${proj.title}</h3>
      <p id="desc-${i}">${proj.desc.substring(0, 60)}... <span class="read-more" onclick="toggleRead(${i})">Read More</span></p>
      <a href="${proj.link}" target="_blank">🔗 View Project</a>
    `;
    projectsContainer.appendChild(card);
  });
}

function toggleRead(i) {
  const desc = document.getElementById(`desc-${i}`);
  if (desc.innerText.includes("Read More")) {
    desc.innerHTML = `${projects[i].desc} <span class="read-more" onclick="toggleRead(${i})">Read Less</span>`;
  } else {
    desc.innerHTML = `${projects[i].desc.substring(0, 60)}... <span class="read-more" onclick="toggleRead(${i})">Read More</span>`;
  }
}

/* ✉️ ------------------------------
   Contact Form Validation
---------------------------------- */
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();
    if (!name || !email || !msg) {
      alert("⚠ Please fill in all fields!");
      return;
    }
    alert(`✅ Thank you ${name}, your message has been sent!`);
    form.reset();
  });
}

/* 🌟 ------------------------------
   Inspirational Quote Generator
---------------------------------- */
const quotes = [
  "“The best way to predict the future is to create it.” – Peter Drucker",
  "“Code is like humor. When you have to explain it, it’s bad.” – Cory House",
  "“Learning never exhausts the mind.” – Leonardo da Vinci",
  "“Don’t watch the clock; do what it does. Keep going.” – Sam Levenson"
];
const quoteBox = document.createElement("p");
quoteBox.id = "quote-box";
quoteBox.style.textAlign = "center";
quoteBox.style.fontStyle = "italic";
quoteBox.style.marginTop = "40px";
quoteBox.style.color = "#555";
quoteBox.textContent = quotes[Math.floor(Math.random() * quotes.length)];
document.body.appendChild(quoteBox);

/* 🔝 ------------------------------
   Scroll to Top Button
---------------------------------- */
const topBtn = document.createElement("button");
topBtn.innerText = "⬆ Top";
topBtn.style.position = "fixed";
topBtn.style.bottom = "80px";
topBtn.style.right = "20px";
topBtn.style.padding = "8px 12px";
topBtn.style.borderRadius = "8px";
topBtn.style.border = "none";
topBtn.style.background = "#333";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* 🌌 ------------------------------
   Animated Background Sparkles
---------------------------------- */
const sparkleContainer = document.createElement("div");
sparkleContainer.id = "sparkles";
sparkleContainer.style.position = "fixed";
sparkleContainer.style.top = "0";
sparkleContainer.style.left = "0";
sparkleContainer.style.width = "100%";
sparkleContainer.style.height = "100%";
sparkleContainer.style.overflow = "hidden";
sparkleContainer.style.pointerEvents = "none";
sparkleContainer.style.zIndex = "-1";
document.body.appendChild(sparkleContainer);

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.style.position = "absolute";
  sparkle.style.width = "5px";
  sparkle.style.height = "5px";
  sparkle.style.background = "white";
  sparkle.style.borderRadius = "50%";
  sparkle.style.top = Math.random() * window.innerHeight + "px";
  sparkle.style.left = Math.random() * window.innerWidth + "px";
  sparkle.style.opacity = Math.random();
  sparkle.style.animation = "twinkle 2s infinite ease-in-out";
  sparkleContainer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 2000);
}
setInterval(createSparkle, 200);

/* 🕒 ------------------------------
   Auto Update Footer Year
---------------------------------- */
const footer = document.querySelector("footer p");
if (footer) {
  const year = new Date().getFullYear();
  footer.innerHTML = `© ${year} Sonam Choki | Student ID: 08230194`;
}

/* 🎵 ------------------------------
   Fun Hover Sound (Optional)
---------------------------------- */
const clickSound = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("mouseover", () => clickSound.play().catch(()=>{}));
});
