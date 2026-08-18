import { create } from 'zustand';

export interface Post {
  id: number;
  author: string;
  location: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isSaved: boolean;
}

const INITIAL_POSTS: Post[] = [
  {
    id: 1,
    author: 'wanderlust.lisa',
    location: 'Lyngen Alps, Norway',
    avatar: 'https://i.pravatar.cc/150?img=1',
    image: 'https://picsum.photos/seed/norway/800/1000',
    caption: 'Sunrise over the peaks... Nothing but silence and the wind up here. #mountains #norway #adventure',
    likes: 2140,
    comments: 314,
    isLiked: false,
    isSaved: false
  },
  {
    id: 2,
    author: 'marcel_d',
    location: 'Berlin, Germany',
    avatar: 'https://i.pravatar.cc/150?img=11',
    image: 'https://picsum.photos/seed/berlin/800/1000',
    caption: 'Studio sessions in Berlin. Concrete, light, and geometry. Exploring the shapes of brutalism.',
    likes: 842,
    comments: 45,
    isLiked: false,
    isSaved: false
  },
  {
    id: 3,
    author: 'anna.creates',
    location: 'Tokyo, Japan',
    avatar: 'https://i.pravatar.cc/150?img=5',
    image: 'https://picsum.photos/seed/tokyo/800/1000',
    caption: 'Neon lights and endless nights. Tokyo always feels like stepping into the future. 🌃✨',
    likes: 4501,
    comments: 128,
    isLiked: false,
    isSaved: false
  },
  {
    id: 4,
    author: 'minimalist.lens',
    location: 'Copenhagen, Denmark',
    avatar: 'https://i.pravatar.cc/150?img=12',
    image: 'https://picsum.photos/seed/copenhagen/800/1000',
    caption: 'Less is more. A beautiful interior space blending natural light and raw textures.',
    likes: 1290,
    comments: 56,
    isLiked: false,
    isSaved: false
  },
  {
    id: 5,
    author: 'david_explorer',
    location: 'Banff National Park, Canada',
    avatar: 'https://i.pravatar.cc/150?img=15',
    image: 'https://picsum.photos/seed/banff/800/1000',
    caption: 'Glacial waters and mountain air. Nature is the ultimate artist. 🏔️🌲',
    likes: 3842,
    comments: 201,
    isLiked: false,
    isSaved: false
  },
  {
    id: 6,
    author: 'coffee.culture',
    location: 'Melbourne, Australia',
    avatar: 'https://i.pravatar.cc/150?img=20',
    image: 'https://picsum.photos/seed/coffee/800/1000',
    caption: 'Morning rituals. The perfect pour to start the weekend right. ☕️',
    likes: 956,
    comments: 23,
    isLiked: false,
    isSaved: false
  }
];

interface PostState {
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'isLiked' | 'isSaved'>) => void;
  toggleLike: (id: number) => void;
  toggleSave: (id: number) => void;
  loadMorePosts: () => void;
}

export const usePostStore = create<PostState>((set) => ({
  posts: INITIAL_POSTS,
  addPost: (newPost) => set((state) => ({
    posts: [
      {
        ...newPost,
        id: Date.now(),
        likes: 0,
        comments: 0,
        isLiked: false,
        isSaved: false
      },
      ...state.posts
    ]
  })),
  toggleLike: (id) => set((state) => ({
    posts: state.posts.map(post => 
      post.id === id 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    )
  })),
  toggleSave: (id) => set((state) => ({
    posts: state.posts.map(post => 
      post.id === id ? { ...post, isSaved: !post.isSaved } : post
    )
  })),
  loadMorePosts: () => set((state) => {
    // Generate new posts by duplicating and shuffling the initial ones to simulate endless feed
    const newPosts = INITIAL_POSTS.map(p => ({
      ...p,
      id: Date.now() + Math.floor(Math.random() * 1000000),
      likes: Math.floor(Math.random() * 5000),
      comments: Math.floor(Math.random() * 500),
      author: p.author + Math.floor(Math.random() * 100)
    }));
    return { posts: [...state.posts, ...newPosts] };
  })
}));
