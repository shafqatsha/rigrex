<template>
  <div class="flex flex-col gap-5 rounded-xl p-5">
    <div class="flex gap-2 items-center">
      <NuxtLink
        v-for="item in availableLocales"
        :key="item.code"
        :to="switchLocalePath(item.code)"
      >
        <span
          :class="{
            'font-bold text-lime-400': item.code === locale,
          }"
        >
          {{ item.name }}
        </span>
      </NuxtLink>
    </div>

    <JobsFilters v-model="filters" />

    <div
      class="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      <nuxt-link
        v-for="job in jobs?.data"
        :key="job.id"
        class="border p-5 rounded-lg hover:shadow-lg transition"
        :to="`/job/${job.id}`"
      >
        <h2 class="text-xl font-bold mb-2">{{ job.title }}</h2>
        <p class="text-gray-600 mb-1">{{ job.company }}</p>
        <p class="text-gray-600 mb-1">{{ job.location }}</p>
        <p class="text-gray-500 text-sm">
          Posted on: {{ new Date(job.datePosted).toLocaleDateString() }}
        </p>
      </nuxt-link>
    </div>

    <div v-if="jobs?.meta.total_pages > 1" class="flex gap-2 my-5 justify-end">
      <div
        v-for="item in jobs.meta.total_pages"
        :key="item"
        @click="setPage(item)"
      >
        <div
          class="w-8 h-8 rounded-full border border-lime-400 flex items-center justify-center"
          :class="{
            'bg-lime-400 text-gray-100': item === paginate.page,
            'hover:bg-lime-400 text-lime-400 hover:text-white cursor-pointer':
              item !== paginate.page,
          }"
          :disabled="item === paginate.page"
        >
          <span class="font-bold">{{ item }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const availableLocales = computed(() => {
  return locales.value;
});

const filters = ref({
  location: null,
  company: null,
  sort_by: "date_desc",
  search: "",
});

const paginate = ref({
  limit: 10,
  page: 1,
});

const queryParams = computed(() => {
  return {
    ...paginate.value,
    ...filters.value,
  };
});

const { data: jobs } = await useFetch("/api/jobs", {
  query: useDebounce(queryParams, 300),
});
console.log(jobs);

function setPage(page) {
  paginate.value.page = page;
  console.log(page);
}
</script>

<style lang="scss" scoped></style>
