<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps({
  error: Object as () => NuxtError,
});

const { message, statusCode } = props.error || {};
</script>

<template>
  <div>
    <h1>{{ statusCode }}</h1>
    <p>{{ message }}</p>
    <NuxtLink class="text-red-500" to="/">Go back home</NuxtLink>
  </div>
</template>
