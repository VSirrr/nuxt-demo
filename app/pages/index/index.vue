<template>
  <div class="home border rounded-md m-6 p-2">
    <NuxtLink to="/about">About</NuxtLink>
    <h1 class="home-title text-xl">Welcome to the homepage</h1>
    <AppAlert> This is an auto-imported component </AppAlert>
    <div
      v-once
      class="static text-xl !text-gray-400"
      :class="{ active: isActive, 'text-danger': hasError }"
    >
      {{ randomEntry(["a", "b", "c"]) }}
    </div>
    <div v-once :class="classObject">{{ formatNumber(12333) }} star</div>
    <div v-if="address" class="text-lg text-blue-500">{{ address }}</div>
    <div class="text-lg text-red-500">{{ count }}</div>
    <button @click="Increment">Increment</button>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Home Page",
  meta: [{ name: "description", content: "this is Home Page site." }],
});

const isActive = ref(true);
const hasError = ref(false);
const color = ref("red");
const classObject = reactive({
  "!text-blue-400": true,
  "text-xl": true,
});
const addressCache = useAddress();
const address = ref<string>("");
onMounted(async () => {
  if (addressCache.value) {
    address.value = addressCache.value;
    return;
  }
  const data: { address: string } = await $fetch(
    "https://newsapi.yiche.com/citybase/locate?format=json"
  );
  if (data) {
    addressCache.value = address.value = data.address;
  }
  console.log(address.value);
});

const { foo, bar } = useAppConfig();
console.log(foo);
console.log(bar);

const count = useCounter();
const Increment = () => {
  count.value++;
};
</script>

<style lang="scss" scoped>
@use "~/assets/css/home.scss";

div {
  color: v-bind(color);
}
</style>
