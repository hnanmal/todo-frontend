import { useState } from "react";
import { fetchUsers, createUser } from "../api/users";

/**
 * 사용자 관련 상태 및 로직 관리 훅
 */
export function useUsers() {
  // ✅ 서버 상태
  const [users, setUsers] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [errorUsers, setErrorUsers] = useState(null);

  // ✅ UI 상태
  const [userNameInput, setUserNameInput] = useState("");  // 입력창 상태

  /**
   * 사용자 목록 불러오기
   */
  async function loadUsers() {
    try {
      setIsLoadingUsers(true);
      setErrorUsers(null);
      const data = await fetchUsers();
      setUsers(data);
    } catch (error) {
      setErrorUsers("사용자 목록 불러오기 실패");
    } finally {
      setIsLoadingUsers(false);
    }
  }

  /**
   * 사용자 추가
   */
  async function addUser() {
    if (userNameInput.trim() === "") return;

    await createUser(userNameInput);
    setUserNameInput("");  // 입력창 초기화
    await loadUsers();     // 목록 갱신
  }

  return {
    // ✅ 서버 상태
    users: users,
    isLoadingUsers: isLoadingUsers,
    errorUsers: errorUsers,

    // ✅ UI 상태
    userNameInput: userNameInput,
    setUserNameInput: setUserNameInput,

    // ✅ 동작 함수
    loadUsers: loadUsers,
    addUser: addUser
  };
}
