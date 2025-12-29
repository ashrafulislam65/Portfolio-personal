
export default function Footer() {
    return (
        <footer className="w-full font-display bg-background-light dark:bg-background-dark">
            <div className="bg-background-light dark:bg-background-dark py-20 text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">Ashraful</h2>
                    <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 mb-8">
                        Fullstack Developer specializing in MERN Stack. Building digital experiences that matter.
                    </p>
                    <div className="flex justify-center items-center space-x-3">
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="https://www.linkedin.com/in/mdashraful65/" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="https://github.com/ashrafulislam65" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-github"></i>
                        </a>
                        <a className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors duration-300" href="mailto:imroser65@gmail.com">
                            <i className="fas fa-envelope"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div className="bg-slate-900 dark:bg-black/50 py-5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <p className="text-sm text-slate-400 dark:text-slate-500">
                        © 2025 MD. Ashraful Islam. All rights reserved.
                    </p>
                    <a className="h-8 w-8 rounded bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity" href="#">
                        <i className="fas fa-arrow-up"></i>
                    </a>
                </div>
            </div>
        </footer>
    );
}
