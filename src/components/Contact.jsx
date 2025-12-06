
export default function Contact() {
    return (
        <section className="font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-300 antialiased">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Contact Me</h1>
                        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                            Obviously I'm a Web Designer. Experienced with all stages of the development cycle for dynamic web projects.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">call</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">Promising development turmoil inclusive education transformative community</p>
                            <a className="text-primary font-medium hover:underline" href="tel:+152534468854">+152 534-468-854</a>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">email</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">Promising development turmoil inclusive education transformative community</p>
                            <a className="text-primary font-medium hover:underline" href="mailto:contact@example.com">contact@example.com</a>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">location_on</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">C/54 Northwest Freeway, Suite 558, Houston, USA 485</p>
                            <a className="text-primary font-medium hover:underline" href="#">View on Google map</a>
                        </div>
                    </div>
                    <form className="w-full">
                        <div className="flex flex-wrap -mx-4">
                            <div className="w-full md:w-1/2 px-4 mb-6">
                                <div className="flex flex-col gap-6">
                                    <div>
                                        <label className="sr-only" htmlFor="first-name">First Name</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="first-name" name="first-name" placeholder="First Name:" type="text" />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="email">Your email</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="email" name="email" placeholder="Your email:" type="email" />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="subject">Your subject</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="subject" name="subject" placeholder="Your subject:" type="text" />
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 px-4 mb-6 md:mb-0">
                                <label className="sr-only" htmlFor="message">Your Message</label>
                                <textarea className="w-full h-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="message" name="message" placeholder="Your Message:" rows={7}></textarea>
                            </div>
                        </div>
                        <div className="flex justify-end mt-4 px-4">
                            <button className="bg-primary text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors duration-300" type="submit">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
