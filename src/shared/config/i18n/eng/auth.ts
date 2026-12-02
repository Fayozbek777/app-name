export default {
  titleHelpDesc: {
    description:
      "Practical IT courses with mentors: from your first lines of code to your first job in the industry.",
  },

  legal: {
    close: "Close",
    closeCta: "Close",
    accept: "I accept the terms",
    tabs: {
      terms: "Terms",
      privacy: "Privacy",
    },
    terms: {
      title: "Terms of Use",
      sections: {
        general: {
          h: "General provisions",
          p: "The PDP Ecosystem platform provides access to learning materials, schedule, progress tracking and team projects. By registering, you confirm that you have read and accepted these terms.",
        },
        account: {
          h: "Account",
          p: "You are responsible for the accuracy of the data provided during registration and for keeping access to your account secure. Do not share your password with third parties.",
        },
        rules: {
          h: "Rules of use",
          p: "It is prohibited to disrupt the platform, bypass access restrictions, or publish materials that violate the rights of others or the law.",
        },
        materials: {
          h: "Learning materials",
          p: "Course materials are protected by copyright and are intended for personal learning. Copying and distribution without the consent of the rights holder are not allowed.",
        },
        changes: {
          h: "Changes to the terms",
          p: "The terms may be updated. We will notify you of significant changes in your account.",
        },
      },
    },

    privacy: {
      title: "Privacy Policy",
      sections: {
        collect: {
          h: "What data we collect",
          p: "Name, contact details, information about the learning process (schedule, progress, scores) and technical data about the use of the platform.",
        },
        why: {
          h: "Why we need this data",
          p: "To provide access to the platform, personalize learning, send notifications and improve the service.",
        },
        thirdParties: {
          h: "Transfer to third parties",
          p: "We do not sell personal data. Transfer is possible only to service partners necessary for the operation of the platform, and as required by law.",
        },
        storage: {
          h: "Storage and protection",
          p: "Data is stored for the duration of the studies and a reasonable period after it. We apply organizational and technical protection measures.",
        },
        rights: {
          h: "Your rights",
          p: "You can request access to your data, its correction or deletion through support in your account.",
        },
      },
    },
  },
  back: "Back",
  backToLogin: "Back to login",
  login: "Login",
  register: "Register",
  logout: "Logout",
  email: "Email",
  password: "Password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  portal: "Portal",
  footerCopyright: "© {{year}} PDP Education Ecosystem",
  loading: "Loading…",
  submitting: "Submitting…",
  logoAlt: "PDP Ecosystem — logo",
  teacherRegisterTitle: "Teacher account",
  teacherRegisterSubtitle:
    "Fill in your details — an administrator will confirm",
  subjectPlaceholder: "Subject (e.g. Frontend)",
  experiencePlaceholder: "Experience (e.g. 3 years)",
  teacherRegisterCta: "Submit application",
  teacherRegisterLoading: "Submitting…",
  errorsTeacher: {
    subjectRequired: "Specify the subject",
    experienceRequired: "Specify your experience",
  },
  loginTitle: "Welcome back",
  loginSubtitle: "Sign in to your account to continue learning",
  emailPlaceholder: "Email address",
  passwordPlaceholder: "Password",
  forgotPassword: "Forgot password?",
  loginCta: "Sign in",
  loginLoading: "Signing in…",
  noAccount: "Don't have an account?",
  createAccount: "Create",
  errors: {
    emailInvalid: "Enter a valid email",
    passwordShort: "Password must be at least 8 characters",
  },

  registerTitle: "Student account",
  registerSubtitle: "Fill in the details to start learning",
  fullNamePlaceholder: "Full name",
  groupPlaceholder: "Group / Course (e.g. Frontend N12)",
  directionPlaceholder: "Direction (e.g. Frontend)",
  agreePrefix: "I agree to the",
  agreeTerms: "terms",
  agreeAnd: "and",
  agreePrivacy: "privacy policy",
  agreeSuffix: "",
  passwordStrength: {
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
  },
  registerCta: "Create account",
  registerLoading: "Creating…",
  alreadyHaveAccount: "Already have an account?",
  errorsReg: {
    nameShort: "Enter your name (min. 2 characters)",
    groupRequired: "Specify your group / course",
    directionRequired: "Specify your direction",
    agreeRequired: "You must accept the terms",
  },

  forgotTitle: "Forgot password?",
  forgotSubtitle: "Enter the email where the reset code will be sent.",
  sendCode: "Send code",
  sendingCode: "Sending…",
  forgotNote:
    "The code is valid for 15 minutes. If you did not receive the email, check Spam and request a new one.",
  forgotSendingA11y: "Sending code to the specified email",

  verifyTitle: "Check your email",
  verifySubtitleWithEmail: "We sent a 6-digit code to {{email}}.",
  verifySubtitle: "Enter the 6-digit code from the email.",
  verifyCta: "Verify code",
  verifyLoading: "Verifying…",
  resendIn: "Resend in {{seconds}} s",
  resend: "Resend code",
  codeGroupLabel: "Verification code, 6 digits",
  digitLabel: "Digit {{current}} of {{total}}",
  errorsVerify: {
    incomplete: "Enter the 6-digit code from the email",
  },
  mailHintTitle: "Didn't get the email?",
  mailHint: "Check your Spam folder or request a new code in 30 seconds.",
  srVerifying: "Verifying code",
  srResent: "Code resent, retry in {{seconds}} seconds",

  inviteTitle: "Confirm invitation",
  inviteSubtitle:
    "Enter the invitation code provided by your academy's administrator.",
  inviteCta: "Verify code",
  inviteLoading: "Verifying…",
  inviteGroupLabel: "Invitation code, 6 characters",
  inviteCharLabel: "Character {{current}} of {{total}}",
  errorsInvite: {
    incomplete: "Enter the 6-character invitation code",
  },
  inviteHint:
    "Want to verify with documents? Ask your institution administrator to review your teacher profile — we will send an email with a link.",
  srInviteVerifying: "Verifying invitation code",

  roleTitle: "Choose your role",
  roleSubtitle: "Select your account type to continue",
  roles: {
    student: { title: "Student", desc: "Courses, tasks and schedule" },
    teacher: { title: "Teacher", desc: "Groups, lessons and grading" },
    admin: { title: "Administrator", desc: "Manage the learning process" },
  },
  roleAriaTemplate: "{{title}}. {{desc}}",
  haveAccount: "Already have an account?",

  newPassTitle: "New password",
  newPassSubtitle: "Create a new password — at least 8 characters.",
  newPassPlaceholder: "New password",
  confirmPassPlaceholder: "Repeat password",
  updatePassword: "Update password",
  updatingPassword: "Updating…",
  passwordsMatch: "Passwords match",
  passwordsMismatch: "Passwords do not match",
  errorsNewPass: {
    tooShort: "Password must be at least 8 characters",
    confirmRequired: "Repeat the password",
    mismatch: "Passwords do not match",
  },
  newPassSessionsNote:
    "After updating the password, all active sessions will remain valid.",

  passUpdatedTitle: "Password updated",
  passUpdatedSubtitle:
    "Your password has been updated successfully. You can now sign in with the new credentials.",
  backToLoginCta: "Back to login",

  workspaceLabel: "Loading workspace",
  workspaceDescription: "Preparing your courses, tasks and progress…",
  workspaceSrHint: "Please wait, data is loading.",

  welcome: {
    title1: "Welcome to PDP",
    title2: "PDP",
    subtitle: "A single digital space for learning, growth and results.",
    features: {
      schedule: {
        title: "Dashboard and schedule",
        detail:
          "Classes, tasks and schedule in one place — never miss a thing.",
      },
      progress: {
        title: "Progress and achievements",
        detail: "Every step tracked: scores, levels and certificates.",
      },
      projects: {
        title: "Projects and mentors",
        detail: "Work on real projects and get feedback from mentors.",
      },
    },
    proof: {
      students: "Students",
      courses: "Courses",
      satisfied: "Satisfied",
    },
    getStarted: "Get started",
    haveAccount: "Already have an account?",
    login: "Sign in",
    termsAccepted: "Terms accepted",
    termsAcceptedDesc: "You can start learning now.",
  },

  banner: {
    segments: {
      academy: {
        label: "Academy",
        desc: "Hands-on IT courses with mentors: from the first line of code to your first industry job.",
        stats: {
          students: "Students",
          courses: "Courses",
          satisfied: "Satisfied",
        },
      },
      university: {
        label: "University",
        desc: "University environment in digital: programs, schedule and performance in one window.",
        stats: {
          students: "Students",
          programs: "Programs",
          satisfied: "Satisfied",
        },
      },
      school: {
        label: "School",
        desc: "School IT track: clubs, projects and clear progress for students and parents.",
        stats: {
          students: "Students",
          clubs: "Clubs",
          satisfied: "Satisfied",
        },
      },
    },
    segmentAriaLabel: "Platform track",
    goalTitle: "Weekly goal",
    goalProgress: "5 of 7 lessons",
    goalProgressSuffix: "completed",
    topWeek: "Top of the week",
    copyright: "© {{year}} PDP Education Ecosystem",
    tashkent: "Tashkent",
  },
};
