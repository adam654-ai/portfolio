// EDIT YOUR DETAILS HERE ONLY / عدّل بياناتك هنا فقط
window.PORTFOLIO = {
  name: { ar: "آدم مهدي", en: "Adam Mahdi" },
  title: { ar: "مطوّر ويب | طالب تقنية المعلومات", en: "Web Developer | IT Student" },
  location: { ar: "المنيا، مصر", en: "Minya, Egypt" },
  bio: {
    ar: "طالب في سنة تانية، قسم تقنية المعلومات IT، جامعة المنيا. بحب أبني مواقع وأنظمة شغالة من الفكرة للتشغيل: واجهات واضحة، وباك إند خفيف، وقواعد بيانات.",
    en: "Second-year IT student at Minya University. I build working websites and systems from idea to launch: clear interfaces, lightweight back ends and databases."
  },
  photo: "assets/adam.jpg",          // delete this line to hide the photo
  email: "adammahdi240@gmail.com",
  whatsapp: "201285352185",
  linkedin: "https://www.linkedin.com/in/adam-mahdi-259217435",
  github: "",                        // TODO: put your GitHub link here, the button hides while empty
  skills: ["C#", "SQL", "HTML", "CSS", "C++"],
  projects: [
    { name: "CareLink", cover: "g1", link: "projects/carelink/index.html",
      type: { ar: "نظام ويب كامل", en: "Full web app" },
      desc: { ar: "نظام حجز مواعيد مستشفى: المريض يدور على دكتور بالتخصص والمنطقة ويحجز ويلغي ويعدّل الميعاد، والدكتور يسجل التشخيص والروشتة، والأدمن يدير الدكاترة والعيادات والتقارير.",
              en: "Hospital appointment system: patients find doctors by specialty and area and book, cancel or reschedule. Doctors record diagnosis and prescriptions. Admins manage doctors, clinics and reports." },
      tech: ["Node.js", "Express", "SQLite", "Vanilla JS"], cta: { ar: "شوف التفاصيل", en: "View case study" } },
    { name: "Visit Egypt", cover: "g5", link: "projects/visit-egypt/index.html",
      type: { ar: "تطبيق حجز سياحي", en: "Tourism booking app" },
      desc: { ar: "ديمو حجز تذاكر مزارات مصر: ١٠ وجهات، دفع تجريبي، تذاكر بـ QR تتفحص عند البوابة، ولوحة أدمن. بالعربي والإنجليزي.",
              en: "Booking demo for Egyptian attractions: 10 destinations, simulated payment, QR tickets validated at the gate, and an admin dashboard. Arabic and English." },
      tech: ["React", "TypeScript", "Tailwind", "QR"], cta: { ar: "شوف التفاصيل", en: "View case study" } },
    { name: "Snap Offer", cover: "g2", link: "projects/snap-offer/index.html",
      type: { ar: "لاندنج بيدج", en: "Landing page" },
      desc: { ar: "صفحة هبوط عربي RTL بتصميم داكن وذهبي، ٣ أزرار تحويل، فورم يبعت على واتساب، وشريط تواصل ثابت على الموبايل.",
              en: "Arabic RTL landing page in dark and gold with 3 call-to-action buttons, a WhatsApp order form and a sticky contact bar on mobile." },
      tech: ["HTML", "CSS", "JavaScript"], cta: { ar: "افتح الصفحة", en: "Open page" } },
    { name: "Bunna Coffee", cover: "g3", link: "projects/bunna-coffee/index.html",
      type: { ar: "لاندنج بيدج", en: "Landing page" },
      desc: { ar: "صفحة منتج لمحمصة بن مختص بالإنجليزي: ألوان دافية، باقات اشتراك، وقسم أسئلة شائعة.",
              en: "Product page for a specialty coffee roaster: warm palette, subscription plans and an FAQ." },
      tech: ["HTML", "CSS", "JavaScript"], cta: { ar: "افتح الصفحة", en: "Open page" } },
    { name: "Pulse Fit", cover: "g4", link: "projects/pulse-fit/index.html",
      type: { ar: "لاندنج بيدج", en: "Landing page" },
      desc: { ar: "صفحة لتطبيق لياقة بتصميم داكن بتدرجات نيون، مع مزايا وخطط أسعار وعدّاد حيّ.",
              en: "Landing page for a fitness app: dark neon gradients, features, pricing plans and live counters." },
      tech: ["HTML", "CSS", "JavaScript"], cta: { ar: "افتح الصفحة", en: "Open page" } }
  ]
};
