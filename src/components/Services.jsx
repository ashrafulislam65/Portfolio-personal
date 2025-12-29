
export default function Services() {
    return (
        <section className="py-24 lg:py-32 text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Awesome Service</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">I provide comprehensive web solutions, from backend architecture to frontend interactivity.</p>
            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <span className="material-icons-outlined text-primary">code</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Fullstack Development</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Building end-to-end web applications using MongoDB, Express, React, and Node.js.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <span className="material-icons-outlined text-primary">api</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">API Design & Integration</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Designing RESTful APIs and integrating third-party services for seamless data flow.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
                <div className="p-8 bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-6">
                        <span className="material-icons-outlined text-primary">storage</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Database Architecture</h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Optimizing database schemas and queries for performance and scalability using MongoDB.</p>
                    <a className="mt-4 inline-flex items-center text-primary font-medium" href="#">
                        Read more <span className="material-icons-outlined text-base ml-1">arrow_forward</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
