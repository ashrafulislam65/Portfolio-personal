
import { projects } from '../data/projects';

export default function Portfolio() {
    return (
        <section className="bg-background-light dark:bg-background-dark font-display antialiased">
            <div className="w-full py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                            My Work & Portfolio
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
                            Showcasing my journey as a Fullstack Developer. Here are some of the projects I've built using the MERN stack.
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <div key={project.id} className="flex flex-col overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-slate-800">
                                <div className="flex-shrink-0">
                                    <img className="h-48 w-full object-cover" src={project.image} alt={project.title} />
                                </div>
                                <div className="flex-1 flex flex-col justify-between p-6">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {project.tags.map((tag, index) => (
                                                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="block mt-2">
                                            <p className="text-xl font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors">
                                                {project.title}
                                            </p>
                                            <p className="mt-3 text-base text-slate-600 dark:text-slate-400 line-clamp-3">
                                                {project.description}
                                            </p>
                                        </a>
                                    </div>
                                    <div className="mt-6 flex flex-wrap gap-3">
                                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-blue-600 transition-colors">
                                            Live Link
                                            <span className="material-icons-outlined text-base ml-1">launch</span>
                                        </a>
                                        <a href={project.clientRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors">
                                            Client
                                            <i className="fab fa-github ml-2"></i>
                                        </a>
                                        <a href={project.serverRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors">
                                            Server
                                            <i className="fab fa-github ml-2"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <a className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors" href="https://github.com/ashrafulislam65" target="_blank" rel="noopener noreferrer">
                            See More on GitHub
                            <span className="material-icons-outlined text-xl ml-1 -mr-1">chevron_right</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
