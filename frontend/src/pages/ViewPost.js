import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostById, deletePost } from '../redux/blogSlice';
import CommentSection from '../components/CommentSection';
import LikeButton from '../components/LikeButton';

const ViewPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentPost, isLoading } = useSelector((state) => state.blog);
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await dispatch(deletePost(id)).unwrap();
        navigate('/');
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!currentPost) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Post not found.</p>
        <Link to="/" className="text-blue-600 hover:text-blue-800">
          Go back to home
        </Link>
      </div>
    );
  }

  const canEdit = user && (user.id === currentPost.authorId?._id || user.role === 'admin');

  return (
    <div className="max-w-4xl mx-auto">
      {/* Post Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              {currentPost.authorId?.name?.charAt(0) || 'A'}
            </div>
            <div className="ml-4">
              <p className="font-semibold text-gray-800">
                {currentPost.authorId?.name}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(currentPost.createdAt).toLocaleDateString()} • 
                {currentPost.updatedAt !== currentPost.createdAt && ' Updated'}
              </p>
            </div>
          </div>

          {canEdit && (
            <div className="flex space-x-2">
              <Link
                to={`/edit/${currentPost._id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {currentPost.title}
        </h1>

        {currentPost.category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-4">
            {currentPost.category}
          </span>
        )}

        <div 
          className="prose max-w-none mb-6"
          dangerouslySetInnerHTML={{ __html: currentPost.content }}
        />

        {currentPost.tags && currentPost.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {currentPost.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center space-x-4 pt-4 border-t">
          {user && (
            <LikeButton 
              postId={currentPost._id} 
              likes={currentPost.likes || []} 
            />
          )}
          <span className="text-gray-500">
            {currentPost.likes?.length || 0} likes
          </span>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <CommentSection postId={currentPost._id} />
      </div>
    </div>
  );
};

export default ViewPost;
