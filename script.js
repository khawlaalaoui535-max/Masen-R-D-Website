document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // باش ما يديرش Refresh للصفحة

            // جمع البيانات مع تصحيح id التلفون لـ 'tel'
            const formData = {
                nom: document.getElementById('nom').value,
                telephone: document.getElementById('tel') ? document.getElementById('tel').value : '', 
                email: document.getElementById('email').value,
                sujet: document.getElementById('sujet').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    alert('🎉 تم إرسال طلبك بنجاح!');
                    contactForm.reset(); // خوي الخانات فاش ينجح الإرسال
                } else {
                    alert('❌ وقع مشكل ف الإرسال: ' + result.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('❌ السيرفر ما جاوبش، تأكدي بلي السيرفر شاعل فـ Terminal!');
            }
        });
    }
});

let translations = {};

// تحميل ملف الترجمة
fetch('translations.json')
  .then(response => response.json())
  .then(data => {
    translations = data;
    const savedLang = localStorage.getItem('selectedLang') || 'fr';
    changeLanguage(savedLang);
  })
  .catch(err => console.error("خطأ فـ تحميل ملف الترجمة:", err));

// دالة تغيير اللغة
function changeLanguage(lang) {
  if (!translations[lang]) return;

  localStorage.setItem('selectedLang', lang);

  // تغيير اتجاه الصفحة (RTL للعربية و LTR للغات الأخرى)
  if (lang === 'ar') {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  } else {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = lang;
  }

  // تحديث كتابة زر اللغة الفوق
  const currentLangLabel = document.getElementById('current-lang');
  if (currentLangLabel) {
    currentLangLabel.textContent = lang.toUpperCase();
  }

  // تطبيق الترجمة على كاع العناصر اللي فيها data-i18n
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
}

// ربط أزرار قائمة اللغات بالدالة
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-opt').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = btn.getAttribute('data-lang');
      changeLanguage(selectedLang);
    });
  });
});

// Mobile hamburger menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('nav-open');
      toggle.classList.toggle('open');
    });
  }

  // Allow clicking a dropdown parent to expand on mobile
  document.querySelectorAll('.nav-menu .dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 992) {
        const parent = link.parentElement;
        if (parent.classList.contains('open')) {
          parent.classList.remove('open');
        } else {
          document.querySelectorAll('.nav-menu .dropdown.open').forEach(d => d.classList.remove('open'));
          parent.classList.add('open');
        }
        e.preventDefault();
      }
    });
  });

  // Close menu when a real page link is clicked
  document.querySelectorAll('.nav-menu ul li > a:not(.dropdown > a)').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 992) {
        document.body.classList.remove('nav-open');
        if (toggle) toggle.classList.remove('open');
      }
    });
  });
});