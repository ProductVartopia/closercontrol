// Header HTML
document.getElementById("header").innerHTML = `
          <header>
  <div class="main-header">
    <div class="container">
      <div class="inner-header">
        <div class="logo">
          <a href="index.html">
            <img src="assets/images/Closer-control-logo.png" alt="Closer Control Logo">
          </a>
        </div>
          <nav class="main-menu">
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="resources.html">Resources</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </nav>
        <div class="header-btn">
<a href="#" class="log-in primary-btn button">Log In</a>
<a href="#" class="schedule secondary-btn button">Schedule a Call</a>

        </div>
        <button class="menu-toggle" aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </div>
</header>

    `;

// Footer HTML
document.getElementById("footer").innerHTML = `
<section class="cta">
  <div class="container">
    <div class="inner-cta">
      <div class="cta-content">
        <h2>Close more deals with <span style="color: #4D7E3D;">Closer Control</span></h2>
        <p style="font-size: 20px; color: #FFFFFFCC;">Get the CRM built for real estate investors, and start closing more today.</p>
      </div>
      <div class="btn-cta"> 
          <a href="#" class="schedule secondary-btn button">Schedule a Call</a>

      </div>
         </div>
  </div>
</section>
<section class="footer">
  <div class="container">
    <div class="inner-footer">
        <div class="footer-col ftr-col-left">
          <a href="index.html"><img src="assets/images/Closer-control-logo.png" alt="Closer Control Logo" width="160" height="102"> </a>
          <ul class="footer-contact" >
          <li><img src="assets/images/phone.png" alt="phone" width="24" height="24"> Support Line: (650) 629-2141</li>
          <li><img src="assets/images/phone.png" alt="phone" width="24" height="24"> Sales Line: (650) 844-1497</li>
          <li><img src="assets/images/Mail.png" alt="mail" width="24" height="24"> Sales Line: (650) 844-1497</li>
        </ul>
        </div>
        <div class="footer-col ftr-col-right">
          <div class="ftr-right-inner">
          <h6>Company</h6>
          <ul class="footer-contact" >
          <li><a href="#">About </a> </li>
          <li><a href="#">Pricing </a> </li>
          <li><a href="#">Watch a Demo </a> </li>
          <li><a href="#">Join our program </a> </li>

        </ul>
          </div>
          <div class="ftr-right-inner">
          <h6>Resources</h6>
          <ul class="footer-contact" >
          <li><a href="blog.html"> Blogs </a></li>
          <li><a href="#"> Testimonials </a></li>
          <li><a href="#"> Case Studies </a></li>
        </ul>
          </div>
                    <div class="ftr-right-inner">
          <h6>Help</h6>
          <ul class="footer-contact" >
          <li><a href="#">Contact Us </a></li>
          <li><a href="#">FAQs</a></li>

        </ul>
          </div>
                    <div class="ftr-right-inner">
          <h6>Legal</h6>
          <ul class="footer-contact" >
          <li><a href="#">Privacy Policy </a></li>
          <li><a href="#">Terms & Conditions </a></li>
        </ul>
          </div>
        </div>
        

        
    </div>
    <div class="ftr-cc">
      <h1 style="font-weight: 800;font-size: 153.6px;line-height: 130%;text-align: center;">Closer Control</h1>
      <div class="footer-copyright"> 
        <div class="left-copyright">
          <p style="font-weight: 300; font-size: 13px;">Copyright © 2025 Closer Control. All rights reserved.</p>
        </div>
        <div class="right-social">
          <ul class="footer-social" >
          <li><a href="#"><img src="assets/images/instagram.png" alt="instagram" width="20" height="20"> </a> </li>
          <li><a href="#"><img src="assets/images/linkedin.png" alt="linkedin" width="20" height="20"> </a> </li>
          <li><a href="#"><img src="assets/images/facebook.png" alt="facebook" width="20" height="20"> </a> </li>
          <li><a href="#"><img src="assets/images/YouTube.png" alt="youtube" width="20" height="20"> </a> </li>
          <li><a href="#"><img src="assets/images/tik-tok.png" alt="tiktok" width="20" height="20"> </a> </li>
          <li><a href="#"><img src="assets/images/pinterest.png" alt="pinterest" width="20" height="20"> </a> </li>

        </ul>
        </div>

      </div>
    </div>
  </div>
</section>
    `;

