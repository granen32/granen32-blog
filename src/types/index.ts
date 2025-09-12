export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  tags: string[];
  slug: string;
  published: boolean;
}

export interface PostFormData {
  title: string;
  content: string;
  tags: string[];
  published: boolean;
}

export interface MenuItem {
  id: string;
  title: string;
  path: string;
  icon?: string;
}

export interface BlogState {
  posts: Post[];
  currentPost: Post | null;
  isLoading: boolean;
  error: string | null;
}
