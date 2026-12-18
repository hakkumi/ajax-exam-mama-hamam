ASP.NET Web Forms (.NET Framework) - AJAX Exam

Файлы:
- Default.aspx       разметка страницы Web Forms
- Default.aspx.cs    C# code-behind
- Scripts/ajax.js    AJAX-запросы и Promise.allSettled()
- Web.config         настройки ASP.NET для .NET Framework 4.8

Как добавить:
1. В существующий проект ASP.NET Web Forms добавьте Default.aspx в корень проекта.
2. Добавьте Default.aspx.cs как code-behind к странице. Если Visual Studio создала страницу
   с другим namespace или именем класса, согласуйте Inherits в Default.aspx и namespace
   в Default.aspx.cs.
3. Создайте папку Scripts и добавьте туда ajax.js.
4. Web.config используйте как ориентир. Не затирайте уже существующий Web.config проекта,
   если в нём есть другие настройки: добавьте/согласуйте targetFramework="4.8".
5. Запустите проект через IIS Express или локальный IIS.

Важно:
- Это именно ASP.NET Web Forms на .NET Framework, а не ASP.NET Core.
- Основные HTTP-запросы выполняются в браузере через JavaScript fetch.
- Для второго задания используется Promise.allSettled(), как указано в условии.
- Для обращения к внешним API требуется доступ к интернету.
- Promise.allSettled поддерживается современными браузерами.
