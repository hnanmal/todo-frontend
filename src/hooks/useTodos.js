import { useState } from "react";
import {
  fetchTodos,
  createTodo,
  deleteTodo,
  toggleTodo,
  updateTodoTitle,
  updateTodoUser
} from "../api/todos";

/**
 * 할 일 관련 상태 및 로직 관리 훅
 * @param {Array} users 사용자 목록
 */
export function useTodos(users) {
  // ✅ 서버 상태
  const [todos, setTodos] = useState([]);
  const [isLoadingTodos, setIsLoadingTodos] = useState(false);
  const [errorTodos, setErrorTodos] = useState(null);

  // ✅ UI 상태
  const [todoTitleInput, setTodoTitleInput] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  /**
   * 할 일 목록 불러오기
   */
  async function loadTodos() {
    try {
      setIsLoadingTodos(true);
      setErrorTodos(null);
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      setErrorTodos("할 일 불러오기 실패");
    } finally {
      setIsLoadingTodos(false);
    }
  }

  /**
   * 할 일 추가
   */
  async function addTodo() {
    if (todoTitleInput.trim() === "") return;

    await createTodo({
      title: todoTitleInput,
      userId: Number(selectedUserId)
    });

    setTodoTitleInput("");
    setSelectedUserId("");
    await loadTodos();
  }

  /**
   * 완료 상태 토글
   * @param {Object} todo
   */
  async function toggleTodoCompletion(todo) {
    await toggleTodo(todo.id, !todo.completed);
    await loadTodos();
  }

  /**
   * 제목 수정 저장
   */
  async function saveEditedTitle() {
    if (editingTitle.trim() === "") return;

    await updateTodoTitle(editingTodoId, editingTitle);
    setEditingTodoId(null);
    setEditingTitle("");
    await loadTodos();
  }

  /**
   * 사용자 변경
   * @param {number} todoId
   * @param {number} userId
   */
  async function changeTodoUser(todoId, userId) {
    await updateTodoUser(todoId, userId);
    await loadTodos();
  }

  /**
   * 할 일 삭제
   * @param {number} todoId
   */
  async function removeTodo(todoId) {
    await deleteTodo(todoId);
    await loadTodos();
  }

  return {
    // ✅ 서버 상태
    todos: todos,
    isLoadingTodos: isLoadingTodos,
    errorTodos: errorTodos,

    // ✅ UI 상태
    todoTitleInput: todoTitleInput,
    setTodoTitleInput: setTodoTitleInput,
    selectedUserId: selectedUserId,
    setSelectedUserId: setSelectedUserId,
    editingTodoId: editingTodoId,
    setEditingTodoId: setEditingTodoId,
    editingTitle: editingTitle,
    setEditingTitle: setEditingTitle,

    // ✅ 동작 함수
    loadTodos: loadTodos,
    addTodo: addTodo,
    toggleTodoCompletion: toggleTodoCompletion,
    saveEditedTitle: saveEditedTitle,
    changeTodoUser: changeTodoUser,
    removeTodo: removeTodo
  };
}
