namespace ToDoApi.Models
{
    //Itens
    public class TodoItem
    {
        public int Id { get; set; }
        public string? Title { get; set; }
        public bool IsComplete { get; set; }
    }
}

namespace ToDoApi.Models
{
    //Lista
    public class TodoList
    {
        public int Id { get; set; }
        public string? Name { get; set; }  // Nome da lista, ex: "Compras"
        public List<TodoItem> Items { get; set; } = new();
    }
}
