const API_BASE_URL = import.meta.env.VITE_API_BASE;

/**
 * 사용자 목록 불러오기
 */
export async function fetchUsers() {
  const response = await fetch(`${API_BASE_URL}/users/`);
  const data = await response.json();
  return data;
}

/**
 * 사용자 추가
 * @param {string} name
 */
export async function createUser(name) {
  await fetch(`${API_BASE_URL}/users/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name
    })
  });
}
