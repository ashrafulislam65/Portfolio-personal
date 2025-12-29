
export default function Experience() {
    return (
        <section className="bg-background-light dark:bg-background-dark font-display">
            <div className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
                    <div className="lg:col-span-1 flex flex-col justify-center items-start text-center lg:text-left">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">Work Participation</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto lg:mx-0">
                            I have a strong background in fullstack development, having worked on various challenging projects.
                        </p>
                        <a className="bg-primary text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-blue-600 transition-colors duration-300 flex items-center space-x-2 mx-auto lg:mx-0" href="#">
                            <span>See More</span>
                            <span className="material-symbols-outlined text-xl">arrow_forward</span>
                        </a>
                    </div>
                    <div className="lg:col-span-2">
                        <div className="space-y-6">
                            <div className="flex items-start space-x-6 relative timeline-item">
                                <div className="timeline-connector"></div>
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-3xl">code</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Fullstack Developer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">TechSolutions - Senior Developer</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2021 - Present</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Leading the development of scalable web applications using the MERN stack. Architecting database schemas and implementing RESTful APIs.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6 relative timeline-item">
                                <div className="timeline-connector"></div>
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Frontend Developer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">CreativeWeb - Developer</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2019 - 2021</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Developed responsive user interfaces using React and Tailwind CSS. Collaborated with designers to implement pixel-perfect layouts.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6 relative timeline-item">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-3xl">dns</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Backend Developer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">DataSystems - Junior Developer</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2018 - 2019</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Assisted in building server-side logic using Node.js and Express. Managed database operations with MongoDB.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
