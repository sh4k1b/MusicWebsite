// Toggle "Read More" in About page
const readMoreBtn = document.getElementById("readMoreBtn");
if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    const moreText = document.getElementById("moreText");
    if (moreText.classList.contains("hidden")) {
      moreText.classList.remove("hidden");
      readMoreBtn.textContent = "Read Less";
    } else {
      moreText.classList.add("hidden");
      readMoreBtn.textContent = "Read More";
    }
  });
}

/* for music page */

const audios = document.querySelectorAll('audio');
audios.forEach(audio => {
  audio.addEventListener('play', () => {
    audios.forEach(a => { 
      if (a !== audio) a.pause(); 
    });
  });
});

audios.forEach(audio => {
  audio.addEventListener('play', () => {
    audios.forEach(a => a.closest('.track')?.classList.remove('playing'));
    audio.closest('.track')?.classList.add('playing');
  });

  audio.addEventListener('pause', () => {
    audio.closest('.track')?.classList.remove('playing');
  });
});


// Contact Form Validation
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back to you soon.");
    contactForm.reset();
  });
}

// Ticket Purchase Form
const ticketForm = document.querySelector(".ticket-form");
if (ticketForm) {
  const quantityInput = ticketForm.querySelector("#quantity");
  const eventSelect = ticketForm.querySelector("#event");
  const totalDisplay = document.createElement("p");
  totalDisplay.style.marginTop = "10px";
  totalDisplay.style.fontWeight = "bold";
  totalDisplay.style.color = "#e50914";
  ticketForm.appendChild(totalDisplay);

  const TICKET_PRICE = 50;

  // Update total price when quantity changes
  function updateTotal() {
    const qty = parseInt(quantityInput.value) || 0;
    if (eventSelect.value && qty > 0) {
      totalDisplay.textContent = `Total: $${qty * TICKET_PRICE}`;
    } else {
      totalDisplay.textContent = "";
    }
  }

  quantityInput.addEventListener("input", updateTotal);
  eventSelect.addEventListener("change", updateTotal);

  // Handle form submission
  ticketForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const eventName = eventSelect.options[eventSelect.selectedIndex].text;
    const qty = quantityInput.value;

    if (!eventSelect.value || qty <= 0) {
      alert("Please select an event and enter a valid number of tickets.");
      return;
    }

    alert(
      `🎟️ Successfully purchased ${qty} ticket(s) for ${eventName}. Total: $${qty * TICKET_PRICE}.`
    );
    ticketForm.reset();
    totalDisplay.textContent = "";
  });
}

