<template>
  <div>
    <div class="p-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
      <v-combobox
        v-model="filters.location"
        clearable
        chips
        :label="t('filters.location')"
        :items="meta.locations"
      ></v-combobox>
      <v-combobox
        v-model="filters.company"
        clearable
        chips
        :label="t('filters.company')"
        :items="meta.companies"
      ></v-combobox>

      <v-select
        v-model="filters.sort_by"
        :label="t('filters.sort_by')"
        :items="sortOptions"
      ></v-select>

      <v-text-field v-model="filters.search" clearable :label="t('filters.search')">
      </v-text-field>
    </div>

    <div class="flex gap-2 items-center justify-end">
      <v-btn @click="resetFilters">
          {{ t('filters.reset_filters') }}
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

const filters = defineModel<{
  location: string | null;
  company: string | null;
  sort_by: string;
  search: string | null;
}>("modelValue", {
  default: () => ({
    location: null,
    company: null,
    sort_by: "date_desc",
    search: "",
  }),
});
const emit = defineEmits(["applyFilters"]);
const meta = ref<{ locations: string[]; companies: string[] }>({
  locations: [],
  companies: [],
});

const sortOptions = [
  { title: t("sort.title_asc"), value: "title_asc" },
  { title: t("sort.title_desc"), value: "title_desc" },
  { title: t("sort.date_desc"), value: "date_desc" },
  { title: t("sort.date_asc"), value: "date_asc" },
];

async function fetchFilters() {
  try {
    const { data } = await $fetch("/api/meta");
    meta.value = data;
  } catch (error) {
    console.log(error);
  }
}

function resetFilters() {
  filters.value.location = null;
  filters.value.company = null;
  filters.value.sort_by = "date_desc";
  //   applyFilters();
}

function applyFilters() {
  emit("applyFilters", filters);
}

onMounted(() => {
  fetchFilters();
});
</script>

<style scoped></style>
