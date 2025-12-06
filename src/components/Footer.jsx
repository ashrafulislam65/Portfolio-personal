
export default function Footer() {
    return (
        <footer className="w-full font-display bg-background-light dark:bg-background-dark">
            <div className="bg-background-light dark:bg-background-dark py-20 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">Queue</h2>
                    <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 mb-8">
                        Obviously I'm a Web Designer. Experienced with all stages of the development cycle for dynamic web projects.
                    </p>
                    <div className="flex justify-center items-center space-x-3">
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-vimeo-v"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-google-plus-g"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="#">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div className="bg-slate-900 dark:bg-black/50 py-5">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <p className="text-sm text-slate-400 dark:text-slate-500">
                        © 2020 Queue. Design by Zoyothemes
                    </p>
                    <a className="h-8 w-8 rounded bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity" href="#">
                        <i className="fas fa-arrow-up"></i>
                    </a>
                </div>
            </div>
        </footer>
    );
}
