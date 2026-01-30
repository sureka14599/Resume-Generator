function generateResume() {
  document.getElementById("r-name").innerText =
    document.getElementById("name").value.toUpperCase();

  document.getElementById("r-role").innerText =
    document.getElementById("role").value.toUpperCase();

  document.getElementById("r-profile").innerText =
    document.getElementById("profile").value;

  document.getElementById("r-experience").innerText =
    document.getElementById("experience").value;

  document.getElementById("r-address").innerText =
    document.getElementById("address").value;

  document.getElementById("r-phone").innerText =
    document.getElementById("phone").value;

  document.getElementById("r-email").innerText =
    document.getElementById("email").value;

  const skills = document.getElementById("skills").value.split(",");
  const list = document.getElementById("r-skills");
  list.innerHTML = "";

  skills.forEach(skill => {
    if (skill.trim()) {
      const li = document.createElement("li");
      li.innerText = skill.trim();
      list.appendChild(li);
    }
  });
}

function downloadPDF() {
  html2pdf().from(document.getElementById("resume")).save("resume.pdf");
}

window.onload = generateResume;