fetch("../partials/header.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("header").innerHTML = data;
  });

// toggle menu

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav.main-menu");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  menu.classList.toggle("active");
});

// testmonials
// Restart animation on window resize for smoother behavior
// Clone cards for infinite loop effect
const track = document.querySelector(".testimonial-track");
const cards = document.querySelectorAll(".testimonial-card");

cards.forEach((card) => {
  let clone = card.cloneNode(true);
  track.appendChild(clone);
});

// second slider

// Duplicate cards for infinite loop effect
const reviewTrack = document.querySelector(".review-track");
const reviewCards = document.querySelectorAll(".review-card");

reviewCards.forEach((card) => {
  let clone = card.cloneNode(true);
  reviewTrack.appendChild(clone);
});

// faq
const headers = document.querySelectorAll(".accordion-header");

headers.forEach((header) => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;
    const icon = header.querySelector("span");

    // Close all other accordions
    document.querySelectorAll(".accordion-content").forEach((c) => {
      if (c !== content) {
        c.style.maxHeight = null;
        c.classList.remove("open");
        c.previousElementSibling.classList.remove("active");
        c.previousElementSibling.querySelector("span").textContent = "+";
      }
    });

    // Toggle current accordion
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.classList.remove("open");
      header.classList.remove("active");
      icon.textContent = "+";
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.classList.add("open");
      header.classList.add("active");
      icon.textContent = "–";
    }
  });
});

// buttons

document.querySelectorAll(".pricing-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.href = btn.getAttribute("data-link");
  });
});

// blogs tabs
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab");
  const blogLinks = document.querySelectorAll(".blog-container a"); // target <a>
  const dropdown = document.querySelector(".custom-dropdown");
  const dropdownBtn = dropdown.querySelector(".dropdown-btn");
  const dropdownContent = dropdown.querySelector(".dropdown-content");

  // Tab click
  tabButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.getAttribute("data-filter");
      filterBlogCards(filter);

      dropdownBtn.textContent = tab.textContent;
    });
  });

  // Dropdown toggle
  dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  // Dropdown item click
  dropdownContent.querySelectorAll("div").forEach((item) => {
    item.addEventListener("click", () => {
      const filter = item.dataset.value;
      dropdownBtn.textContent = item.textContent;
      dropdown.classList.remove("open");

      tabButtons.forEach((btn) => {
        btn.classList.toggle(
          "active",
          btn.getAttribute("data-filter") === filter
        );
      });

      filterBlogCards(filter);
    });
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", () => {
    dropdown.classList.remove("open");
  });

  // Filter function (apply to <a>)
  function filterBlogCards(filter) {
    blogLinks.forEach((link) => {
      const card = link.querySelector(".blog-card");
      if (filter === "all" || card.classList.contains(filter)) {
        link.style.display = "";
      } else {
        link.style.display = "none";
      }
    });
  }

  // Show all by default
  filterBlogCards("all");
});

// cases filter

// Dropdown Open/Close
const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownContent = document.querySelector(".dropdown-content");

dropdownBtn.addEventListener("click", () => {
  dropdownContent.classList.toggle("show");
});

// Filter Logic
const dropdownItems = document.querySelectorAll(".dropdown-content div");
const container = document.querySelector(".more-related-case");
const cases = Array.from(document.querySelectorAll(".cases"));

dropdownItems.forEach((item) => {
  item.addEventListener("click", () => {
    const filter = item.innerText.trim();
    dropdownBtn.innerText = filter; // Change button text
    dropdownContent.classList.remove("show");

    let sortedCases = [...cases];

    if (filter === "Latest") {
      sortedCases.sort(
        (a, b) => new Date(b.dataset.date) - new Date(a.dataset.date)
      );
    } else if (filter === "Oldest") {
      sortedCases.sort(
        (a, b) => new Date(a.dataset.date) - new Date(b.dataset.date)
      );
    } else if (filter === "Most Popular") {
      sortedCases.sort((a, b) => b.dataset.popularity - a.dataset.popularity);
    } else {
      sortedCases = [...cases]; // All = original order
    }

    container.innerHTML = "";
    sortedCases.forEach((card) => container.appendChild(card.parentElement));
  });
});




