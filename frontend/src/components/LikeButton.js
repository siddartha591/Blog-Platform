import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../redux/blogSlice';

const LikeButton = ({ postId, likes = [] }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [isLiked, setIsLiked] = useState(
    user ? likes.includes(user.id) : false
  );
  const [likesCount, setLikesCount] = useState(likes.length);

  const handleLike = async () => {
    if (!user) return;

    try {
      const result = await dispatch(toggleLike(postId)).unwrap();
      setIsLiked(result.isLiked);
      setLikesCount(result.likes);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={!user}
      className={`flex items-center space-x-1 px-3 py-1 rounded-md transition-colors ${
        isLiked
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      } ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
    >
      <span>{isLiked ? '❤️' : '🤍'}</span>
      <span>{likesCount}</span>
    </button>
  );
};

export default LikeButton;
