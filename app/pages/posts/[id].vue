<template>
  <div class="post">
    <h1 class="text-2xl font-bold">{{ route.params.id }}</h1>
    <p class="text-2xl font-bold text-red-500">{{ foo }}</p>
    <p class="text-2xl font-bold text-gray-400">{{ bar }}</p>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();

definePageMeta({
  validate: async (route) => {
    // Check if the id is made up of digits
    return typeof route.params.id === "string" && /^\d+$/.test(route.params.id);
  },
});

const { foo, bar } = useAppConfig();
console.log(foo);
console.log(bar);
updateAppConfig({
  foo: "foo",
  bar: "bar",
});
</script>
