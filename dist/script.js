const bookingBtn = document.getElementById("whatsappBtn");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const serviceInput = document.getElementById("service");
const dateInput = document.getElementById("date");

function updateWhatsAppLink() {
  const name = nameInput.value.trim() || "Customer";
  const phone = phoneInput.value.trim() || "N/A";
  const service = serviceInput.value || "Choose Service";
  const date = dateInput.value || "Not selected";

  const message = `Hello, I want to book an appointment.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADate: ${encodeURIComponent(date)}`;
  bookingBtn.href = `https://wa.me/2349060780911?text=${message}`;
}

[nameInput, phoneInput, serviceInput, dateInput].forEach(el => {
  el.addEventListener("input", updateWhatsAppLink);
  el.addEventListener("change", updateWhatsAppLink);
});

updateWhatsAppLink();