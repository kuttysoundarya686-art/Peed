// script.js — small interactions

// If you want to modify the WhatsApp link programmatically, update this number.

const whatsappNumber = '917598925317'; // country code +91 + number (no +)

const waLink = document.getElementById('whatsappLink');

if (waLink) {

  waLink.href = `https://wa.me/${whatsappNumber}`;

}

// Simple analytics: log clicks on projects (optional)

document.querySelectorAll('.project').forEach((p, idx) => {

  p.addEventListener('click', () => {

    console.log(`Project clicked: ${idx}`);

    p.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 220 });

  });

});