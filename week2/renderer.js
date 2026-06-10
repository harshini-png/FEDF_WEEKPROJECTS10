let prev = "";

export function render(vdom, container) {
  if (vdom !== prev) {
    container.innerHTML = vdom;
    prev = vdom;
  }
}