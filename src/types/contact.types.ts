export interface ContactMember {
  user: {
    name: string;
    avatar_url?: string | null;
  };
}

export interface Contact {
  id: string;
  name: string;
  type: "direct" | "group";
  avatar_url?: string | null;
  members?: ContactMember[];
  last_message_id?: {
    content?: string;
  } | null;
}