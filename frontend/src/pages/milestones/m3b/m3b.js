const STORAGE_KEY = "m3b_todo_v1";
const PAGE_URL = "./src/pages/milestones/m3b/m3b.html";
const CSS_URL = "./src/pages/milestones/m3b/m3b.css";

export async function createM3BPage() {
    const response = await fetch(PAGE_URL);
    const html = await response.text();
    const container = document.createElement("div");
    container.innerHTML = html;

    const element = container.firstElementChild;
    element.id = "page-milestone-3b";
    element.classList.add("page");

    if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
        const css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = CSS_URL;
        document.querySelector("head").appendChild(css);
    }

    setupTodo(element, loadState());
    return element;
}

/* ---------- state ---------- */

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return { todo: {}, ...JSON.parse(raw) };
    } catch (e) {
        console.warn("Could not load saved checklist", e);
    }
    return { todo: {} };
}

function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn("Could not save checklist", e);
    }
}

/* ---------- to do ---------- */

function setupTodo(element, state) {
    const boxes = element.querySelectorAll("input[data-todo]");
    const count = element.querySelector("#todo-count");

    function refresh() {
        let done = 0;
        boxes.forEach((b) => {
            if (b.checked) done++;
            b.closest(".req").classList.toggle("done", b.checked);
        });
        count.textContent = `${done} of ${boxes.length} done`;
        count.classList.toggle("complete", done === boxes.length);
    }

    boxes.forEach((box) => {
        box.checked = !!state.todo[box.dataset.todo];
        box.addEventListener("change", () => {
            state.todo[box.dataset.todo] = box.checked;
            refresh();
            saveState(state);
        });
    });

    refresh();
}
