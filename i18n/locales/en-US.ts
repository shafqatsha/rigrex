export default defineI18nLocale(async () => {
  return {
    sort: {
      title_asc: "Title (A-Z)",
      title_desc: "Title (Z-A)",
      date_desc: "Most Recent",
      date_asc: "Oldest",
    },
    filters: {
      location: "Filter by locations",
      company: "Filter by companies",
      sort_by: "Sort By",
      search: "Search",
      reset_filters: "Reset Filters",
    },
  };
});
