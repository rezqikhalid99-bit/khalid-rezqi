const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
	navLinks.classList.toggle('active');
});

const registerForm = document.getElementById('registerForm');
const formMessage = document.getElementById('formMessage');

registerForm.addEventListener('submit', function(e) {
	e.preventDefault();

	const name = document.getElementById('name').value.trim();
	const level = document.getElementById('level').value;
	const phone = document.getElementById('phone').value.trim();

	if (name && level && phone) {
		formMessage.style.color = '#15803d';
		formMessage.textContent = `شكراً لك ${name}! تم استلام طلب تسجيلك في مستوى (${level}). سنتواصل معك قريباً على الرقم ${phone}.`;
		registerForm.reset();
	} else {
		formMessage.style.color = '#b91c1c';
		formMessage.textContent = 'المرجو ملء جميع الخانات المطلوبة.';
	}
});
