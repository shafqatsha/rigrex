export default defineI18nLocale(async () => {
  return {
    sort: {
      title_asc: "العنوان (أ-ي)",
      title_desc: "العنوان (ي-أ)",
      date_desc: "الأحدث",
      date_asc: "الأقدم",
    },
    filters: {
      location: "تصفية حسب المواقع",
      company: "تصفية حسب الشركات",
      sort_by: "ترتيب حسب",
      search: "بحث",
      reset_filters: "إعادة تعيين الفلاتر",
    },
  };
});
