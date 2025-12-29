export default function PersonalDetails() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <section className="mt-24 lg:mt-32 p-8 shadow-lg rounded-lg bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Details</h3>
                        <div className="space-y-3 text-sm">
                            <p><strong className="font-medium text-gray-800 dark:text-gray-200">Email:</strong> contact@ashraful.dev</p>
                            <p><strong className="font-medium text-gray-800 dark:text-gray-200">Language:</strong> English, Bengali</p>
                            <p><strong className="font-medium text-gray-800 dark:text-gray-200">Nationality:</strong> Bangladeshi</p>
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Fullstack Developer<span className="text-primary">|</span></h2>
                        <p className="mt-4 text-gray-600 dark:text-gray-400">I am a passionate Fullstack Developer with expertise in the MERN stack. I love creating efficient, scalable, and user-friendly web applications. My journey involves working with MongoDB, Express.js, React, and Node.js to build modern solutions.</p>
                        <p className="mt-6 font-dancing-script text-3xl text-gray-800 dark:text-gray-200">MD. Ashraful Islam</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
