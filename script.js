// =============================
// SCRIPT GLOBAL - Deutsch Power-AD
// =============================
document.addEventListener("DOMContentLoaded", () => {

  // =============================
  // 🔐 Authentification Admin
  // =============================
  const adminPassword = "Deutsch2025"; // <-- 🔑 Modifie ici ton mot de passe
  const authSection = document.getElementById("authSection");
  const adminSection = document.getElementById("adminSection");
  const loginBtn = document.getElementById("loginBtn");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const input = document.getElementById("adminPassword").value;
      const error = document.getElementById("authError");

      if (input === adminPassword) {
        authSection.style.display = "none";
        adminSection.style.display = "block";
        localStorage.setItem("isAdminLogged", "true");
      } else {
        error.style.display = "block";
      }
    });

    // 🔄 Si déjà connecté précédemment
    if (localStorage.getItem("isAdminLogged") === "true") {
      authSection.style.display = "none";
      adminSection.style.display = "block";
    }
  }

  // =============================
  // 📋 Gestion du formulaire d'inscription
  // =============================
  const form = document.getElementById("inscriptionForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        nom: document.getElementById("nom").value,
        email: document.getElementById("email").value,
        telephone: document.getElementById("telephone").value,
        niveau: document.getElementById("niveau").value,
        message: document.getElementById("message").value
      };

      let inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];
      inscriptions.push(data);
      localStorage.setItem("inscriptions", JSON.stringify(inscriptions));

      alert("✅ Inscription envoyée avec succès !");
      form.reset();
    });
  }

  // =============================
  // 🧾 Affichage dans admin.html
  // =============================
  const tableBody = document.querySelector("#inscriptionsTable tbody");
  if (tableBody) {
    const inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];
    inscriptions.forEach((item) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.nom}</td>
        <td>${item.email}</td>
        <td>${item.telephone}</td>
        <td>${item.niveau}</td>
        <td>${item.message}</td>
      `;
      tableBody.appendChild(row);
    });
  }

  // =============================
  // 🗑️ Bouton Effacer toutes les inscriptions
  // =============================
  const clearBtn = document.getElementById("clearData");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Voulez-vous vraiment supprimer toutes les inscriptions ?")) {
        localStorage.removeItem("inscriptions");
        location.reload();
      }
    });
  }

  // =============================
  // 📤 Export CSV
  // =============================
  const exportCSV = document.getElementById("exportCSV");
  if (exportCSV) {
    exportCSV.addEventListener("click", () => {
      const inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];
      if (inscriptions.length === 0) return alert("Aucune donnée à exporter !");
      const csvRows = [
        ["Nom", "Email", "Téléphone", "Niveau", "Message"],
        ...inscriptions.map(i => [i.nom, i.email, i.telephone, i.niveau, i.message])
      ];
      const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\\n");
      const link = document.createElement("a");
      link.href = encodeURI(csvContent);
      link.download = "inscriptions_DeutschPowerAD.csv";
      link.click();
    });
  }

  // =============================
  // 🧾 Export PDF
  // =============================
  const exportPDF = document.getElementById("exportPDF");
  if (exportPDF) {
    exportPDF.addEventListener("click", () => {
      const inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];
      if (inscriptions.length === 0) return alert("Aucune donnée à exporter !");
      let pdfContent = "Nom complet | Email | Téléphone | Niveau | Message\\n\\n";
      inscriptions.forEach(i => {
        pdfContent += `${i.nom} | ${i.email} | ${i.telephone} | ${i.niveau} | ${i.message}\\n`;
      });
      const blob = new Blob([pdfContent], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "inscriptions_DeutschPowerAD.pdf";
      link.click();
    });
  }

  // =============================
  // 📱 Menu Mobile
  // =============================
  const nav = document.querySelector("nav");
  const menuBtn = document.createElement("button");
  menuBtn.innerHTML = "☰";
  menuBtn.classList.add("menu-btn");
  nav.parentNode.insertBefore(menuBtn, nav);

  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // =============================
  // ⬆️ Bouton Retour en haut
  // =============================
  const backToTop = document.createElement("button");
  backToTop.textContent = "↑";
  backToTop.classList.add("back-to-top");
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =============================
  // 🎞️ Défilement fluide pour liens internes
  // =============================
  document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // =============================
  // 🎨 Styles dynamiques JS
  // =============================
  const style = document.createElement("style");
  style.textContent = `
    .menu-btn {
      background-color: #014f86;
      color: white;
      border: none;
      font-size: 1.8rem;
      padding: 0.5rem 1rem;
      cursor: pointer;
      display: none;
    }

    .back-to-top {
      position: fixed;
      bottom: 30px;
      right: 30px;
      background-color: #ffd60a;
      color: black;
      border: none;
      border-radius: 50%;
      width: 45px;
      height: 45px;
      font-size: 1.5rem;
      cursor: pointer;
      display: none;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    }

    nav.active {
      display: flex;
      flex-direction: column;
      background-color: #014f86;
      position: absolute;
      top: 70px;
      left: 0;
      width: 100%;
    }

    @media (max-width: 768px) {
      nav { display: none; }
      .menu-btn { display: block; width: 100%; text-align: left; }
    }
  `;
  document.head.appendChild(style);
});

// =============================
  // 🧠 Test de Niveau – Deutsch Power-AD
  // =============================
  const testForm = document.getElementById("testForm");
  if (testForm) {
    testForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const reponses = {
        q1: "a", q2: "a", q3: "b", q4: "b", q5: "c",
        q6: "a", q7: "a", q8: "a", q9: "a", q10: "c"
      };

      let score = 0;
      Object.keys(reponses).forEach(q => {
        const checked = testForm.querySelector(`input[name="${q}"]:checked`);
        if (checked && checked.value === reponses[q]) score++;
      });

      const total = Object.keys(reponses).length;
      const resultat = document.getElementById("resultatTest");
      const scoreText = document.getElementById("score");
      const niveauText = document.getElementById("niveau");

      let niveau = "";
      const pourcentage = (score / total) * 100;

      if (pourcentage < 40) niveau = "Niveau estimé : A1 (débutant)";
      else if (pourcentage < 60) niveau = "Niveau estimé : A2 (élémentaire)";
      else if (pourcentage < 80) niveau = "Niveau estimé : B1 (intermédiaire)";
      else if (pourcentage < 95) niveau = "Niveau estimé : B2 (avancé)";
      else niveau = "Niveau estimé : C1 (autonome)";

      scoreText.textContent = `Votre score : ${score}/${total} (${pourcentage.toFixed(1)}%)`;
      niveauText.textContent = niveau;
      resultat.style.display = "block";
      testForm.style.display = "none";
    });
  }

  // =============================
  // 📱 Menu mobile
  // =============================
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('navbar').querySelector('ul');
  toggle.addEventListener('click', () => nav.classList.toggle('show'));

  // =============================
  // ⬆️ Bouton Retour en haut
  // =============================
  const topButton = document.createElement('button');
  topButton.textContent = '⬆';
  topButton.className = 'back-to-top';
  document.body.appendChild(topButton);
  window.addEventListener('scroll', () => {
    topButton.style.display = window.scrollY > 200 ? 'block' : 'none';
  });
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
