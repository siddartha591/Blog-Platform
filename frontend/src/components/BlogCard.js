import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LikeButton from './LikeButton';

const BlogCard = ({ post }) => {
  const { user } = useSelector((state) => state.user);

  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
            {post.authorId?.name?.charAt(0) || 'A'}
          </div>
          <div className="ml-3">
            <p className="font-semibold text-gray-800">{post.authorId?.name}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        {post.category && (
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {post.category}
          </span>
        )}
      </div>

      <Link to={`/post/${post._id}`}>
        <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
          {post.title}
        </h2>
      </Link>

      <p className="text-gray-600 mb-4">
        {truncateText(stripHtml(post.content))}
      </p>

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {user && <LikeButton postId={post._id} likes={post.likes} />}
          <Link
            to={`/post/${post._id}`}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Read More
          </Link>
        </div>
        <span className="text-sm text-gray-500">
          {post.likes?.length || 0} likes
        </span>
      </div>
    </div>
  );
};

export default BlogCard;
