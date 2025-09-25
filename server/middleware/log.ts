import chalk from "chalk";

export default defineEventHandler(async (event) => {
  console.log(
    chalk.red(
      `Request: ${new Date()
        .toLocaleString()
        .replaceAll("/", "-")} ${event.toString()}`
    )
  );
});
