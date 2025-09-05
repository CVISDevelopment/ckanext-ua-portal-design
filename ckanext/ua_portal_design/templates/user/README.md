Ця директорія містить перевизначення шаблонів користувача (`user/login.html`, `user/new.html`, `user/read.html`, `user/dashboard.html`, ін.).

Правила:
- Використовуйте `{% ckan_extends %}` і змінюйте тільки необхідні блоки.
- Повторювані елементи переносіть у `templates/snippets/`.

