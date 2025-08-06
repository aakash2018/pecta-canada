import * as React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiService } from "~/services/apiService";

export interface IHeaderProps {}

export default function Header(props: IHeaderProps) {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isToken, setIsToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const token: any = JSON.parse(localStorage?.getItem("token") || false);
    setIsToken(!!token);
  }, []);

  const logout = async () => {
    try {
      const response = await apiService.post("/logout", {
        refreshToken: JSON.parse(localStorage?.getItem("refreshToken")),
      });
      if (response) navigate("/login");
    } catch (error: any) {
      setError(error.response?.data?.message || "Registration failed");
    }
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex-1 md:flex md:items-center md:gap-12">
              <a className="block text-teal-600 dark:text-teal-300" href="#">
                <span className="sr-only">Home</span>
                <h2>Pecta Canada</h2>
              </a>
            </div>

            <div className="md:flex md:items-center md:gap-12">
              {/* Desktop Menu */}
              {isToken && (
                <nav aria-label="Global" className="hidden md:block">
                  <ul className="flex items-center gap-6 text-sm">
                    {["Home", "Dashboard", "Profile"].map((item) => (
                      <li key={item}>
                        <Link
                          className="text-gray-500 transition hover:text-gray-500/75 dark:text-white dark:hover:text-white/75"
                          to={item !== "Home" ? `/${item.toLowerCase()}` : "/"}
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div className="flex items-center gap-4">
                {!isToken && (
                  <div className="sm:flex sm:gap-4">
                    <Link
                      className="bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm dark:hover:bg-teal-500"
                      to="/login"
                    >
                      Login
                    </Link>
                    <div className="hidden sm:flex">
                      <Link
                        className="bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 dark:bg-gray-800 dark:text-white dark:hover:text-white/75"
                        to="/register"
                      >
                        Register
                      </Link>
                    </div>
                  </div>
                )}
                {isToken && (
                  <div className="sm:flex sm:gap-4">
                    <div
                      className="bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm dark:hover:bg-teal-500"
                      onClick={() => logout()}
                    >
                      Logout
                    </div>
                  </div>
                )}

                {/* Mobile menu toggle button */}
                <div className="block md:hidden">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="rounded-sm bg-gray-100 p-2 text-gray-600 transition hover:text-gray-600/75 dark:bg-gray-800 dark:text-white dark:hover:text-white/75"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu List */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-2">
              <ul className="flex flex-col gap-2 text-sm">
                {["Home", "Dashboard", "Profile"].map((item) => (
                  <li key={item}>
                    <a
                      className="block px-4 py-2 text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                      href="#"
                    >
                      {item}
                    </a>
                  </li>
                ))}
                {!isToken && (
                  <li>
                    <Link
                      to="/register"
                      className="block px-4 py-2 text-teal-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      Register
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
