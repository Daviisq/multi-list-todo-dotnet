using Microsoft.AspNetCore.Mvc;
using ToDoApi.Models;

namespace ToDoApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TodoListsController : ControllerBase
    {
        private static List<TodoList> lists = new();

        [HttpGet]
        public ActionResult<IEnumerable<TodoList>> GetAll()
        {
            return Ok(lists);
        }

        [HttpPost]
        public ActionResult<TodoList> CreateList([FromBody] string name)
        {
            var list = new TodoList { Id = lists.Count + 1, Name = name };
            lists.Add(list);
            return CreatedAtAction(nameof(GetAll), new { id = list.Id }, list);
        }

        [HttpPost("{listId}/items")]
        public ActionResult<TodoItem> AddItem(int listId, [FromBody] string title)
        {
            var list = lists.FirstOrDefault(l => l.Id == listId);
            if (list == null) return NotFound();
            var item = new TodoItem { Id = list.Items.Count + 1, Title = title, IsComplete = false };
            list.Items.Add(item);
            return Ok(item);
        }

        [HttpPatch("{listId}/items/{itemId}")]
        public IActionResult ToggleItem(int listId, int itemId)
        {
            var list = lists.FirstOrDefault(l => l.Id == listId);
            if (list == null) return NotFound();
            var item = list.Items.FirstOrDefault(i => i.Id == itemId);
            if (item == null) return NotFound();
            item.IsComplete = !item.IsComplete;
            return NoContent();
        }

        [HttpDelete("{listId}/items/{itemId}")]
        public IActionResult DeleteItem(int listId, int itemId)
        {
            var list = lists.FirstOrDefault(l => l.Id == listId);
            if (list == null) return NotFound();
            var item = list.Items.FirstOrDefault(i => i.Id == itemId);
            if (item == null) return NotFound();
            list.Items.Remove(item);
            return NoContent();
        }

        [HttpDelete("{listId}")]
        public IActionResult DeleteList(int listId)
        {
            var list = lists.FirstOrDefault(l => l.Id == listId);
            if (list == null) return NotFound();
            lists.Remove(list);
            return NoContent();
        }
    }
}
