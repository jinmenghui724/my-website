"use strict";

/* =========================
   获取页面元素
========================= */

const imageButtons = document.querySelectorAll(".image-button");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription =
  document.getElementById("lightboxDescription");
const lightboxCounter =
  document.getElementById("lightboxCounter");

const closeButton =
  document.getElementById("lightboxClose");
const previousButton =
  document.getElementById("lightboxPrev");
const nextButton =
  document.getElementById("lightboxNext");

const lightboxBackdrop =
  document.querySelector(".lightbox-backdrop");

const backToTop =
  document.getElementById("backToTop");
const scrollProgress =
  document.getElementById("scrollProgress");
const siteHeader =
  document.querySelector(".site-header");

let currentImageIndex = 0;

/* =========================
   整理图片数据
========================= */

const galleryImages = Array.from(imageButtons).map(
  (button) => {
    return {
      src: button.dataset.image,
      title: button.dataset.title,
      description: button.dataset.description
    };
  }
);

/* =========================
   显示指定图片
========================= */

function showImage(index) {
  const total = galleryImages.length;

  if (index < 0) {
    currentImageIndex = total - 1;
  } else if (index >= total) {
    currentImageIndex = 0;
  } else {
    currentImageIndex = index;
  }

  const image = galleryImages[currentImageIndex];

  lightboxImage.src = image.src;
  lightboxImage.alt = image.title;

  lightboxTitle.textContent = image.title;
  lightboxDescription.textContent =
    image.description;

  const currentNumber = String(
    currentImageIndex + 1
  ).padStart(2, "0");

  const totalNumber = String(total).padStart(2, "0");

  lightboxCounter.textContent =
    `${currentNumber} / ${totalNumber}`;
}

/* =========================
   打开和关闭大图
========================= */

function openLightbox(index) {
  showImage(index);

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("lightbox-open");

  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("lightbox-open");
}

/* 点击图片打开 */

imageButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    openLightbox(index);
  });
});

/* 关闭按钮 */

closeButton.addEventListener("click", closeLightbox);

/* 点击黑色背景关闭 */

lightboxBackdrop.addEventListener(
  "click",
  closeLightbox
);

/* 上一张 */

previousButton.addEventListener("click", () => {
  showImage(currentImageIndex - 1);
});

/* 下一张 */

nextButton.addEventListener("click", () => {
  showImage(currentImageIndex + 1);
});

/* =========================
   键盘控制
========================= */

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showImage(currentImageIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showImage(currentImageIndex + 1);
  }
});

/* =========================
   滚动出现动画
========================= */

const revealElements =
  document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* =========================
   页面滚动功能
========================= */

function handleScroll() {
  const scrollTop =
    window.scrollY ||
    document.documentElement.scrollTop;

  const pageHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress =
    pageHeight > 0
      ? (scrollTop / pageHeight) * 100
      : 0;

  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > 80) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }

  if (scrollTop > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
}

window.addEventListener("scroll", handleScroll);

handleScroll();

/* 返回顶部 */

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});