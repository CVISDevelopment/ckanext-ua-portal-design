Ця директорія містить перевизначення шаблонів для груп (`group/index.html`, `group/read.html`, `group/edit.html`, ін.).

Правила:
- Починайте з `{% ckan_extends %}`, замінюйте лише потрібні `{% block %}`.
- Виносьте спільні частини у `templates/snippets/`.

