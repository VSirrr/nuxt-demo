export default defineEventHandler((event) => {
  event.context.user = { name: "v", age: 18 };
});
