export default {
  back: "Назад",
  backToLogin: "К входу",
  login: "Вход",
  register: "Регистрация",
  logout: "Выход",
  email: "Email",
  password: "Пароль",
  showPassword: "Показать пароль",
  hidePassword: "Скрыть пароль",
  loading: "Загрузка…",
  portal: "Portal",
  footerCopyright: "© {{year}} PDP Education Ecosystem",
  submitting: "Отправка…",
  logoAlt: "PDP Ecosystem — логотип",
  teacherRegisterTitle: "Аккаунт преподавателя",
  teacherRegisterSubtitle: "Заполните данные — администратор подтвердит",
  subjectPlaceholder: "Предмет (напр. Frontend)",
  experiencePlaceholder: "Опыт (напр. 3 года)",
  teacherRegisterCta: "Отправить заявку",
  teacherRegisterLoading: "Отправляем…",
  errorsTeacher: {
    subjectRequired: "Укажите предмет",
    experienceRequired: "Укажите опыт",
  },

  loginTitle: "С возвращением",
  loginSubtitle: "Войдите в свой аккаунт, чтобы продолжить обучение",
  emailPlaceholder: "Email адрес",
  passwordPlaceholder: "Пароль",
  forgotPassword: "Забыли пароль?",
  loginCta: "Войти",
  loginLoading: "Входим…",
  noAccount: "Нет аккаунта?",
  createAccount: "Создать",
  errors: {
    emailInvalid: "Введите корректный email",
    passwordShort: "Пароль должен быть не короче 8 символов",
  },

  registerTitle: "Аккаунт студента",
  registerSubtitle: "Заполните данные для начала обучения",
  fullNamePlaceholder: "Полное имя",
  groupPlaceholder: "Группа / Курс (напр. Frontend N12)",
  directionPlaceholder: "Направление (напр. Frontend)",
  agreePrefix: "Я согласен с",
  agreeTerms: "условиями",
  agreeAnd: "и",
  agreePrivacy: "политикой конфиденциальности",
  agreeSuffix: "",
  passwordStrength: {
    weak: "Слабый",
    medium: "Средний",
    strong: "Надёжный",
  },
  registerCta: "Создать аккаунт",
  registerLoading: "Создаём…",
  alreadyHaveAccount: "Уже есть аккаунт?",
  errorsReg: {
    nameShort: "Введите имя (мин. 2 символа)",
    groupRequired: "Укажите группу / курс",
    directionRequired: "Укажите направление",
    agreeRequired: "Нужно принять условия",
  },

  forgotTitle: "Забыли пароль?",
  forgotSubtitle: "Укажите email, на который придёт код для сброса пароля.",
  sendCode: "Отправить код",
  sendingCode: "Отправляем…",
  forgotNote:
    "Код действует 15 минут. Если письмо не пришло — проверьте «Спам» и запросите заново.",
  forgotSendingA11y: "Отправляем код на указанный email",

  verifyTitle: "Проверьте почту",
  verifySubtitleWithEmail: "Мы отправили 6-значный код на {{email}}.",
  verifySubtitle: "Введите 6-значный код из письма.",
  verifyCta: "Подтвердить код",
  verifyLoading: "Проверяем…",
  resendIn: "Отправить снова через {{seconds}} с",
  resend: "Отправить код снова",
  codeGroupLabel: "Код подтверждения, 6 цифр",
  digitLabel: "Цифра {{current}} из {{total}}",
  errorsVerify: {
    incomplete: "Введите 6-значный код из письма",
  },
  mailHintTitle: "Не пришло письмо?",
  mailHint: "Проверьте папку «Спам» или запросите новый код через 30 секунд.",
  srVerifying: "Проверяем код",
  srResent: "Код отправлен повторно, повтор через {{seconds}} секунд",

  inviteTitle: "Подтвердите приглашение",
  inviteSubtitle:
    "Введите код приглашения, который выдал администратор вашей академии.",
  inviteCta: "Подтвердить код",
  inviteLoading: "Проверяем…",
  inviteGroupLabel: "Код приглашения, 6 символов",
  inviteCharLabel: "Символ {{current}} из {{total}}",
  errorsInvite: {
    incomplete: "Введите 6-символьный код приглашения",
  },
  inviteHint:
    "Хотите подтвердить документами? Попросите администратора учреждения проверить ваш профиль преподавателя — мы пришлём письмо со ссылкой.",
  srInviteVerifying: "Проверяем код приглашения",

  roleTitle: "Выберите роль",
  roleSubtitle: "Для продолжения выберите ваш тип аккаунта",
  roles: {
    student: { title: "Студент", desc: "Курсы, задания и расписание" },
    teacher: { title: "Преподаватель", desc: "Группы, уроки и проверка работ" },
    admin: { title: "Администратор", desc: "Управление учебным процессом" },
  },
  roleAriaTemplate: "{{title}}. {{desc}}",
  haveAccount: "Уже есть аккаунт?",

  newPassTitle: "Новый пароль",
  newPassSubtitle: "Придумайте новый пароль — не короче 8 символов.",
  newPassPlaceholder: "Новый пароль",
  confirmPassPlaceholder: "Повторите пароль",
  updatePassword: "Обновить пароль",
  updatingPassword: "Обновляем…",
  passwordsMatch: "Пароли совпадают",
  passwordsMismatch: "Пароли не совпадают",
  errorsNewPass: {
    tooShort: "Пароль должен быть не короче 8 символов",
    confirmRequired: "Повторите пароль",
    mismatch: "Пароли не совпадают",
  },
  newPassSessionsNote:
    "После обновления пароля все активные сессии останутся валидными.",

  passUpdatedTitle: "Пароль обновлён",
  passUpdatedSubtitle:
    "Ваш пароль был успешно изменён. Теперь вы можете войти с новыми данными.",
  backToLoginCta: "Вернуться к входу",

  workspaceLabel: "Загружаем рабочее пространство",
  workspaceDescription: "Готовим ваши курсы, задачи и прогресс…",
  workspaceSrHint: "Пожалуйста, подождите, идёт загрузка данных.",

  welcome: {
    title1: "PDP",
    title2: "Ecosystem",
    subtitle: "Единое цифровое пространство для учёбы, роста и результата.",
    features: {
      schedule: {
        title: "Кабинет и расписание",
        detail:
          "Занятия, задания и расписание в одном месте — ничего не пропустите.",
      },
      progress: {
        title: "Прогресс и достижения",
        detail: "Каждый шаг под контролем: баллы, уровни и сертификаты.",
      },
      projects: {
        title: "Проекты и менторы",
        detail:
          "Работайте над реальными проектами и получайте обратную связь от менторов.",
      },
    },
    proof: {
      students: "Студентов",
      courses: "Курсов",
      satisfied: "Довольны",
    },
    getStarted: "Начать",
    haveAccount: "Уже есть аккаунт?",
    login: "Войти",
    termsAccepted: "Условия приняты",
    termsAcceptedDesc: "Теперь можно начинать обучение.",
  },

  banner: {
    platformOnline: "Платформа онлайн",
    segments: {
      academy: {
        label: "Academy",
        desc: "Практические IT-курсы с менторами: от первых строк кода до первой работы в индустрии.",
        stats: {
          students: "Студентов",
          courses: "Курсов",
          satisfied: "Довольны",
        },
      },
      university: {
        label: "University",
        desc: "Университетская среда в цифре: программы, расписание и успеваемость в одном окне.",
        stats: {
          students: "Студентов",
          programs: "Программ",
          satisfied: "Довольны",
        },
      },
      school: {
        label: "School",
        desc: "Школьное IT-направление: кружки, проекты и понятный прогресс для учеников и родителей.",
        stats: {
          students: "Учеников",
          clubs: "Кружков",
          satisfied: "Довольны",
        },
      },
    },
    segmentAriaLabel: "Направление платформы",
    goalTitle: "Цель недели",
    goalProgress: "5 из 7 занятий",
    goalProgressSuffix: "пройдено",
    topWeek: "Топ недели",
    copyright: "© {{year}} PDP Education Ecosystem",
    tashkent: "Ташкент",
  },
};
