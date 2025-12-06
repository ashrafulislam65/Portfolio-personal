
export default function Experience() {
    return (
        <section className="bg-background-light dark:bg-background-dark font-display">
            <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
                    <div className="lg:col-span-1 flex flex-col justify-center items-start text-center lg:text-left">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">Work Participation</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto lg:mx-0">
                            Obviously I'm a Web Designer. Experienced with all stages of the development cycle for dynamic web projects.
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
                                        <span className="material-symbols-outlined text-primary text-3xl">edit</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">UX Designer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">Vivo - Senior Designer</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2015 - 2018</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer males uada tellus lorem, et condimentum.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6 relative timeline-item">
                                <div className="timeline-connector"></div>
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-3xl">send</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Web Developer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">Oppo - HR Manager</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2012 - 2015</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer males uada tellus lorem, et condimentum.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-start space-x-6 relative timeline-item">
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                        <span className="material-symbols-outlined text-primary text-3xl">inventory_2</span>
                                    </div>
                                </div>
                                <div className="flex-grow pt-1">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
                                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Graphic Designer</h3>
                                                <p className="text-gray-500 dark:text-gray-400">Apple - Testor</p>
                                            </div>
                                            <span className="bg-blue-100 dark:bg-gray-700 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full">2012 - 2010</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer males uada tellus lorem, et condimentum.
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
