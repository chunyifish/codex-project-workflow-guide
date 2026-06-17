const statusLine = document.querySelector(".copy-status");
const copyButtons = document.querySelectorAll(".copy-button");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      copyButtons.forEach((item) => item.classList.remove("is-copied"));
      button.classList.add("is-copied");
      button.textContent = "已複製";
      statusLine.textContent = "提示語已複製，可以直接貼到 Codex 對話中。";

      window.setTimeout(() => {
        button.classList.remove("is-copied");
        button.textContent = "複製";
      }, 1800);
    } catch {
      statusLine.textContent = "瀏覽器未允許自動複製，請手動選取文字。";
    }
  });
});
