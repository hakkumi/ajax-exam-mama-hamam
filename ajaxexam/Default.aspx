<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="Default.aspx.cs" Inherits="AjaxExam.Default" %>

<!DOCTYPE html>
<html lang="ru">
<head runat="server">
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Экзаменационная работа AJAX</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            margin: 0;
            padding: 30px 16px;
            color: #1f2937;
        }
        .container { max-width: 900px; margin: 0 auto; }
        .panel {
            background: #fff;
            padding: 22px;
            margin: 18px 0;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,.08);
        }
        input[type=text] {
            box-sizing: border-box;
            width: min(100%, 420px);
            padding: 11px;
            margin: 5px 8px 5px 0;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
        }
        button {
            padding: 11px 18px;
            background: #2563eb;
            color: white;
            border: 0;
            border-radius: 6px;
            cursor: pointer;
        }
        button:hover { background: #1d4ed8; }
        button:disabled { opacity: .6; cursor: wait; }
        .item {
            padding: 12px;
            margin: 9px 0;
            background: #f1f5f9;
            border-radius: 6px;
            overflow-wrap: anywhere;
        }
        .error { color: #b91c1c; font-weight: bold; }
        .muted { color: #64748b; }
    </style>
    <script src="Scripts/ajax.js"></script>
</head>
<body>
    <form id="form1" runat="server">
        <div class="container">
            <h1>Экзаменационная работа по AJAX</h1>

            <section class="panel">
                <h2>1. Поиск локаций Rick and Morty</h2>
                <input id="locationInput" type="text" placeholder="Например, Earth" />
                <button id="searchButton" type="button">Найти</button>
                <div id="locationResult" aria-live="polite"></div>
            </section>

            <section class="panel">
                <h2>2. Параллельная загрузка данных</h2>
                <button id="loadButton" type="button">Загрузить данные</button>
                <div id="albumsResult" aria-live="polite"></div>
                <div id="userResult" aria-live="polite"></div>
            </section>
        </div>
    </form>
</body>
</html>
