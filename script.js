const app = document.getElementById("app");
const colors = ["bg-slate-100", "bg-sky-100", "bg-teal-100", "bg-rose-100", "bg-amber-100", "bg-violet-100"];
let colorIndex = 0;

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const birthYear = parseInt(document.getElementById("birthYear").value);
  const imageUrl = document.getElementById("imageUrl").value || "https://via.placeholder.com/150";

  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  showProfile({ name, role, birthYear, age, imageUrl });
});

function showProfile({ name, role, birthYear, age, imageUrl }) {
  app.innerHTML = `
    <div id="profileCard" class="profile-card text-center p-6 rounded-2xl shadow-lg ${colors[colorIndex]}">
      <img src="${imageUrl}" alt="${name}" class="profile-img mx-auto shadow-md">
      <h2 class="text-2xl font-bold mb-1">${name}</h2>
      <p class="text-gray-700 mb-1">${role}</p>
      <p class="text-sm text-gray-500">Año de nacimiento: ${birthYear}</p>
      <p class="text-sm text-gray-700 font-semibold">Edad: ${age} años</p>

      <div class="flex justify-center gap-3 mt-5">
        <button id="colorBtn" class="px-3 py-1 bg-white rounded-full shadow hover:bg-gray-100">Color</button>
        <button id="editBtn" class="px-3 py-1 bg-white rounded-full shadow hover:bg-gray-100">Editar</button>
        <button id="downloadBtn" class="px-3 py-1 bg-emerald-500 text-white rounded-full shadow hover:bg-emerald-600">Descargar</button>
      </div>
    </div>
  `;

  document.body.className = `${colors[colorIndex]} flex items-center justify-center min-h-screen p-4 transition-colors duration-700`;

  document.getElementById("colorBtn").onclick = () => {
    colorIndex = (colorIndex + 1) % colors.length;
    showProfile({ name, role, birthYear, age, imageUrl });
  };

  document.getElementById("editBtn").onclick = () => location.reload();

  document.getElementById("downloadBtn").onclick = () => {
    const card = document.getElementById("profileCard");
    htmlToImage.toPng(card, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "perfil-profesional.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => alert("Error al descargar: " + err));
  };
}
