const apiUrl = "http://localhost:5221/api/TodoLists";

document.getElementById("createListBtn").addEventListener("click", createList);

async function loadLists() {
  const res = await fetch(apiUrl);
  const lists = await res.json();

  const container = document.getElementById("listsContainer");
  container.innerHTML = "";

  lists.forEach(list => {
    const listDiv = document.createElement("div");
    listDiv.className = "list";

    const title = document.createElement("h2");
    title.textContent = list.name;
    listDiv.appendChild(title);

    // Deletar lista
    const deleteListBtn = document.createElement("button");
    deleteListBtn.textContent = "🗑 Apagar Lista";
    deleteListBtn.onclick = () => {
      if (confirm(`Tem certeza que deseja excluir a lista "${list.name}"?`)) deleteList(list.id);
    };
    listDiv.appendChild(deleteListBtn);

    // Input de itens
    const itemInput = document.createElement("input");
    itemInput.placeholder = "Nova tarefa";
    listDiv.appendChild(itemInput);

    const addItemBtn = document.createElement("button");
    addItemBtn.textContent = "Adicionar";
    addItemBtn.onclick = () => addItem(list.id, itemInput.value);
    listDiv.appendChild(addItemBtn);

    // Lista de itens
    const ul = document.createElement("ul");
    ul.className = "list-items";

    list.items.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.title;
      if(item.isComplete) li.classList.add("completed");

      // Verificador de Itens
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.isComplete;
      checkbox.onchange = () => toggleItem(list.id, item.id);
      li.prepend(checkbox);

      // Botão remover
      const delBtn = document.createElement("button");
      delBtn.textContent = "❌";
      delBtn.onclick = () => deleteItem(list.id, item.id);
      li.appendChild(delBtn);

      ul.appendChild(li);
    });

    listDiv.appendChild(ul);
    container.appendChild(listDiv);
  });
}

async function createList() {
  const input = document.getElementById("listNameInput");
  const name = input.value.trim();
  if (!name) return alert("Digite o nome da lista!");

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(name)
  });

  input.value = "";
  loadLists();
}

async function addItem(listId, title) {
  if (!title.trim()) return alert("Digite o título da tarefa!");
  await fetch(`${apiUrl}/${listId}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(title)
  });
  loadLists();
}

async function toggleItem(listId, itemId) {
  await fetch(`${apiUrl}/${listId}/items/${itemId}`, { method: "PATCH" });
  loadLists();
}

async function deleteItem(listId, itemId) {
  await fetch(`${apiUrl}/${listId}/items/${itemId}`, { method: "DELETE" });
  loadLists();
}

async function deleteList(listId) {
  await fetch(`${apiUrl}/${listId}`, { method: "DELETE" });
  loadLists();
}

// Carrega listas assim que abrir a página
loadLists();