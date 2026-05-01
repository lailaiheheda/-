const titleInput = document.getElementById("titleInput");
const topicInput = document.getElementById("topicInput");
const styleSelect = document.getElementById("styleSelect");
const generateBtn = document.getElementById("generateBtn");
const resultList = document.getElementById("resultList");

function generateCopies(title, topic, style) {
  return [
    `《${title}》｜${topic}必看，${style}路线一次讲清`,
    `${style}感拉满💗 ${topic}这样拍，封面高级又出片`,
    `不踩雷攻略！${title} + ${topic}，女生也能轻松拿捏`,
  ];
}

generateBtn.addEventListener("click", () => {
  const title = titleInput.value.trim() || "我的旅行日记";
  const topic = topicInput.value.trim() || "新手入门分享";
  const style = styleSelect.value;

  const copies = generateCopies(title, topic, style);
  resultList.innerHTML = "";

  copies.forEach((copy) => {
    const li = document.createElement("li");
    li.textContent = copy;
    resultList.appendChild(li);
  });
});
