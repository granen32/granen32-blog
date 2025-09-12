import { create } from 'zustand';

import { Post, BlogState } from '@/types';

interface BlogActions {
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  updatePost: (id: string, post: Partial<Post>) => void;
  deletePost: (id: string) => void;
  setCurrentPost: (post: Post | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

type BlogStore = BlogState & BlogActions;

export const useBlogStore = create<BlogStore>(set => ({
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,

  setPosts: posts => set({ posts }),
  addPost: post => set(state => ({ posts: [post, ...state.posts] })),
  updatePost: (id, post) =>
    set(state => ({
      posts: state.posts.map(p => (p.id === id ? { ...p, ...post } : p)),
      currentPost:
        state.currentPost?.id === id
          ? { ...state.currentPost, ...post }
          : state.currentPost,
    })),
  deletePost: id =>
    set(state => ({
      posts: state.posts.filter(p => p.id !== id),
      currentPost: state.currentPost?.id === id ? null : state.currentPost,
    })),
  setCurrentPost: post => set({ currentPost: post }),
  setLoading: isLoading => set({ isLoading }),
  setError: error => set({ error }),
}));
