// TEST: Is JavaScript loading?
console.log("SCRIPT IS LOADING");

// COLOUR THEMES

const themeStylesheet = document.querySelector("#themeStylesheet");
const colourButtons = document.querySelectorAll(".colour-button");

colourButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const currentTheme = button.dataset.theme;

    themeStylesheet.setAttribute("href", currentTheme);

    colourButtons.forEach(function (otherButton) {
      otherButton.setAttribute("aria-pressed", "false");
    });

    button.setAttribute("aria-pressed", "true");
  });
});

// READING MODE

const readingToggle = document.querySelector("#readingToggle");
const typeStylesheet = document.querySelector("#typeStylesheet");

if (readingToggle && typeStylesheet) {
  readingToggle.addEventListener("click", function () {
    const readingMode =
      typeStylesheet.getAttribute("href") === "reading-mode.css";

    if (readingMode) {
      typeStylesheet.setAttribute("href", "type.css");
      readingToggle.textContent = "Reading mode";
    } else {
      typeStylesheet.setAttribute("href", "reading-mode.css");
      readingToggle.textContent = "Normal mode";
    }
  });
}

// COLOUR MENU TOGGLE

const themeToggle = document.querySelector("#themeToggle");
const themePicker = document.querySelector("#themePicker");

if (themeToggle && themePicker) {
  themeToggle.addEventListener("click", function () {
    const isOpen = themePicker.hidden;

    themePicker.hidden = !isOpen;
    themeToggle.setAttribute("aria-expanded", isOpen);
  });
}

// PROJECT HOVER IMAGE REVEAL

const projectItems = document.querySelectorAll(".project-item[data-images]");

const projectPreview = document.querySelector(".project-preview");

projectItems.forEach(function (item) {
  function showProjectImages() {
    const images = item.dataset.images.split(",");

    projectPreview.replaceChildren();

    images.forEach(function (imagePath, index) {
      const img = document.createElement("img");

      img.src = imagePath.trim();
      img.alt = item.querySelector("span").textContent;

      img.classList.add("preview-image", `preview-image-${index + 1}`);

      projectPreview.appendChild(img);
    });

    projectPreview.classList.add("visible");
  }

  function hideProjectImages() {
    projectPreview.classList.remove("visible");
  }

  item.addEventListener("mouseenter", showProjectImages);
  item.addEventListener("mouseleave", hideProjectImages);

  item.addEventListener("focus", showProjectImages);
  item.addEventListener("blur", hideProjectImages);
});
