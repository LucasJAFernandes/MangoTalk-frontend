import "server-only";

export const BACKEND_URL = process.env.BACKEND_URL?.replace(/\/+$/, "") ?? "";

const apiUrl = (path: string) => BACKEND_URL ? `${BACKEND_URL}${path}` : path;

export const API_ENDPOINTS = {
  CHANNELS: apiUrl("/channels/servers"),
  NOTIFICATIONS: apiUrl("/bootstrap/notifications"),
  DASHBOARD: apiUrl("/bootstrap/dashboard"),
  FRIENDSPAGE: apiUrl("/bootstrap/friends"),
  LOGIN: apiUrl("/auth/login"),
  REGISTER: apiUrl("/auth/register"),
  COMPLETE_REGISTRATION: apiUrl("/auth/complete-registration"),
  FORGOT_PASSWORD: apiUrl("/auth/forgot-password"),
  RESET_PASSWORD: apiUrl("/auth/reset-password"),
  VALIDATE_TOKEN: apiUrl("/auth/validate-token"),
  REFRESH_TOKEN: apiUrl("/auth/refresh"),
  LOGOUT: apiUrl("/auth/logout"),
  USER: apiUrl("/users/me"),
  IMAGES: apiUrl("/image"),
  USERS_ME: apiUrl("/users/me"),
  USERS_UPDATE: apiUrl("/users/me"),
  USERS_SEARCH: (q: string) => apiUrl(`/users/search?q=${encodeURIComponent(q)}`),
  CONVERSATIONS: apiUrl("/conversations"),
  FRIENDS: apiUrl("/friends"),
  FRIENDS_PENDING: apiUrl("/friends/pending"),
  FRIENDS_SENT: apiUrl("/friends/sent"),
  FRIEND_REQUEST: (targetId: string) => apiUrl(`/friends/request/${targetId}`),
  FRIEND_ACCEPT: (friendshipId: string) => apiUrl(`/friends/accept/${friendshipId}`),
  FRIEND_DECLINE: (friendshipId: string) => apiUrl(`/friends/decline/${friendshipId}`),
  FRIEND_REMOVE: (targetId: string) => apiUrl(`/friends/${targetId}`),
  FRIEND_BLOCK: (targetId: string) => apiUrl(`/friends/block/${targetId}`),
  FRIEND_UNBLOCK: (targetId: string) => apiUrl(`/friends/unblock/${targetId}`),

  SERVERS: apiUrl("/servers"),
  SERVER: (serverId: string) => apiUrl(`/servers/${serverId}`),
  SERVER_JOIN: (inviteCode: string) => apiUrl(`/servers/join/${inviteCode}`),
  SERVER_LEAVE: (serverId: string) => apiUrl(`/servers/${serverId}/leave`),
  SERVER_INVITE_REGEN: (serverId: string) => apiUrl(`/servers/${serverId}/invite/regenerate`),
  SERVER_MEMBERS: (serverId: string) => apiUrl(`/servers/${serverId}/members`),
  SERVER_MEMBER: (serverId: string, userId: string) => apiUrl(`/servers/${serverId}/members/${userId}`),

  CHANNEL_CREATE: (serverId: string) => apiUrl(`/channels/servers/${serverId}`),
  CHANNEL: (channelId: string) => apiUrl(`/channels/${channelId}`),
  CHANNEL_MESSAGES: (channelId: string, before?: string, limit = 50) =>
    apiUrl(`/channels/${channelId}/messages?limit=${limit}${before ? `&before=${before}` : ""}`),

  DM_OPEN: (targetUserId: string) => apiUrl(`/channels/dm/${targetUserId}`),
  DM_LIST: apiUrl("/channels/dm/list"),
  GROUP_CREATE: apiUrl("/channels/group"),

  CATEGORY_CREATE: (serverId: string) => apiUrl(`/channels/categories/${serverId}`),
  CATEGORY: (categoryId: string) => apiUrl(`/channels/categories/${categoryId}`),
};