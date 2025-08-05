import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");  // 입력 상태
  const [editingId, setEditingId] = useState(null);  // 수정 중인 todo ID
  const [editTitle, setEditTitle] = useState("");    // 입력 중인 새 제목


  // FastAPI에서 할 일 목록 불러오기
  const loadTodos = async () => {
    const res = await fetch("http://127.0.0.1:8000/todos/");
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (title.trim() === "") return;

    await fetch("http://127.0.0.1:8000/todos/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    setTitle("");  // 입력창 초기화
    loadTodos();   // 목록 새로고침
  };

  const toggleComplete = async (todo) => {
    await fetch(`http://127.0.0.1:8000/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed })
    });

    loadTodos();  // 목록 갱신
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
  };

  const saveEdit = async (todo) => {
    if (editTitle.trim() === "") return;
    
    await fetch(`http://127.0.0.1:8000/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({title: editTitle})
    });
    console.log(todo.id);
    console.log(editTitle);

    setEditingId(null);
    setEditTitle("");
    loadTodos();  // 목록 새로고침
  };

  const deleteTodo = async (id) => {
    await fetch(`http://127.0.0.1:8000/todos/${id}`, {
      method: "DELETE",
    });

    loadTodos();  // 삭제 후 목록 다시 불러오기
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">할 일 목록</h1>

      {/* 입력창 + 추가 버튼 */}
      <div className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="할 일 입력"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          추가
        </button>
      </div>

      {/* 할 일 목록 */}
      <ul className="space-y-2">
        {todos.map(todo => (
          <li key={todo.id} className="border p-2 rounded flex justify-between items-center">
            {editingId === todo.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="border p-1 mr-2 rounded"
                />
                <button
                  onClick={() => saveEdit(todo)}
                  className="bg-green-500 text-white px-2 py-1 rounded text-sm"
                >
                  저장
                </button>
              </>
            ) : (
              <>
                <span>{todo.title}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(todo)}
                    className="bg-yellow-400 text-white px-2 py-1 rounded text-sm"
                  >
                    수정
                  </button>
                  <button
                    onClick={() => toggleComplete(todo)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                  >
                    {todo.completed ? "✅ 완료" : "❌ 미완료"}
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                  >
                    삭제
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
