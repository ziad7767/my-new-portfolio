// كل عمل = بلوك واحد بين { } وبعده فاصلة.
// video : لينك يوتيوب أو Vimeo أو Google Drive، أو ملف زي "videos/ad.mp4"
//         لو مفيش video يبقى العمل صورة مصغرة وبيظهر في قسمها لوحده
// image : صورة الغلاف أو الصورة المصغرة نفسها (يوتيوب غلافه بييجي لوحده)
// tall  : true للريلز وتيك توك، وشيل السطر لو الفيديو عرضي
// أول فيديو عرضي في القائمة بيظهر كبير بعرض الصفحة.
//
// مثال فيديو:
// { title: "اسم الفيديو", type: "ريلز", text: "سطر عنه.", video: "https://youtu.be/XXXXXXXXXXX", tall: true },
// مثال صورة مصغرة:
// { title: "اسم الصورة", image: "images/thumb-1.webp" },
const projects = [
  {
    title: "الرخصة التجارية",
    type: "موشن جرافيك لـ سيريوس",
    text: "ريل دعائي يشرح متطلبات الرخص التجارية في أبوظبي.",
    video: "videos/serious-license.mp4",
    image: "images/serious-license.webp",
    tall: true,
  },
  {
    title: "التمويل المناسب",
    type: "ريل توعوي لـ ركاز تريد",
    text: "معلومة سريعة عن التمويل للمقيمين في السعودية.",
    video: "videos/rekaz.mp4",
    image: "images/rekaz.webp",
    tall: true,
  },
  {
    title: "كلما زادت الفجوة",
    type: "مونتاج مقطع حواري",
    text: "نصوص متحركة ورسوم تبرز كلام المتحدث.",
    video: "videos/gap.mp4",
    image: "images/gap.webp",
    tall: true,
  },
  {
    title: "معاناة الجيمر المصري",
    type: "ريل كوميدي",
    text: "حكاية قصيرة ساخرة عن أسعار الألعاب في مصر.",
    video: "videos/gamer.mp4",
    image: "images/gamer.webp",
    tall: true,
  },
  // ---- الصور المصغرة ----
  {
    title: "فتاك العرب",
    type: "صورة مصغرة ليوتيوب",
    image: "images/thumb-fattak.webp",
  },
  {
    title: "حسّن حياتك",
    type: "صورة مصغرة ليوتيوب",
    image: "images/thumb-better-life.webp",
  },
];