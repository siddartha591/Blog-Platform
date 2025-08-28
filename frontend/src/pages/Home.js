import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/blogSlice';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';

const Home = () => {
  const dispatch = useDispatch();
  const { posts, isLoading, totalPages, currentPage } = useSelector((state) => state.blog);
  const [searchParams, setSearchParams] = useState({});

  useEffect(() => {
    dispatch(fetchPosts(searchParams));
  }, [dispatch, searchParams]);

  const handleSearch = (searchTerm) => {
    setSearchParams(prev => ({ ...prev, search: searchTerm, page: 1 }));
  };

  const handleCategoryChange = (category) => {
    setSearchParams(prev => ({ 
      ...prev, 
      category: category === 'all' ? '' : category, 
      page: 1 
    }));
  };

  const handlePageChange = (page) => {
    setSearchParams(prev => ({ ...prev, page }));
  };

  const categories = ['Technology', 'Lifestyle', 'Travel', 'Food', 'Business', 'Health'];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Blog Platform
        </h1>
        <p className="text-gray-600 text-lg">
          Discover amazing stories, thinking, and expertise from writers on any topic.
        </p>
      </div>

      <SearchBar 
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        categories={categories}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>

      {posts.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts found.</p>
          <p className="text-gray-400">Try adjusting your search criteria.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 rounded-md ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
