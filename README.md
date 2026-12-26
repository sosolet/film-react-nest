# FILM!

## Ссылка на проект

http://sosoletdeploy.nomorepartiessite.ru/

## Запуск в Docker

1. Скопируйте `.env.example` в `.env` и заполните значения.
2. Выполните `docker compose up -d --build`.
3. Наполните базу скриптами из `backend/test`: `prac.init.sql`, `prac.films.sql`, `prac.shedules.sql`.

Приложение: http://localhost, pgAdmin: http://localhost:8080.

## Логи

Формат задаётся переменной `LOG_FORMAT`: `dev`, `json` или `tskv`.
