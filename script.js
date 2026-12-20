function task1() {
  return new Promise(resolve =>
    setTimeout(() => resolve("загрузка данных завершена"), 1000));
}
function task2() {
  return new Promise(resolve =>
    setTimeout(() => resolve("обработка данных завершена"), 1000));
}
function task3() {
  return new Promise(resolve =>
    setTimeout(() => resolve("сохранение результата завершено"), 1000));
}
async function runTasks() {
  console.log("Задача 1");
  console.log("выполнения задач");
  try {
    console.log(await task1());
    console.log(await task2());
    console.log(await task3());
    console.log("Все задачи выполнены");
  } catch (error) {
    console.error("Ошибка при выполнении задач:", error);
  }
}

async function showPostTitles() {
  console.log("\n Задача 2");
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) throw new Error(`Ошибка сети: ${response.status}`);
    const data = await response.json();
    data.forEach((post, i) => console.log(`${i + 1}. ${post.title}`));
    console.log(`Всего получено постов: ${data.length}`);
  } catch (error) {
    console.error("Произошла ошибка при запросе постов:", error);
  }
}

async function showRates() {
  console.log("\n курсы валют Беларусбанка");
  const target = "https://belarusbank.by/api/kursExchange";
  const attempts = [
    { url: target, parse: r => r.json() },
    { url: `https://api.allorigins.win/get?url=${encodeURIComponent(target)}`,
      parse: async r => { const j = await r.json(); return JSON.parse(j.contents); } },
    { url: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(target)}`,
      parse: r => r.json() },
  ];
  try {
    let data = null;
    for (const { url, parse } of attempts) {
      try {
        const r = await fetch(url);
        if (r.ok) { data = await parse(r); break; }
      } catch (_) {}
    }
    if (!data) throw new Error("Все источники недоступны (CORS/прокси)");
    const rates = Array.isArray(data) ? data[0] : (data.data ?? data);
    console.log("Курс на", rates.kurs_date_time);
    console.log("USD: покупка", rates.USD_in, "/ продажа", rates.USD_out);
    console.log("EUR: покупка", rates.EUR_in, "/ продажа", rates.EUR_out);
    console.log("RUB: покупка", rates.RUB_in, "/ продажа", rates.RUB_out);
  } catch (error) {
    console.error("Произошла ошибка:", error.message);
  }
}
(async () => {
  await runTasks();
  await showPostTitles();
  await showRates();
})();