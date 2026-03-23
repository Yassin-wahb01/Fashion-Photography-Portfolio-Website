function toggleLanguage() {
            const html = document.documentElement;
            const btn = document.getElementById('langBtn');
            const isArabic = html.getAttribute('dir') === 'rtl';

            if (isArabic) {
                // Switch to English
                html.setAttribute('lang', 'en');
                html.setAttribute('dir', 'ltr');
                document.body.setAttribute('dir', 'ltr');
                btn.textContent = 'العربية';
            } else {
                // Switch to Arabic
                html.setAttribute('lang', 'ar');
                html.setAttribute('dir', 'rtl');
                document.body.setAttribute('dir', 'rtl');
                btn.textContent = 'English';
            }

            // Translate all elements with data-en / data-ar
            const lang = isArabic ? 'en' : 'ar';
            document.querySelectorAll('[data-en]').forEach(el => {
                el.textContent = el.getAttribute('data-' + lang);
            });
        }