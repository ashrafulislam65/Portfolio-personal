
export default function PersonalDetails() {
    return (
        <section className="mt-24 lg:mt-32 p-8 shadow-lg rounded-lg bg-background-light dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Details</h3>
                    <div className="space-y-3 text-sm">
                        <p><strong className="font-medium text-gray-800 dark:text-gray-200">Email:</strong> queue@gmail.com</p>
                        <p><strong className="font-medium text-gray-800 dark:text-gray-200">Language:</strong> English</p>
                        <p><strong className="font-medium text-gray-800 dark:text-gray-200">Nationality:</strong> Australian</p>
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">I Am Photographer<span className="text-primary">|</span></h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Obviously I'm a Web Designer, Web Developer with over 3 years of experience. Experienced with all stages of the development cycle for dynamic web projects. The as opposed to using 'Content here, content here', making it look like readable English.</p>
                    <p className="mt-6 font-dancing-script text-3xl text-gray-800 dark:text-gray-200">Queue Downey</p>
                </div>
            </div>
        </section>
    );
}
