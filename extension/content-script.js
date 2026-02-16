(() => {
  const ROOT_ID = "github-chat-extension-root";
  if (document.getElementById(ROOT_ID)) {
    return;
  }

  const root = document.createElement("div");
  root.id = ROOT_ID;

  const panel = document.createElement("div");
  panel.className = "github-chat-panel";
  panel.setAttribute("aria-hidden", "true");

  const frame = document.createElement("iframe");
  frame.className = "github-chat-frame";
  frame.src = chrome.runtime.getURL("index.html");
  frame.title = "GitHub Chat";
  panel.appendChild(frame);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "github-chat-toggle";
  button.setAttribute("aria-expanded", "false");
  button.textContent = "Chat";

  button.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("is-open");
    panel.setAttribute("aria-hidden", String(!isOpen));
    button.setAttribute("aria-expanded", String(isOpen));
    button.textContent = isOpen ? "Close Chat" : "Chat";
  });

  root.appendChild(panel);
  root.appendChild(button);
  document.documentElement.appendChild(root);
})();
