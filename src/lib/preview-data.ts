const previewUser = {
  id: "preview-user",
  user_id: "preview-user",
  username: "demo",
  email: "demo@mangotalk.local",
  name: "Demo User",
  role: "member",
  avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Demo%20User",
};

const previewConversations = [
  {
    id: "preview-conversation-1",
    type: "direct" as const,
    name: "Alex Morgan",
    avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Alex%20Morgan",
    participants: [
      {
        id: "preview-user-2",
        name: "Alex Morgan",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Alex%20Morgan",
        status: "online" as const,
      },
    ],
    members: [
      {
        user: {
          name: "Alex Morgan",
          avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Alex%20Morgan",
        },
      },
    ],
    last_message: {
      id: "preview-message-2",
      content: "The new dashboard is looking great.",
      created_at: "2026-11-05T09:30:00.000Z",
      is_mine: false,
      sender: {
        id: "preview-user-2",
        name: "Alex Morgan",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Alex%20Morgan",
      },
    },
    last_activity: "2026-11-05T09:30:00.000Z",
  },
  {
    id: "preview-conversation-2",
    type: "group" as const,
    name: "Product Team",
    avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Product%20Team",
    participants: [],
    members: [
      {
        user: {
          name: "Product Team",
          avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Product%20Team",
        },
      },
    ],
    last_message: {
      id: "preview-message-4",
      content: "Let us review the launch checklist tomorrow.",
      created_at: "2026-11-04T16:10:00.000Z",
      is_mine: true,
      sender: previewUser,
    },
    last_activity: "2026-11-04T16:10:00.000Z",
  },
];

export const previewFriends = {
  friends: [
    {
      friendshipId: "preview-friendship-1",
      since: "2026-10-12T10:00:00.000Z",
      user: {
        id: "preview-user-2",
        name: "Alex Morgan",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Alex%20Morgan",
      },
    },
    {
      friendshipId: "preview-friendship-2",
      since: "2026-09-24T15:30:00.000Z",
      user: {
        id: "preview-user-4",
        name: "Sofia Martins",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sofia%20Martins",
      },
    },
    {
      friendshipId: "preview-friendship-3",
      since: "2026-08-18T09:15:00.000Z",
      user: {
        id: "preview-user-5",
        name: "Rui Costa",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Rui%20Costa",
      },
    },
    {
      friendshipId: "preview-friendship-4",
      since: "2026-07-03T11:45:00.000Z",
      user: {
        id: "preview-user-6",
        name: "Mia Fernandes",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Mia%20Fernandes",
      },
    },
  ],
  sent: [
    {
      id: "preview-request-sent-1",
      receiver: {
        id: "preview-user-7",
        name: "Daniel Silva",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Daniel%20Silva",
      },
    },
  ],
  pending: [
    {
      friendshipId: "preview-request-pending-1",
      id: "preview-request-pending-1",
      since: "2026-11-04T13:20:00.000Z",
      sender: {
        id: "preview-user-8",
        name: "Beatriz Lopes",
        avatar_url: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Beatriz%20Lopes",
      },
    },
  ],
};

export const previewDashboard = {
  recent_servers: [
    {
      id: "preview-server-1",
      name: "MangoTalk Community",
      description: "A place for product conversations.",
      icon_url: "https://api.dicebear.com/9.x/shapes/svg?seed=MangoTalk",
      invite_code: null,
      owner_id: previewUser.user_id,
      role: "owner" as const,
      joined_at: "2026-10-28T10:00:00.000Z",
      last_message: null,
      last_activity: "2026-11-05T09:00:00.000Z",
    },
    {
      id: "preview-server-2",
      name: "Design Lounge",
      description: "Design feedback and inspiration.",
      icon_url: "https://api.dicebear.com/9.x/shapes/svg?seed=DesignLounge",
      invite_code: null,
      owner_id: "preview-user-3",
      role: "member" as const,
      joined_at: "2026-10-30T14:00:00.000Z",
      last_message: null,
      last_activity: "2026-11-04T18:20:00.000Z",
    },
  ],
  conversations: previewConversations,
  counts: {
    unread_notifications: 3,
    pending_friend_requests: 1,
    total_servers: 2,
    total_friends: 8,
  },
  online_friends: previewConversations[0].participants,
};

export const previewConversation = {
  conversation: {
    id: previewConversations[0].id,
    type: "direct" as const,
    name: "Alex Morgan",
    avatar_url: previewConversations[0].avatar_url,
    members: [
      {
        user: {
          name: "Alex Morgan",
          avatar_url: previewConversations[0].avatar_url,
        },
      },
    ],
  },
  messages: [
    {
      id: "preview-message-1",
      content: "Hey! Have you seen the latest MangoTalk updates?",
      type: "text" as const,
      images: [],
      gifs: [],
      users: {
        id: "preview-user-2",
        name: "Alex Morgan",
        avatar_url: previewConversations[0].avatar_url,
      },
      createdAt: "2026-11-05T09:20:00.000Z",
    },
    {
      id: "preview-message-2",
      content: "Yes, the new dashboard is looking great. I am testing the preview mode now.",
      type: "text" as const,
      images: [],
      gifs: [],
      users: previewUser,
      createdAt: "2026-11-05T09:25:00.000Z",
    },
    {
      id: "preview-message-3",
      content: "The new dashboard is looking great.",
      type: "text" as const,
      images: [],
      gifs: [],
      users: {
        id: "preview-user-2",
        name: "Alex Morgan",
        avatar_url: previewConversations[0].avatar_url,
      },
      createdAt: "2026-11-05T09:30:00.000Z",
    },
  ],
  nextCursor: null,
};

export { previewUser, previewConversations };