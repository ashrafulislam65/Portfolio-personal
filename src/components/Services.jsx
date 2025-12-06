
export default function Services() {
    return (
        <section className="py-24 lg:py-32 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Awesome Service</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">Obviously I'm a Web Designer. Experienced with all stages of the development cycle for dynamic web projects.</p>
            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <span className="material-icons-outlined text-primary">desktop_windows</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Web Development</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">With lots of unique blocks, you can easily build a page without coding.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <span className="material-icons-outlined text-primary">edit</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Design & Planning</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">With lots of unique blocks, you can easily build a page without coding.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Adobe Photoshop</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">With lots of unique blocks, you can easily build a page without coding.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
