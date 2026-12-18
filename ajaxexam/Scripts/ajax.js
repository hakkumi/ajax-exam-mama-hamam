// Задание 1. Поиск локаций Rick and Morty API.
async function searchLocation() {
    var input = document.getElementById("locationInput");
    var result = document.getElementById("locationResult");
    var button = document.getElementById("searchButton");
    var name = input.value.trim();

    result.replaceChildren();

    if (!name) {
        showMessage(result, "Введите название локации.", true);
        return;
    }

    button.disabled = true;
    showMessage(result, "Загрузка...");

    try {
        var url = "https://rickandmortyapi.com/api/location/?name=" +
            encodeURIComponent(name);
        var response = await fetch(url);

        // По условию экзамена HTTP 404 отображается как «Ничего не найдено».
        if (response.status === 404) {
            showMessage(result, "Ничего не найдено.", true);
            return;
        }

        if (!response.ok) {
            throw new Error("Ошибка HTTP: " + response.status);
        }

        var data = await response.json();
        result.replaceChildren();

        data.results.forEach(function (location) {
            var item = document.createElement("div");
            item.className = "item";

            addLine(item, "Название: ", location.name);
            addLine(item, "Тип: ", location.type);
            addLine(item, "Измерение: ", location.dimension);
            addLine(item, "ID: ", location.id);

            result.appendChild(item);
        });
    } catch (error) {
        showMessage(result, "Ошибка запроса: " + error.message, true);
    } finally {
        button.disabled = false;
    }
}

// Задание 2. Promise.allSettled запускает оба запроса параллельно
// и позволяет обработать успешный и неуспешный результаты независимо.
async function loadData() {
    var albumsResult = document.getElementById("albumsResult");
    var userResult = document.getElementById("userResult");
    var button = document.getElementById("loadButton");

    button.disabled = true;
    showMessage(albumsResult, "Загрузка альбомов...");
    showMessage(userResult, "Загрузка пользователя...");

    try {
        var results = await Promise.allSettled([
            fetchJson("https://jsonplaceholder.typicode.com/albums?_limit=5"),
            fetchJson("https://jsonplaceholder.typicode.com/users/1")
        ]);

        // Обработка результата первого запроса.
        albumsResult.replaceChildren();

        if (results[0].status === "fulfilled") {
            var albumsHeading = document.createElement("h3");
            albumsHeading.textContent = "Список альбомов:";
            albumsResult.appendChild(albumsHeading);

            results[0].value.forEach(function (album) {
                var item = document.createElement("div");
                item.className = "item";
                addLine(item, "ID: ", album.id);
                addLine(item, "Название: ", album.title);
                albumsResult.appendChild(item);
            });
        } else {
            showMessage(
                albumsResult,
                "Не удалось загрузить альбомы: " + results[0].reason.message,
                true
            );
        }

        // Обработка результата второго запроса.
        userResult.replaceChildren();

        if (results[1].status === "fulfilled") {
            var user = results[1].value;
            var userHeading = document.createElement("h3");
            userHeading.textContent = "Информация о пользователе:";
            userResult.appendChild(userHeading);

            var userItem = document.createElement("div");
            userItem.className = "item";
            addLine(userItem, "Имя: ", user.name);
            addLine(userItem, "Логин: ", user.username);
            addLine(userItem, "Email: ", user.email);
            addLine(userItem, "Телефон: ", user.phone);
            addLine(userItem, "Сайт: ", user.website);
            userResult.appendChild(userItem);
        } else {
            showMessage(
                userResult,
                "Не удалось загрузить пользователя: " + results[1].reason.message,
                true
            );
        }
    } finally {
        button.disabled = false;
    }
}

async function fetchJson(url) {
    var response = await fetch(url);

    if (!response.ok) {
        throw new Error("Ошибка HTTP: " + response.status);
    }

    return await response.json();
}

function showMessage(container, message, isError) {
    var paragraph = document.createElement("p");
    paragraph.textContent = message;
    paragraph.className = isError ? "error" : "muted";
    container.replaceChildren(paragraph);
}

function addLine(container, label, value) {
    var line = document.createElement("div");
    var strong = document.createElement("strong");

    strong.textContent = label;
    line.appendChild(strong);
    line.appendChild(document.createTextNode(
        value === null || value === undefined ? "" : String(value)
    ));

    container.appendChild(line);
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("searchButton")
        .addEventListener("click", searchLocation);

    document.getElementById("locationInput")
        .addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                searchLocation();
            }
        });

    document.getElementById("loadButton")
        .addEventListener("click", loadData);
});
