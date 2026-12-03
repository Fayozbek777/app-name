import { DashboardData } from "../types/dashboard.types";

export const dashboardApi = {
  getDashboardData: async (): Promise<DashboardData> => {
    await new Promise((r) => setTimeout(r, 50)); // Минимальная имитация сети для быстрого рендера
    return {
      name: "Azizekbek Karimov",
      role: "Frontend - Junior - PDP Chilonzor",
      student: {
        id: "1",
        name: "Azizekbek Karimov",
        role: "Frontend - Junior - PDP Chilonzor",
      },
      stats: { coins: 2450, points: 12840, ratingPlace: 12, ratingDelta: 3 },
      homework: {
        id: "1",
        subject: "REST API",
        title: "8.3 — REST API",
        progress: 68,
        deadlineText: "1 kun 04 soat qoldi",
      },
      upcomingLesson: {
        id: "1",
        title: "React · State management",
        teacherName: "Azizekbek Karimov",
        dateText: "28-oktabr · 16:00",
      },
      groupLeaders: [
        { id: "1", name: "Madina", points: 14280 },
        { id: "2", name: "Javohir", points: 13650 },
        { id: "3", name: "Azizek", points: 12840 },
      ],
      coinProgress: {
        weeklyEarned: 120,
        level: "Junior - 4-daraja",
        description: "API bilan haqiqiy loyihalar yaratish.",
      },
      miniGames: [
        { id: "1", title: "Game answer to the question" },
        { id: "2", title: "Game answer to the question" },
        { id: "3", title: "Game answer to the question" },
      ],
      weeklyActivity: [
        { day: "Du", hours: 2 },
        { day: "Se", hours: 4 },
        { day: "Ch", hours: 3 },
        { day: "Pa", hours: 5 },
        { day: "Ju", hours: 4.5 },
        { day: "Sh", hours: 8, isToday: true },
        { day: "Ya", hours: 3 },
      ],
      library: [
        {
          id: "1",
          title: "Podkastlar",
          type: "podcast",
          meta: "IT dunyosini tinglang",
        },
        {
          id: "2",
          title: "Videolar",
          type: "video",
          meta: "Dasturlash darslari",
        },
        {
          id: "3",
          title: "Kitoblar",
          type: "book",
          meta: "Python - React - SQL",
        },
      ],
      services: [
        {
          id: "1",
          title: "Sinov suhbati",
          description: "Karyerangizga tayyorlaning",
          icon: "MessageSquare",
        },
        {
          id: "2",
          title: "PDP do'koni",
          description: "Tangalami sovg'aga almashtiring",
          icon: "ShoppingBag",
        },
        {
          id: "3",
          title: "CV va portfolio",
          description: "Ishga tayyor profilingiz",
          icon: "FileText",
        },
        {
          id: "4",
          title: "Sertifikat imtihoni",
          description: "Bilimingizni tasdiqlang",
          icon: "Award",
        },
        {
          id: "5",
          title: "Do'stingizni qiling",
          description: "Birga o'qing",
          icon: "Users",
        },
      ],
    };
  },
};
