const state = {
  template: "aurora",
  imageDataUrl: "",
};

const card = document.getElementById("card");
const previewImage = document.getElementById("previewImage");
const avatarFallback = document.getElementById("avatarFallback");
const fields = ["name", "role", "tagline", "email", "phone", "website", "linkedin", "instagram", "twitter"];
const previewMap = {
  name: document.getElementById("previewName"),
  role: document.getElementById("previewRole"),
  tagline: document.getElementById("previewTagline"),
  email: document.getElementById("previewEmail"),
  phone: document.getElementById("previewPhone"),
  website: document.getElementById("previewWebsite"),
  linkedin: document.getElementById("previewLinkedin"),
  instagram: document.getElementById("previewInstagram"),
  twitter: document.getElementById("previewTwitter"),
};

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function initials(name) {
  const pieces = name.split(/\s+/).filter(Boolean);
  if (!pieces.length) {
    return "DC";
  }
  return pieces.slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function formatLink(value) {
  if (!value) {
    return "#";
  }
  if (/^https?:\/\//i.test(value)) {
    return value;
  }
  return `https://${value.replace(/^\/+/, "")}`;
}

function updatePreview() {
  const name = getValue("name") || "Your Name";
  const role = getValue("role") || "Your Role";

  previewMap.name.textContent = name;
  previewMap.role.textContent = role;
  previewMap.tagline.textContent = getValue("tagline") || "Write a short tagline that explains what you do best.";
  previewMap.email.textContent = getValue("email") || "your@email.com";
  previewMap.phone.textContent = getValue("phone") || "Add a phone number";
  previewMap.website.textContent = getValue("website") || "yourwebsite.com";

  const linkedinUrl = formatLink(getValue("linkedin"));
  const instagramUrl = formatLink(getValue("instagram"));
  const twitterUrl = formatLink(getValue("twitter"));

  previewMap.linkedin.href = linkedinUrl;
  previewMap.instagram.href = instagramUrl;
  previewMap.twitter.href = twitterUrl;

  avatarFallback.textContent = initials(name);
  avatarFallback.style.display = state.imageDataUrl ? "none" : "grid";
  previewImage.src = state.imageDataUrl || "";
  previewImage.style.display = state.imageDataUrl ? "block" : "none";
}

function setTemplate(template) {
  state.template = template;
  card.classList.remove("aurora", "midnight", "sunset");
  card.classList.add(template);

  document.querySelectorAll(".template-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.template === template);
  });
}

fields.forEach((id) => {
  document.getElementById(id).addEventListener("input", updatePreview);
});

document.getElementById("image").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    state.imageDataUrl = "";
    updatePreview();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    state.imageDataUrl = String(reader.result || "");
    updatePreview();
  };
  reader.readAsDataURL(file);
});

document.querySelectorAll(".template-btn").forEach((button) => {
  button.addEventListener("click", () => setTemplate(button.dataset.template));
});

async function downloadCard(asPdf = false) {
  const canvas = await html2canvas(card, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  });

  if (asPdf) {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: canvas.width > canvas.height ? "landscape" : "portrait", unit: "px", format: [canvas.width, canvas.height] });
    const image = canvas.toDataURL("image/png");
    pdf.addImage(image, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(`digital-business-card-${state.template}.pdf`);
    return;
  }

  const link = document.createElement("a");
  link.download = `digital-business-card-${state.template}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

document.getElementById("downloadImage").addEventListener("click", () => downloadCard(false));
document.getElementById("downloadPdf").addEventListener("click", () => downloadCard(true));

setTemplate("aurora");
updatePreview();
