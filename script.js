let zIndexCounter = 1;
const taskbar = document.getElementById("taskbar");

function createWindow(title) {
    const win = document.createElement("div");
    win.className = "window";
    win.style.top = "100px";
    win.style.left = "100px";
    win.style.zIndex = ++zIndexCounter;

    const header = document.createElement("div");
    header.className = "window-header";
    header.innerHTML = `<span>${title}</span><button>✕</button>`;

    const content = document.createElement("div");
    content.innerHTML = `<p style="padding:10px;">Konten ${title}</p>`;

    win.appendChild(header);
    win.appendChild(content);
    document.body.appendChild(win);

    /* Taskbar item */
    const taskItem = document.createElement("div");
    taskItem.className = "taskbar-item active";
    taskItem.innerText = title;
    taskbar.appendChild(taskItem);

    /* Close */
    header.querySelector("button").onclick = () => {
        win.remove();
        taskItem.remove();
    };

    /* Focus */
    taskItem.onclick = () => {
        win.style.zIndex = ++zIndexCounter;
    };

    /* Drag */
    let isDrag = false, offsetX, offsetY;
    header.onmousedown = e => {
        isDrag = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
    };

    document.onmousemove = e => {
        if (!isDrag) return;
        win.style.left = e.clientX - offsetX + "px";
        win.style.top = e.clientY - offsetY + "px";
    };

    document.onmouseup = () => isDrag = false;
}