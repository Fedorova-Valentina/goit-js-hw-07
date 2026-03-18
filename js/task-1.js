const categories = document.querySelector("#categories");
const items = categories.querySelectorAll(".item");

// 1. Кількість категорій
console.log(`Number of categories: ${items.length}`);

// 2. Перебір кожної категорії
items.forEach((item) => {
  const title = item.querySelector("h2").textContent;
  const elementsCount = item.querySelectorAll("ul li").length;

  console.log(`Category: ${title}`);
  console.log(`Elements: ${elementsCount}`);
});
