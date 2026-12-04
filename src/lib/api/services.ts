"use server";
import { serverFetch } from "../server-fetch";
import { API_ENDPOINTS } from "./endpoints";

type LoginValues = {
  email: string;
  password: string;
};

type RegisterValues = {
  username: string;
  name: string;
  email: string;
  password: string;
};
// ── Auth ──────────────────────────────────────────────────────────────────────

export async function login(credentials: LoginValues) {
  return serverFetch(API_ENDPOINTS.LOGIN, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
}
export async function apiLogout(refreshToken?: string) {
  if (!refreshToken) return;
  try {
    return await serverFetch(API_ENDPOINTS.LOGOUT, {
      method: "POST",
      headers: { Cookie: `refresh_token=${refreshToken}` },
    });
  } catch (err) {
    console.error("Failed to revoke refresh token:", err);
  }
}

export async function patchUser(changes: { name?: string; username?: string; avatarFile?: File }) {
  const formData = new FormData();
  if (changes.name) formData.append("name", changes.name);
  if (changes.username) formData.append("username", changes.username);
  if (changes.avatarFile) formData.append("avatar", changes.avatarFile);
  return serverFetch(API_ENDPOINTS.USER, {
    method: "PATCH",
    body: formData,
  });
}
export async function postServers(data: { serverName: string; serverDesc: string; privacy: boolean; icon?: File; }) {
  const formData = new FormData();
  formData.append("name", data.serverName);
  formData.append("description", data.serverDesc ?? "");
  formData.append("privacy", String(data.privacy));
  if (data.icon) formData.append("icon", data.icon);
  return serverFetch(API_ENDPOINTS.SERVERS, {
    method: "POST",
    body: formData,
  });
}
export async function postExitServer(serverId: string) {
  return serverFetch(`${API_ENDPOINTS.SERVERS}/${serverId}/leave`, {
    method: "POST",
  })
}
export async function postChannel(channel: { name: string; private: boolean; type: "text" | "voice" }, serverId: string) {
  return serverFetch(`${API_ENDPOINTS.CHANNELS}/${serverId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(channel),
  });
}
export async function postImages(images: File[]) {
  const formData = new FormData();
  images.forEach(img => formData.append("files", img));
  return serverFetch(API_ENDPOINTS.IMAGES, {
    method: "POST",
    body: formData,
  });
}
export async function postFriendRequest(username: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/request/${username}`, {
    method: "POST",
  });
}
export async function postBlockFriend(targetId: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/block/${targetId}`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export async function DeleteRemoveFriend(targetId: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/${targetId}`, {
    method: "DELETE",
  });
}
export async function postacceptServerInvite(serverId: string) {
  return serverFetch(`${API_ENDPOINTS.SERVERS}/join/${serverId}`, {
    method: "POST",
  });
}
export async function postCreateGroup(name: string, userIds: string[], image?: File) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("memberIds", JSON.stringify(userIds));
  if (image) formData.append("avatar", image);
  return serverFetch(`${API_ENDPOINTS.CONVERSATIONS}/group`, {
    method: "POST",
    body: formData,
  });
}
export async function getFriendsServer(serverId: string, options?: { page?: number; search?: string }) {
  const params = new URLSearchParams();
  if (options?.page) params.set("page", String(options.page));
  if (options?.search) params.set("search", options.search);
  const query = params.toString();
  return serverFetch(`${API_ENDPOINTS.SERVERS}/${serverId}/friends/invite${query ? `?${query}` : ""}`, {
    method: "GET",
  });
}
export async function getFriends(page = 1, query = "") {
  const params = new URLSearchParams({
    page: String(page),
  });
  if (query.trim()) {
    params.set("search", query);
  }
  return serverFetch(`${API_ENDPOINTS.FRIENDS}?${params.toString()}`, {
    method: "GET",
  });
}
export async function getServerChannel(serverId: string, channelId: string) {
  return serverFetch(`${API_ENDPOINTS.SERVERS}/${serverId}/channel/${channelId}`, {
    method: "GET",
  });
}
export async function getServer(serverId: string) {
  return serverFetch(`${API_ENDPOINTS.SERVERS}/${serverId}`, {
    method: "GET",
  });
}
export async function getConversations(before?: string) {
  return serverFetch(`${API_ENDPOINTS.CONVERSATIONS}${before ? `?before=${encodeURIComponent(before)}` : ""}`, {
    method: "GET",
  }
  );
}
export async function getConversationMessage(conversationId: string, before?: string) {
  return serverFetch(`${API_ENDPOINTS.CONVERSATIONS}/${conversationId}${before ? `?before=${encodeURIComponent(before)}` : ""}`, {
    method: "GET",
  });
}
export async function getConversationValidation(id: string) {
  return serverFetch(`${API_ENDPOINTS.CONVERSATIONS}/find/${id}`, {
    method: "GET",
  }
  );
}
export async function getServers(page = 1, query = "") {
  const params = new URLSearchParams({
    page: String(page),
  });
  if (query.trim()) {
    params.set("q", query);
  }
  return serverFetch(`${API_ENDPOINTS.SERVERS}?${params.toString()}`, {
    method: "GET",
  }
  );
}
export async function getDashboard() {
  return serverFetch(API_ENDPOINTS.DASHBOARD, {
    method: "GET",
  });
}
export async function postFriendAccept(friendshipId: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/accept/${friendshipId}`, {
    method: "POST",
    body: JSON.stringify({})
  });
}
export async function postFriendRefuse(friendshipId: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/decline/${friendshipId}`, {
    method: "POST",
    body: JSON.stringify({})
  });
}
export async function deleteFriendSent(friendshipId: string) {
  return serverFetch(`${API_ENDPOINTS.FRIENDS}/request/${friendshipId}`, {
    method: "DELETE",
  });
}
export async function getFriendsPage() {
  return serverFetch(API_ENDPOINTS.FRIENDSPAGE, {
    method: "GET",
  });
}

export async function getNotifications() {
  return serverFetch(API_ENDPOINTS.NOTIFICATIONS, {
    method: "GET",
  });
}
export async function register(credentials: RegisterValues) {
  return serverFetch(API_ENDPOINTS.REGISTER, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: credentials.username, name: credentials.name, email: credentials.email, password: credentials.password }),
  });
}
export async function completeRegistration(data: {
  token: string;
}) {
  return serverFetch(API_ENDPOINTS.COMPLETE_REGISTRATION, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function forgotPassword(email: string) {
  return serverFetch(API_ENDPOINTS.FORGOT_PASSWORD, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
}

export async function resetPassword(data: { token: string; new_password: string }) {
  return serverFetch(API_ENDPOINTS.RESET_PASSWORD, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function apiValidateToken(): Promise<{ user_id: string; email: string; name: string; role?: string }> {
  return serverFetch(API_ENDPOINTS.VALIDATE_TOKEN);
}

// ── Users ─────────────────────────────────────────────────────────────────────

export async function apiGetMe() {
  return serverFetch(API_ENDPOINTS.USERS_ME);
}

export async function apiUpdateMe(data: { name?: string; avatar_url?: string }) {
  return serverFetch(API_ENDPOINTS.USERS_UPDATE, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function apiSearchUsers(q: string) {
  return serverFetch(API_ENDPOINTS.USERS_SEARCH(q));
}

