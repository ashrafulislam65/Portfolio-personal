
export default function Stats() {
    return (
        <section className="font-display bg-background-light dark:bg-background-dark">
            <div className="py-16 md:py-24 pattern-bg dark:dark:pattern-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-white dark:bg-gray-800 p-8 text-center rounded-lg shadow-sm">
                            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">97%</h3>
                            <p className="text-gray-600 dark:text-gray-400">Happy Client</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 text-center rounded-lg shadow-sm">
                            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">15 M</h3>
                            <p className="text-gray-600 dark:text-gray-400">Download</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 text-center rounded-lg shadow-sm">
                            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">3261 +</h3>
                            <p className="text-gray-600 dark:text-gray-400">Happy Users</p>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-8 text-center rounded-lg shadow-sm">
                            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">36 +</h3>
                            <p className="text-gray-600 dark:text-gray-400">Years of expe.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
