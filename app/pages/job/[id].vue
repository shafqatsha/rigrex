<template>
  <div class="pb-10">
    <h2 class="text-xl font-bold mb-2">{{ job?.data?.title }}</h2>
    <p class="text-gray-600 mb-1">{{ job?.data?.company }}</p>
    <p class="text-gray-600 mb-1">{{ job?.data?.location }}</p>
    <p class="text-gray-500 text-sm mb-5">
      Posted on: {{ new Date(job?.data?.datePosted).toLocaleDateString() }}
    </p>

    <p v-html="job?.data?.description"></p>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const id = route.params.id;

const { data: job } = await useFetch(`/api/jobs`, { query: { id } });
</script>

<style scoped></style>
