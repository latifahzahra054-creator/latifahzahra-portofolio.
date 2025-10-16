document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const dropdown = document.querySelector('.menu-dropdown');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      dropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && e.target !== menuBtn) {
        dropdown.classList.remove('show');
      }
    });
  }
});

const pageOrder = ["index.html", "about.html", "form.html", "login.html"];

function goToNext() {
  const current = window.location.pathname.split("/").pop();
  const index = pageOrder.indexOf(current);
  const nextPage = index >= 0 && index < pageOrder.length - 1 ? pageOrder[index + 1] : pageOrder[0];
  window.location.href = nextPage;
}

function goBack() {
  const current = window.location.pathname.split("/").pop();
  const index = pageOrder.indexOf(current);
  const prevPage = index > 0 ? pageOrder[index - 1] : pageOrder[pageOrder.length - 1];
  window.location.href = prevPage;
}

function toggleHobiLainnya() {
  const select = document.getElementById("hobi");
  const inputLainnya = document.getElementById("hobi-lainnya");
  if (select.value === "Lainnya") {
    inputLainnya.style.display = "block";
  } else {
    inputLainnya.style.display = "none";
    inputLainnya.value = "";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    const href = link.getAttribute("href");
    if (href && !href.startsWith("#") && !href.startsWith("mailto")) {
      e.preventDefault();
      document.body.classList.remove("loaded");
      document.body.style.backgroundImage = "none"; 
      setTimeout(() => {
      window.location.href = href;
    }, 400);

    }
  });
});





