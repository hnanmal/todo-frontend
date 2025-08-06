const API_BASE_URL = import.meta.env.VITE_API_BASE;

/**
 * 할 일 목록 불러오기
 */
export async function fetchTodos() {
  const response = await fetch(`${API_BASE_URL}/todos/`);
  const data = await response.json();
  return data;
}

/**
 * 할 일 추가
 * @param {Object} params
 * @param {string} params.title
 * @param {number} params.userId
 */
export async function createTodo(params) {
  await fetch(`${API_BASE_URL}/todos/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: params.title,
      user_id: params.userId
    })
  });
}

/**
 * 완료 상태 토글
 * @param {number} todoId
 * @param {boolean} completed
 */
export async function toggleTodo(todoId, completed) {
  await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      completed: completed
    })
  });
}

/**
 * 제목 수정
 * @param {number} todoId
 * @param {string} title
 */
export async function updateTodoTitle(todoId, title) {
  await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title
    })
  });
}

/**
 * 사용자 변경
 * @param {number} todoId
 * @param {number} userId
 */
export async function updateTodoUser(todoId, userId) {
  await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: userId
    })
  });
}

/**
 * 할 일 삭제
 * @param {number} todoId
 */
export async function deleteTodo(todoId) {
  await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: "DELETE"
  });
}
