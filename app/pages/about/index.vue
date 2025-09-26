<template>
  <section>
    <p>This page will be displayed at the /about route. <span class="text-red-500">{{ count }}</span></p>
    <NuxtLink class="text-blue-500" to="/posts/1">Posts</NuxtLink>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: "About Page",
  meta: [{ name: "description", content: "this is About Page site." }],
});
definePageMeta({
  middleware: "auth",
});
const address = await useFetch("/api/address");
console.log(address.data.value);

const count = useCounter();
</script>
