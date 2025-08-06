import { useEffect, useState } from "react";
import { useUsers } from "./hooks/useUsers";
import { useTodos } from "./hooks/useTodos";

function App() {
  const usersAPI = useUsers();
  const todosAPI = useTodos(usersAPI.users);
  
  // 🚀 초기 데이터 불러오기
  useEffect(() => {
    usersAPI.loadUsers();
    todosAPI.loadTodos();
  }, []);

  // 📝 할 일 추가
  async function handleAddTodo() {
    if (todosAPI.todoTitleInput.trim() === "") return;
    await todosAPI.addTodo(todosAPI.todoTitleInput, Number(todosAPI.selectedUserId));
    todosAPI.setTodoTitleInput("");  // 입력창 초기화
    todosAPI.setSelectedUserId("");  // 사용자 선택 초기화
  }

  // 🧑 사용자 추가
  async function handleAddUser() {
    await usersAPI.addUser();
  }

  return (
    <div className="p-6 max-w-xl mx-auto">

      {/* 사용자 입력 및 추가 */}
      <div className="mb-4">
        <input
          value={usersAPI.userNameInput}
          onChange={(e) => usersAPI.setUserNameInput(e.target.value)}
          placeholder="사용자 이름"
          className="border p-2 mr-2 rounded"
        />
        <button onClick={handleAddUser} className="bg-green-500 text-white px-3 py-1 rounded">
          사용자 추가
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-4">할 일 목록</h1>

      {/* 할 일 입력 */}
      <div className="flex gap-2 mb-4">
        <input
          value={todosAPI.todoTitleInput}
          onChange={(e) => todosAPI.setTodoTitleInput(e.target.value)}
          placeholder="할 일 입력"
          className="border p-2 flex-1 rounded"
        />
        <select
          value={todosAPI.selectedUserId}
          onChange={(e) => todosAPI.setSelectedUserId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">사용자 선택</option>
          {usersAPI.users.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <button
          onClick={handleAddTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          추가
        </button>
      </div>

      {/* 할 일 목록 */}
      <ul className="space-y-2">
        {todosAPI.todos.map(todo => (
          <li key={todo.id} className="border p-2 rounded flex justify-between items-center">
            {todosAPI.editingTodoId === todo.id ? (
              <>
                <input
                  value={todosAPI.editingTitle}
                  onChange={(e) => todosAPI.setEditingTitle(e.target.value)}
                  className="border p-1 mr-2 rounded"
                />
                <button
                  onClick={todosAPI.saveEditedTitle}
                  className="bg-green-500 text-white px-2 py-1 rounded text-sm"
                >
                  저장
                </button>
              </>
            ) : (
              <>
                <span>{todo.title}</span>
                <div className="flex gap-2 items-center">
                  {/* 사용자 선택 드롭다운 */}
                  <select
                    value={todo.owner?.id || ""}
                    onChange={(e) =>
                      todosAPI.changeTodoUser(todo.id, Number(e.target.value))
                    }
                    className="border p-1 rounded"
                  >
                    <option value="">없음</option>
                    {usersAPI.users.map(user => (
                      <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                  </select>

                  <button
                    onClick={() => {
                      todosAPI.setEditingTodoId(todo.id);
                      todosAPI.setEditingTitle(todo.title);
                    }}
                    className="bg-yellow-400 text-white px-2 py-1 rounded text-sm"
                  >
                    수정
                  </button>
                  <button
                    onClick={() => todosAPI.toggleTodoCompletion(todo)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                  >
                    {todo.completed ? "✅ 완료" : "❌ 미완료"}
                  </button>
                  <button
                    onClick={() => todosAPI.removeTodo(todo.id)}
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
