import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { blogAPI, userAPI } from '../services/api';
import toast from 'react-hot-toast';

// Async thunks
export const fetchPosts = createAsyncThunk(
  'blog/fetchPosts',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await blogAPI.getAllPosts(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const fetchPostById = createAsyncThunk(
  'blog/fetchPostById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await blogAPI.getPostById(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'blog/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const response = await blogAPI.createPost(postData);
      toast.success('Post created successfully!');
      return response.data.post;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'blog/updatePost',
  async ({ id, postData }, { rejectWithValue }) => {
    try {
      const response = await blogAPI.updatePost(id, postData);
      toast.success('Post updated successfully!');
      return response.data.post;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update post');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  'blog/deletePost',
  async (id, { rejectWithValue }) => {
    try {
      await blogAPI.deletePost(id);
      toast.success('Post deleted successfully!');
      return id;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete post');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const toggleLike = createAsyncThunk(
  'blog/toggleLike',
  async (id, { rejectWithValue }) => {
    try {
      const response = await blogAPI.toggleLike(id);
      return { id, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const fetchUserPosts = createAsyncThunk(
  'blog/fetchUserPosts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getUserPosts();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const blogSlice = createSlice({
  name: 'blog',
  initialState: {
    posts: [],
    userPosts: [],
    currentPost: null,
    isLoading: false,
    error: null,
    totalPages: 1,
    currentPage: 1,
  },
  reducers: {
    clearCurrentPost: (state) => {
      state.currentPost = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts = action.payload.posts;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch post by ID
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.currentPost = action.payload;
      })
      // Create post
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      })
      // Update post
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(post => post._id === action.payload._id);
        if (index !== -1) {
          state.posts[index] = action.payload;
        }
        state.currentPost = action.payload;
      })
      // Delete post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post._id !== action.payload);
        state.userPosts = state.userPosts.filter(post => post._id !== action.payload);
      })
      // Toggle like
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { id, likes, isLiked } = action.payload;
        const post = state.posts.find(p => p._id === id);
        if (post) {
          post.likes = post.likes || [];
          if (isLiked) {
            // Add like logic here
          } else {
            // Remove like logic here
          }
        }
        if (state.currentPost && state.currentPost._id === id) {
          // Update current post likes
        }
      })
      // Fetch user posts
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.userPosts = action.payload;
      });
  },
});

export const { clearCurrentPost, clearError } = blogSlice.actions;
export default blogSlice.reducer;
