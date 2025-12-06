
export default function Header() {
    return (
        <header className="py-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Queue</h1>
            <nav className="hidden lg:flex items-center space-x-8">
                <a className="text-sm font-medium text-primary" href="#">HOME</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">SERVICES</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">RESUME</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">PROJECTS</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">BLOG</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary" href="#">CONTACT</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary flex items-center" href="#">
                    PAGES <span className="material-icons-outlined text-base ml-1">expand_more</span>
                </a>
            </nav>
            <div className="flex items-center space-x-4">
                <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path>
                    </svg>
                </a>
                <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                </a>
                <a className="text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="#">
                    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.23.447c1.38.163 2.334.398 3.12.71a4.898 4.898 0 011.756 1.152 4.907 4.907 0 011.153 1.756c.312.786.547 1.74.71 3.12.164 1.38.198 1.82.198 5.813s-.034 4.433-.198 5.813c-.163 1.38-.398 2.333-.71 3.12a4.92 4.92 0 01-1.153 1.756 4.899 4.899 0 01-1.756 1.153c-.786.312-1.74.547-3.12.71-1.38.163-1.82.198-5.813.198s-4.433-.035-5.813-.198c-1.38-.163-2.333-.398-3.12-.71a4.907 4.907 0 01-1.756-1.153 4.919 4.919 0 01-1.153-1.756c-.312-.786-.547-1.74-.71-3.12C2.48 16.433 2.446 16 2.446 12s.034-4.433.198-5.813c.163-1.38.398-2.334.71-3.12A4.906 4.906 0 014.507 4.31a4.898 4.898 0 011.756-1.153c.786-.312 1.74-.547 3.12-.71 1.38-.163 1.82-.197 5.813-.197s4.433.034 5.813.198zM12 7.002a4.998 4.998 0 100 9.996 4.998 4.998 0 000-9.996zm0 8.169a3.17 3.17 0 110-6.342 3.17 3.17 0 010 6.342zm4.11-8.253a1.153 1.153 0 100-2.306 1.153 1.153 0 000 2.306z" fillRule="evenodd"></path>
                    </svg>
                </a>
            </div>
        </header>
    );
}
