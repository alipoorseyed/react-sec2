export const portfolioData = {
  ui: {
    navLabel: "ناوبری اصلی",
    scrollProgressLabel: "میزان پیشرفت صفحه",
    skipLinkLabel: "رفتن به محتوای اصلی",
    projectsHint: "برای دیدن توضیحات و ابزارهای هر پروژه، روی آن بزنید.",
    projectTechLabel: "ابزارهای استفاده‌شده در این پروژه",
  },

  nav: [
    { id: "about", label: "درباره من" },
    { id: "skills", label: "مهارت‌ها" },
    { id: "experience", label: "تجربه" },
    { id: "projects", label: "پروژه‌ها" },
    { id: "contact", label: "تماس" },
  ],

  brand: {
    label: "علی پورسیّد",
    href: "#top",
  },

  hero: {
    id: "top",
    name: "سید علی پورسیّد",
    role: "توسعه‌دهنده فرانت‌اند، مدرس و بنیان‌گذار کدکیپ",
    statement:
      "وب‌سایت‌هایی می‌سازم که سریع، تمیز و راحت‌اند؛ و به زبان ساده به دیگران یاد می‌دهم چطور همان‌ها را بسازند.",
    location: "شیراز، ایران",
    links: [
      { label: "دیدن پروژه‌ها", href: "#projects", kind: "primary" },
      { label: "شروع گفت‌وگو", href: "#contact", kind: "secondary" },
    ],
  },

  about: {
    id: "about",
    title: "درباره من",
    paragraphs: [
      "من سید علی پورسیّدم؛ در شیراز زندگی می‌کنم و روزهایم را میان نوشتن کد، ساختن رابط‌های کاربری و تدریس می‌گذرانم. دانشجوی کارشناسی مهندسی کامپیوتر در دانشگاه شهید بهشتی هستم و به‌عنوان دانشجوی مهمان در دانشگاه شیراز هم درس خوانده‌ام.",
      "پیش‌تر به‌صورت پاره‌وقت در فرتاک با Next.js، TypeScript و React کار می‌کردم. حالا مستقل کار می‌کنم و کدکیپ را اداره می‌کنم؛ بوت‌کمپی فارسی‌زبان که در آن برنامه‌نویسی را از پایه و با پروژه‌های واقعی یاد می‌دهم.",
    ],
  },

  skills: {
    id: "skills",
    title: "مهارت‌ها",
    intro: "ابزارهایی که هر روز با آن‌ها کار می‌کنم و مهارت‌هایی که در کدکیپ تدریس می‌کنم.",
    groups: [
      {
        title: "فرانت‌اند",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Framer Motion",
        ],
      },
      {
        title: "بک‌اند و ابزارها",
        items: ["Supabase", "Git"],
      },
      {
        title: "آموزش و همراهی",
        items: ["تدریس", "منتورینگ"],
      },
    ],
  },

  experience: {
    id: "experience",
    title: "تجربه و تحصیل",
    items: [
      {
        org: "کدکیپ",
        role: "بنیان‌گذار و مدرس فرانت‌اند",
        period: "اکنون",
        description:
          "کدکیپ را برای آموزش برنامه‌نویسی به زبان فارسی راه انداختم و آنجا فرانت‌اند تدریس می‌کنم.",
      },
      {
        org: "فرتاک",
        role: "توسعه‌دهنده فرانت‌اند (پاره‌وقت)",
        period: "پیش‌تر",
        description: "روی محصولات تحت وب با Next.js، TypeScript و React کار می‌کردم.",
      },
      {
        org: "دانشگاه شهید بهشتی",
        role: "کارشناسی مهندسی کامپیوتر",
        period: "در حال تحصیل",
        description: "هم‌زمان به‌عنوان دانشجوی مهمان در دانشگاه شیراز نیز درس خوانده‌ام.",
      },
    ],
  },

  projects: {
    id: "projects",
    title: "پروژه‌ها",
    intro: "چند نمونه از کارهایی که ساخته‌ام.",
    items: [
      {
        id: "codekeep-platform",
        title: "پلتفرم کدکیپ",
        summary: "وب‌سایت بوت‌کمپ کدکیپ با صفحه‌های دوره‌ها و ثبت‌نام",
        description:
          "وب‌سایت اصلی کدکیپ؛ جایی که دوره‌ها معرفی می‌شوند و دانشجوها می‌توانند در بوت‌کمپ ثبت‌نام کنند. صفحه‌های دوره‌ها و ثبت‌نام با Next.js ساخته شده‌اند.",
        tech: ["Next.js"],
        link: { label: "مشاهده وب‌سایت", href: "https://codekeep.ir" },
      },
      {
        id: "mait",
        title: "میت (mait)",
        summary: "صفحه فرود فارسی راست‌به‌چپ با چت هوش مصنوعی",
        description:
          "یک صفحه فرود راست‌به‌چپ برای معرفی محصول، همراه با چت هوش مصنوعی که با DeepSeek کار می‌کند.",
        tech: ["Next.js", "DeepSeek"],
      },
      {
        id: "worldcafe-apply",
        title: "WorldCafe Apply",
        summary: "سامانه درخواست با پنل داشبورد و ناوبری واکنش‌گرا",
        description:
          "سامانه ثبت درخواست با یک پنل داشبورد برای مدیریت و ناوبری واکنش‌گرا در اندازه‌های مختلف صفحه.",
        tech: ["Next.js"],
      },
      {
        id: "codekeep-seminar",
        title: "ثبت‌نام سمینار کدکیپ",
        summary: "صفحه ثبت‌نام متصل به Supabase",
        description:
          "صفحه ثبت‌نام یکی از سمینارهای کدکیپ؛ فرم ثبت‌نام به Supabase وصل است تا اطلاعات شرکت‌کنندگان مستقیم ذخیره شود.",
        tech: ["Next.js", "Supabase"],
      },
    ],
  },

  contact: {
    id: "contact",
    title: "تماس",
    intro: "برای همکاری در پروژه، تدریس یا هر پرسش دیگری از راه‌های زیر در ارتباط باشید.",
    links: [
      {
        label: "گیت‌هاب",
        value: "github.com/alipoorseyed",
        href: "https://github.com/alipoorseyed",
      },
      {
        label: "وب‌سایت کدکیپ",
        value: "codekeep.ir",
        href: "https://codekeep.ir",
      },
      // TODO(Ali): replace with your real email address.
      {
        label: "ایمیل",
        value: "ali@example.com",
        href: "mailto:ali@example.com",
      },
      // TODO(Ali): replace with your real phone number and update the tel link too.
      {
        label: "تلفن",
        value: "۰۹۱۲ ۰۰۰ ۰۰۰۰",
        href: "tel:+989120000000",
      },
      // TODO(Ali): replace with your real Telegram username and link.
      {
        label: "تلگرام",
        value: "@ali_example",
        href: "https://t.me/ali_example",
      },
      // TODO(Ali): replace with your real Instagram username and link.
      {
        label: "اینستاگرام",
        value: "@ali.example",
        href: "https://instagram.com/ali.example",
      },
    ],
  },

  footer: {
    text: "© ۱۴۰۵ سید علی پورسیّد",
  },
};
