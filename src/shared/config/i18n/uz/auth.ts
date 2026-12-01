export default {
  // ── общие ──
  back: "Orqaga",
  backToLogin: "Kirishga qaytish",
  login: "Kirish",
  register: "Ro'yxatdan o'tish",
  logout: "Chiqish",
  email: "Email",
  password: "Parol",
  showPassword: "Parolni ko'rsatish",
  hidePassword: "Parolni yashirish",
  loading: "Yuklanmoqda…",
  submitting: "Yuborilmoqda…",
  logoAlt: "PDP Ecosystem — logotip",
  teacherRegisterTitle: "O'qituvchi akkaunti",
  teacherRegisterSubtitle:
    "Ma'lumotlaringizni to'ldiring — administrator tasdiqlaydi",
  subjectPlaceholder: "Fan (masalan, Frontend)",
  experiencePlaceholder: "Tajriba (masalan, 3 yil)",
  teacherRegisterCta: "Ariza yuborish",
  teacherRegisterLoading: "Yuborilmoqda…",
  errorsTeacher: {
    subjectRequired: "Fanni koʻrsating",
    experienceRequired: "Tajribani koʻrsating",
  },
  portal: "Portal",
  footerCopyright: "© {{year}} PDP Education Ecosystem",

  // ── LoginStep ──
  loginTitle: "Xush kelibsiz",
  loginSubtitle: "O'qishni davom ettirish uchun hisobingizga kiring",
  emailPlaceholder: "Email manzil",
  passwordPlaceholder: "Parol",
  forgotPassword: "Parolni unutdingizmi?",
  loginCta: "Kirish",
  loginLoading: "Kirilmoqda…",
  noAccount: "Hisobingiz yo'qmi?",
  createAccount: "Yaratish",
  errors: {
    emailInvalid: "To'g'ri email kiriting",
    passwordShort: "Parol kamida 8 belgidan iborat bo'lishi kerak",
  },

  // ── StudentRegisterStep ──
  registerTitle: "Talaba akkaunti",
  registerSubtitle: "O'qishni boshlash uchun ma'lumotlarni to'ldiring",
  fullNamePlaceholder: "Toʻliq ism",
  groupPlaceholder: "Guruh / Kurs (masalan, Frontend N12)",
  directionPlaceholder: "Yo'nalish (masalan, Frontend)",
  agreePrefix: "Men",
  agreeTerms: "shartlarga",
  agreeAnd: "va",
  agreePrivacy: "maxfiylik siyosatiga",
  agreeSuffix: "roziman",
  passwordStrength: {
    weak: "Zaif",
    medium: "O'rtacha",
    strong: "Ishonchli",
  },
  registerCta: "Akkaunt yaratish",
  registerLoading: "Yaratilmoqda…",
  alreadyHaveAccount: "Hisobingiz bormi?",
  errorsReg: {
    nameShort: "Ism kiriting (kamida 2 belgi)",
    groupRequired: "Guruh / kursni koʻrsating",
    directionRequired: "Yo'nalishni ko'rsating",
    agreeRequired: "Shartlarni qabul qilish kerak",
  },

  // ── ForgotPasswordStep ──
  forgotTitle: "Parolni unutdingizmi?",
  forgotSubtitle: "Parolni tiklash kodi yuboriladigan emailni ko'rsating.",
  sendCode: "Kod yuborish",
  sendingCode: "Yuborilmoqda…",
  forgotNote:
    "Kod 15 daqiqa amal qiladi. Xat kelmasa — «Spam»ni tekshirib, qayta so'rang.",
  forgotSendingA11y: "Ko'rsatilgan emailga kod yuborilmoqda",

  // ── VerifyCodeStep ──
  verifyTitle: "Pochtani tekshiring",
  verifySubtitleWithEmail: "Biz 6 xonali kodni {{email}} manziliga yubordik.",
  verifySubtitle: "Xatdagi 6 xonali kodni kiriting.",
  verifyCta: "Kodni tasdiqlash",
  verifyLoading: "Tekshirilmoqda…",
  resendIn: "Qayta yuborish {{seconds}} s dan keyin",
  resend: "Kodni qayta yuborish",
  codeGroupLabel: "Tasdiqlash kodi, 6 raqam",
  digitLabel: "{{current}}-raqam, {{total}} tadan",
  errorsVerify: {
    incomplete: "Xatdagi 6 xonali kodni kiriting",
  },
  mailHintTitle: "Xat kelmadimi?",
  mailHint:
    "«Spam» papkasini tekshiring yoki 30 soniyadan so'ng yangi kod so'rang.",
  srVerifying: "Kod tekshirilmoqda",
  srResent:
    "Kod qayta yuborildi, {{seconds}} soniyadan keyin qayta urinib koʻring",

  // ── VerifyInviteStep ──
  inviteTitle: "Taklifnomani tasdiqlang",
  inviteSubtitle: "Akademiya administratori bergan taklif kodini kiriting.",
  inviteCta: "Kodni tasdiqlash",
  inviteLoading: "Tekshirilmoqda…",
  inviteGroupLabel: "Taklif kodi, 6 belgi",
  inviteCharLabel: "{{current}}-belgi, {{total}} tadan",
  errorsInvite: {
    incomplete: "6 belgili taklif kodini kiriting",
  },
  inviteHint:
    "Hujjatlar bilan tasdiqlamoqchimisiz? Muassasa administratoridan professor profilingizni tekshirishni so'rang — biz havolali xat yuboramiz.",
  srInviteVerifying: "Taklif kodi tekshirilmoqda",

  // ── ChooseRoleStep ──
  roleTitle: "Rolni tanlang",
  roleSubtitle: "Davom etish uchun akkaunt turini tanlang",
  roles: {
    student: {
      title: "Talaba",
      desc: "Kurslar, topshiriqlar va jadval",
    },
    teacher: {
      title: "O'qituvchi",
      desc: "Guruhlar, darslar va ishlarni tekshirish",
    },
    admin: {
      title: "Administrator",
      desc: "O'quv jarayonini boshqarish",
    },
  },
  roleAriaTemplate: "{{title}}. {{desc}}",
  haveAccount: "Hisobingiz bormi?",

  // ── SetNewPasswordStep ──
  newPassTitle: "Yangi parol",
  newPassSubtitle: "Yangi parol o'ylab toping — kamida 8 belgi.",
  newPassPlaceholder: "Yangi parol",
  confirmPassPlaceholder: "Parolni takrorlang",
  updatePassword: "Parolni yangilash",
  updatingPassword: "Yangilanmoqda…",
  passwordsMatch: "Parollar mos keladi",
  passwordsMismatch: "Parollar mos kelmaydi",
  errorsNewPass: {
    tooShort: "Parol kamida 8 belgidan iborat bo'lishi kerak",
    confirmRequired: "Parolni takrorlang",
    mismatch: "Parollar mos kelmaydi",
  },
  newPassSessionsNote:
    "Parol yangilangandan keyin barcha faol sessiyalar amal qiladi.",

  // ── PasswordUpdatedStep ──
  passUpdatedTitle: "Parol yangilandi",
  passUpdatedSubtitle:
    "Parolingiz muvaffaqiyatli o'zgartirildi. Endi yangi ma'lumotlar bilan kirishingiz mumkin.",
  backToLoginCta: "Kirishga qaytish",

  // ── WorkspaceLoadingStep ──
  workspaceLabel: "Ish maydoni yuklanmoqda",
  workspaceDescription:
    "Kurslaringiz, vazifalaringiz va jarayoningiz tayyorlanmoqda…",
  workspaceSrHint: "Iltimos, kuting, maʼlumotlar yuklanmoqda.",

  // ── WelcomeStep ──
  welcome: {
    title1: "PDP",
    title2: "Ecosystem",
    subtitle: "O'qish, o'sish va natijaga erishish uchun yagona raqamli muhit.",
    features: {
      schedule: {
        title: "Kabinet va jadval",
        detail:
          "Darslar, topshiriqlar va jadval bir joyda — hech narsani o'tkazib yubormaysiz.",
      },
      progress: {
        title: "Jarayon va yutuqlar",
        detail: "Har bir qadam kuzatiladi: ballar, darajalar va sertifikatlar.",
      },
      projects: {
        title: "Loyihalar va mentorlar",
        detail: "Haqiqiy loyihalar ustida ishlang va mentorlardan fikr oling.",
      },
    },
    proof: {
      students: "Talabalar",
      courses: "Kurslar",
      satisfied: "Mamnun",
    },
    getStarted: "Boshlash",
    haveAccount: "Hisobingiz bormi?",
    login: "Kirish",
    termsAccepted: "Shartlar qabul qilindi",
    termsAcceptedDesc: "Endi o'qishni boshlashingiz mumkin.",
  },

  // ── AuthLeftBanner ──
  banner: {
    platformOnline: "Platforma onlayn",
    segments: {
      academy: {
        label: "Akademiya",
        desc: "Amaliy IT-kurslar mentorlar bilan: birinchi kod satrlaridan to sanoatdagi birinchi ishgacha.",
        stats: {
          students: "Talabalar",
          courses: "Kurslar",
          satisfied: "Mamnun",
        },
      },
      university: {
        label: "Universitet",
        desc: "Raqamli universitet muhiti: dasturlar, jadval va o'zlashtirish bir oynada.",
        stats: {
          students: "Talabalar",
          programs: "Dasturlar",
          satisfied: "Mamnun",
        },
      },
      school: {
        label: "Maktab",
        desc: "Maktab IT-yo'nalishi: to'garaklar, loyihalar va o'quvchilar hamda ota-onalar uchun tushunarli jarayon.",
        stats: {
          students: "O'quvchilar",
          clubs: "To'garaklar",
          satisfied: "Mamnun",
        },
      },
    },
    segmentAriaLabel: "Platforma yoʻnalishi",
    goalTitle: "Hafta maqsadi",
    goalProgress: "7 tadan 5 tasi",
    goalProgressSuffix: "o'tildi",
    topWeek: "Hafta yetakchilari",
    copyright: "© {{year}} PDP Education Ecosystem",
    tashkent: "Toshkent",
  },
};
