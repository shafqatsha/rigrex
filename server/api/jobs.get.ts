import jobs from "./db/JOSB_MOCK_DATA.json";

export default defineEventHandler((event) => {
  try {
    const query = getQuery(event);
    const limit: number = +(query.limit || 25);
    const page: number = +(query.page || 1);
    const id: number = +(query.id || 0);
    if (id && id > 0) {
      const job = jobs.find((job) => job.id === id);
      if (job) {
        return {
          statusCode: 200,
          statusMessage: "Job fetched successfully",
          data: job,
        };
      } else {
        return createError({
          statusCode: 404,
          statusMessage: "Job not found",
        });
      }
    }
    let items = [];
    if (query.location) {
      const byLoc = jobs.filter((job) => job.location === query.location);
      items.push(...byLoc);
    }
    if (query.company) {
      const byCompanies = jobs.filter((job) => job.company === query.company);
      items.push(...byCompanies);
    }

    if (!query.location && !query.company) {
      items = jobs;
    }

    if (query.search) {
      items = items.filter((job) =>
        job.title.toLowerCase().includes(query.search?.toLowerCase())
      );

      console.log(items);
    }

    if (query.sort_by) {
      items.sort((a, b) => {
        if (query.sort_by === "title_asc") {
          return a.title.localeCompare(b.title);
        } else if (query.sort_by === "title_desc") {
          return b.title.localeCompare(a.title);
        } else if (query.sort_by === "date_asc") {
          items.sort((a, b) => {
            return (
              new Date(a.datePosted).getTime() -
              new Date(b.datePosted).getTime()
            );
          });
        } else if (query.sort_by === "date_desc") {
          return (
            new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime()
          );
        }
        return 0;
      });
    }

    const total_pages: number = Math.ceil(items.length / limit);
    let current_jobs = items.slice((page - 1) * limit, page * limit);

    // 0, 25
    return {
      statusCode: 200,
      statusMessage: "Jobs fetched successfully",
      data: current_jobs,
      meta: {
        total_pages,
        page,
        limit,
      },
    };
  } catch (error) {
    return createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      data: error,
    });
  }
});
