export type ChangelogEntry = {
  version: string
  date: string
  list: string[]
}

const en = {
  errorScreen: {
    title: "Something went wrong!",
    reset: "RESET APP",
    traceTitle: "Error from %{name} stack",
  },
  mainNavigator: {
    startTestTab: "Test",
    changeLogTab: "Changelog",
    settingsTab: "Settings",
  },
  startTestScreen: {
    title: "Start test",
    subtitle: "Choose amount of questions and start the test.",
    questionsCount: "Questions:",
    startButton: "Start test",
  },
  changelogScreen: {
    title: "Changelog",
    changes: [
      {
        version: "0.0.1",
        date: "20.09.2024",
        list: ["Implemented test passing"],
      },
      {
        version: "0.0.2",
        date: "20.09.2024",
        list: ["Set up deploy to Vercel and bind domain"],
      },
      {
        version: "0.0.3",
        date: "21.09.2024",
        list: [
          "Added statistics after passing the test",
          "Added feedback",
          "Added language switch for test translation",
        ],
      },
      {
        version: "0.0.4",
        date: "22.09.2024",
        list: ["Feedback fixes"],
      },
      {
        version: "1.0.0",
        date: "23.09.2024",
        list: ["Release", "Translation fixes"],
      },
      {
        version: "1.0.1",
        date: "06.10.2024",
        list: ["Fix images on small screens", "Added changelog", "Translation fixes"],
      },
      {
        version: "1.0.2",
        date: "28.10.2024",
        list: ["Translation fixes"],
      },
      {
        version: "1.0.3",
        date: "20.12.2024",
        list: ["Translation fixes"],
      },
      {
        version: "1.0.4",
        date: "13.05.2025",
        list: ["Translation fixes"],
      },
      {
        version: "1.1.0",
        date: "23.05.2026",
        list: [
          "Major app refactoring",
          "Extensive translation fixes",
          "Old version of the app is available at:",
          "https://old.argen-driver.koviazin.dev",
        ],
      },
      {
        version: "1.2.0",
        date: "08.08.2026",
        list: [
          "Optional usage statistics and crash reports, so it is visible which questions trip people up and what breaks",
          "The app asks once on the first launch, and the answer can be changed at any time in Settings",
          "Nothing personal is collected and there is no advertising",
        ],
      },
      {
        version: "1.2.1",
        date: "25.12.2026",
        list: [
          "Fixed answers whose English and Russian translations were swapped, so the wrong answer looked correct",
          "All 460 questions checked against the Spanish text again, translations corrected in more than half of them",
        ],
      },
    ] as ChangelogEntry[],
  },
  settingsScreen: {
    title: "Settings",
    languageLabel: "Interface language",
    analyticsLabel: "Help improve the app",
    analyticsDescription: "Send usage statistics. No personal data, no advertising.",
  },
  telemetryPrompt: {
    title: "Help improve the app?",
    body: "The app can send which screens you open and how tests go, so I can see which questions trip people up and fix what is worth fixing.",
    details:
      "Never any personal data and never anything you type. No advertising. You can change this at any time in Settings.",
    accept: "Sure, send statistics",
    decline: "No, thanks",
  },
  testScreen: {
    header: "Question %{curQuestion}/%{count} (#%{num})",
    showTranslationButton: "show translation",
    hideTranslationButton: "hide translation",
    prevButton: "Prev",
    nextButton: "Next",
    passButton: "Pass",
    stopButton: "Stop test",
    finishTestButton: "Finish test",
    resultModalTitle: "Test results",
    resultModalCorrectAnswersLabel: "Correct answers:",
    resultModalIncorrectAnswersLabel: "Incorrect answers:",
    resultModalPassedAnswersLabel: "Passed:",
    resultModalTotalAnswersLabel: "Total answers:",
    resultModalCloseButton: "close",
    openErrorModalButton: "Report an issue",
    errorModalTitle: "Select type of issue",
    errorModalIncorrectTranslation: "Incorrect translation",
    errorModalIncorrectImage: "Incorrect image",
    errorModalIncorrectCorrectAnswerSpanish: "Incorrect correct answer (only for Spanish)",
    errorModalIncorrectOther: "Other",
    errorModalCloseButton: "close",
  },
}

export default en
export type Translations = typeof en
