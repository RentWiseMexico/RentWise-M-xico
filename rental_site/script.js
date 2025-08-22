// Language translations for Spanish (es) and English (en).
// Each key corresponds to a data-key attribute in the HTML.  When the
// user switches language, we loop through every element with a data-key
// and replace its text with the appropriate translation.
const translations = {
  es: {
    navHome: 'Inicio',
    navProducts: 'Productos',
    navReservation: 'Reservar',
    navContact: 'Contacto',
    heroTitle: 'Renta artículos del hogar y kits de cocina',
    heroSubtitle: 'Soluciones temporales para tu hogar en México',
    heroButton: 'Reserva ahora',
    categoriesTitle: 'Nuestros productos',
    categoryHome: 'Artículos del hogar',
    categoryHomeDesc: 'Sillas, mesas, sofás y más para un hogar cómodo.',
    categoryKitchen: 'Kits de cocina',
    categoryKitchenDesc: 'Utensilios y herramientas para preparar tus comidas.',
    categoryAppliances: 'Electrodomésticos',
    categoryAppliancesDesc: 'Refrigeradores, microondas, estufas y más.',
    categoryButton: 'Reservar',
    reservationTitle: 'Formulario de reservación',
    formNameLabel: 'Nombre',
    formEmailLabel: 'Correo electrónico',
    formPhoneLabel: 'Teléfono',
    formItemLabel: 'Artículo',
    formItemPlaceholder: 'Selecciona',
    formItemHome: 'Artículos del hogar',
    formItemKitchen: 'Kits de cocina',
    formItemAppliances: 'Electrodomésticos',
    formStartDateLabel: 'Fecha de inicio',
    formEndDateLabel: 'Fecha de fin',
    formCommentsLabel: 'Comentarios',
    formSubmit: 'Enviar reserva',
    formSuccess: '¡Gracias! Tu reserva ha sido enviada.',
    contactTitle: 'Contacto',
    contactPhoneLabel: 'Teléfono:',
    contactEmailLabel: 'Correo:',
    contactAddress: 'Xico, México'
  },
  en: {
    navHome: 'Home',
    navProducts: 'Products',
    navReservation: 'Book',
    navContact: 'Contact',
    heroTitle: 'Rent household items & kitchen kits',
    heroSubtitle: 'Temporary solutions for your home in Mexico',
    heroButton: 'Book now',
    categoriesTitle: 'Our products',
    categoryHome: 'Household items',
    categoryHomeDesc: 'Chairs, tables, sofas and more for a comfortable home.',
    categoryKitchen: 'Kitchen kits',
    categoryKitchenDesc: 'Utensils and tools to prepare your meals.',
    categoryAppliances: 'Appliances',
    categoryAppliancesDesc: 'Fridges, microwaves, stoves and more.',
    categoryButton: 'Book',
    reservationTitle: 'Reservation form',
    formNameLabel: 'Name',
    formEmailLabel: 'Email',
    formPhoneLabel: 'Phone',
    formItemLabel: 'Item',
    formItemPlaceholder: 'Select',
    formItemHome: 'Household items',
    formItemKitchen: 'Kitchen kits',
    formItemAppliances: 'Appliances',
    formStartDateLabel: 'Start date',
    formEndDateLabel: 'End date',
    formCommentsLabel: 'Comments',
    formSubmit: 'Submit reservation',
    formSuccess: 'Thank you! Your reservation has been sent.',
    contactTitle: 'Contact',
    contactPhoneLabel: 'Phone:',
    contactEmailLabel: 'Email:',
    contactAddress: 'Xico, Mexico'
  }
};

// Current language state.  Default to Spanish.
let currentLang = 'es';

// Grab references to DOM elements we will interact with.
const esBtn = document.getElementById('esBtn');
const enBtn = document.getElementById('enBtn');
const reservationForm = document.getElementById('reservationForm');
const successMessage = document.getElementById('reservationSuccess');

// Update all translatable texts according to the chosen language.
function updateTranslations(lang) {
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach((el) => {
    const key = el.getAttribute('data-key');
    const translation = translations[lang][key];
    if (!translation) return;
    // Special handling for certain element types
    if (el.tagName === 'INPUT' && el.type === 'submit') {
      el.value = translation;
    } else if (el.tagName === 'OPTION') {
      el.textContent = translation;
    } else {
      el.textContent = translation;
    }
  });
  // Set language on the HTML element for accessibility
  document.documentElement.lang = lang;
}

// Activate the selected language button and update content.
function setLanguage(lang) {
  if (currentLang === lang) return;
  currentLang = lang;
  esBtn.classList.toggle('active', lang === 'es');
  enBtn.classList.toggle('active', lang === 'en');
  updateTranslations(lang);
}

// Listen for language button clicks.
esBtn.addEventListener('click', () => setLanguage('es'));
enBtn.addEventListener('click', () => setLanguage('en'));

// Handle reservation form submission.  For demonstration purposes,
// prevent the default submission and show a thank you message.
reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  // Display success message
  successMessage.style.display = 'block';
  // Reset the form after a short delay
  reservationForm.reset();
  // Hide the message after 5 seconds
  setTimeout(() => {
    successMessage.style.display = 'none';
  }, 5000);
});

// Insert the current year into the footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Initial translation application on page load
document.addEventListener('DOMContentLoaded', () => {
  updateTranslations(currentLang);
});