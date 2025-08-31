import jobs from "./db/JOSB_MOCK_DATA.json";
export default defineEventHandler((event) => {
  try {
    let locations = jobs.map((job) => job.location);
    let companies = jobs.map((job) => job.company);
    locations = [...new Set(locations)];
    companies = [...new Set(companies)];

    return {
      data: {
        locations,
        companies,
      },
      statusCode: 200,
      statusMessage: "Meta Data Retrieved Successfully",
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      data: error,
    });
  }
});
