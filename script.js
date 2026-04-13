const menu = [
  { name: "Fuadresso", price: 20000 },
  { name: "Ambariccano", price: 22000 },
  { name: "LatteImut", price: 25000 },
  { name: "Ambacino", price: 28000 },
  { name: "Mokcha", price: 30000 },
  { name: "Amba Latte", price: 32000 },
  { name: "Rusdi Latte", price: 32000 },
  { name: "Mokcha Latte", price: 30000 },
  { name: "Chocolatte asli ngawi", price: 28000 },
  { name: "Ice Coffee Nasir", price: 24000 },
  { name: "Ambacola", price: 26000 },
  { name: "Rusdicano", price: 35000 }
];

const menuList = document.getElementById("menuList");
const search = document.getElementById("search");
const modal = document.getElementById("modal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("#top, #menu, #contact");

function displayMenu(data) {
  menuList.innerHTML = "";

  data.forEach(item => {
    menuList.innerHTML += `
      <div class="menu-card" onclick="showDetail('${item.name}', ${item.price})">
        <h3 class="menu-name">${item.name}</h3>
        <p class="menu-price">Rp ${item.price}</p>
      </div>
    `;
  });
}

function showDetail(name, price) {
  modal.classList.remove("hidden");
  document.getElementById("modalTitle").innerText = name;
  document.getElementById("modalPrice").innerText = "Rp " + price;
}

function closeModal() {
  modal.classList.add("hidden");
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const filtered = menu.filter(item => item.name.toLowerCase().includes(value));
  displayMenu(filtered);
});

function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function setActiveLink(targetId) {
  navLinks.forEach(link => {
    const isMatch = link.getAttribute("href") === `#${targetId}`;
    link.classList.toggle("is-active", isMatch);
  });
}

navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
    setActiveLink(targetId);
  });
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  { threshold: 0.55 }
);

sections.forEach(section => observer.observe(section));

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

displayMenu(menu);
