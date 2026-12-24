import { Translations } from "app/i18n/en"

const ru: Translations = {
  errorScreen: {
    title: "Что-то пошло не так!",
    reset: "Перезапустить приложение",
    traceTitle: "Error from %{name} stack",
  },
  mainNavigator: {
    startTestTab: "Тест",
    changeLogTab: "История",
    settingsTab: "Настройки",
  },
  startTestScreen: {
    title: "Начать тест",
    subtitle: "Выберите количество вопросов и начните тест.",
    questionsCount: "Количество вопросов:",
    startButton: "Начать тест",
  },
  changelogScreen: {
    title: "История изменений",
    changes: [
      {
        version: "0.0.1",
        date: "20.09.2024",
        list: ["Реализовано прохождение теста"],
      },
      {
        version: "0.0.2",
        date: "20.09.2024",
        list: ["Настроен деплой на Vercel и привязан домен"],
      },
      {
        version: "0.0.3",
        date: "21.09.2024",
        list: [
          "Добавлена статистика после прохождения теста",
          "Добавлена обратная связь",
          "Добавлено переключение языка перевода теста",
        ],
      },
      {
        version: "0.0.4",
        date: "22.09.2024",
        list: ["Фиксы по обратной связи"],
      },
      {
        version: "1.0.0",
        date: "23.09.2024",
        list: ["Релиз", "Исправления в переводах"],
      },
      {
        version: "1.0.1",
        date: "06.10.2024",
        list: [
          "Фикс картинок на маленьких экранах",
          "Добавлена история изменений",
          "Исправления в переводах",
        ],
      },
      {
        version: "1.0.2",
        date: "28.10.2024",
        list: ["Исправления в переводах"],
      },
      {
        version: "1.0.3",
        date: "20.12.2024",
        list: ["Исправления в переводах"],
      },
      {
        version: "1.0.4",
        date: "13.05.2025",
        list: ["Исправления в переводах"],
      },
      {
        version: "1.1.0",
        date: "23.05.2026",
        list: [
          "Обширный рефакторинг приложения",
          "Обширные исправления в переводах",
          "Старая версия приложения доступна по адресу:",
          "https://old.argen-driver.koviazin.dev",
        ],
      },
      {
        version: "1.2.0",
        date: "08.08.2026",
        list: [
          "Необязательная статистика использования и отчеты о сбоях: видно, на каких вопросах спотыкаются и что ломается",
          "Приложение спрашивает один раз при первом запуске, ответ можно изменить в настройках",
          "Личные данные не собираются, рекламы нет",
        ],
      },
      {
        version: "1.2.1",
        date: "25.12.2026",
        list: [
          "Исправлены ответы, у которых английский и русский переводы стояли наоборот и верным выглядел неверный ответ",
          "Все 460 вопросов заново сверены с испанским текстом, переводы исправлены больше чем в половине",
        ],
      },
    ],
  },
  settingsScreen: {
    title: "Настройки",
    languageLabel: "Язык интерфейса",
    analyticsLabel: "Помочь улучшить приложение",
    analyticsDescription: "Отправлять статистику использования. Без личных данных и рекламы.",
  },
  telemetryPrompt: {
    title: "Помочь улучшить приложение?",
    body: "Приложение может отправлять, какие экраны вы открываете и как проходят тесты. Так видно, на каких вопросах люди спотыкаются, и что стоит починить.",
    details:
      "Никаких личных данных и ничего из того, что вы вводите. Без рекламы. Изменить решение можно в любой момент в настройках.",
    accept: "Да, отправлять",
    decline: "Нет, спасибо",
  },
  testScreen: {
    header: "Вопрос %{curQuestion}/%{count} (№%{num})",
    showTranslationButton: "показать",
    hideTranslationButton: "скрыть",
    prevButton: "предыдущий",
    nextButton: "следующий",
    passButton: "пропустить",
    stopButton: "прервать тест",
    finishTestButton: "завершить тест",
    resultModalTitle: "Результаты теста",
    resultModalCorrectAnswersLabel: "Верных ответов:",
    resultModalIncorrectAnswersLabel: "Неверных ответов:",
    resultModalPassedAnswersLabel: "Пропущено:",
    resultModalTotalAnswersLabel: "Всего вопросов:",
    resultModalCloseButton: "закрыть",
    openErrorModalButton: "Сообщить о проблеме",
    errorModalTitle: "Выберите тип проблемы",
    errorModalIncorrectTranslation: "Неверный перевод",
    errorModalIncorrectImage: "Неверная картинка",
    errorModalIncorrectCorrectAnswerSpanish: "Неверный правильный ответ (только для испанского)",
    errorModalIncorrectOther: "Другое",
    errorModalCloseButton: "закрыть",
  },
}

export default ru
