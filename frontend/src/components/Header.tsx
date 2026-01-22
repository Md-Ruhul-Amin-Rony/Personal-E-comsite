import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { useEffect } from 'react';
import { fetchCart } from '@/store/slices/cartSlice';

const Header = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { cart } = useAppSelector((state) => state.cart);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [isAuthenticated, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const cartItemCount = cart?.totalItems || 0;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary-600">
            Fashion Store
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <input
              type="search"
              placeholder="Search for products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="bg-primary-600 text-white px-6 py-2 rounded-r-lg hover:bg-primary-700">
              Search
            </button>
          </div>

          {/* Right menu */}
          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/account" className="text-gray-700 hover:text-primary-600">
                  <span className="hidden md:inline">
                    {user?.firstName || 'Account'}
                  </span>
                  <svg className="w-6 h-6 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-primary-600 hidden md:block"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}

            <Link to="/cart" className="relative text-gray-700 hover:text-primary-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="border-t border-gray-200 py-4">
          <ul className="flex gap-8 justify-center">
            <li>
              <Link to="/products?gender=Men" className="text-gray-700 hover:text-primary-600 font-medium">
                Men
              </Link>
            </li>
            <li>
              <Link to="/products?gender=Women" className="text-gray-700 hover:text-primary-600 font-medium">
                Women
              </Link>
            </li>
            <li>
              <Link to="/products?categoryId=3" className="text-gray-700 hover:text-primary-600 font-medium">
                Shoes
              </Link>
            </li>
            <li>
              <Link to="/products?categoryId=4" className="text-gray-700 hover:text-primary-600 font-medium">
                Clothing
              </Link>
            </li>
            <li>
              <Link to="/products" className="text-gray-700 hover:text-primary-600 font-medium">
                All Products
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
