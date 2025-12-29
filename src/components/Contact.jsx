
export default function Contact() {
    return (
        <section className="font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-300 antialiased">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="w-full">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Contact Me</h1>
                        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">call</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">Available for calls and WhatsApp</p>
                            <a className="text-primary font-medium hover:underline" href="tel:+8801707660052">+880 1707-660052</a>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">email</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">Feel free to send me an email</p>
                            <a className="text-primary font-medium hover:underline" href="mailto:imroser65@gmail.com">imroser65@gmail.com</a>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-blue-100 dark:bg-blue-900/50">
                                <span className="material-icons-outlined text-primary">location_on</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">House# KA-157/C/7, Road# Mohsin Bari Road, Kuril, Vatara, Baridhara, Dhaka</p>
                            <a className="text-primary font-medium hover:underline" href="https://maps.google.com" target="_blank" rel="noopener noreferrer">View on Google map</a>
                        </div>
                    </div>
                    <form className="w-full" action="mailto:imroser65@gmail.com" method="post" encType="text/plain">
                        <div className="flex flex-wrap -mx-4">
                            <div className="w-full md:w-1/2 px-4 mb-6">
                                <div className="flex flex-col gap-6">
                                    <div>
                                        <label className="sr-only" htmlFor="first-name">First Name</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="first-name" name="first-name" placeholder="First Name:" type="text" required />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="email">Your email</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="email" name="email" placeholder="Your email:" type="email" required />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="subject">Your subject</label>
                                        <input className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="subject" name="subject" placeholder="Your subject:" type="text" required />
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 px-4 mb-6 md:mb-0">
                                <label className="sr-only" htmlFor="message">Your Message</label>
                                <textarea className="w-full h-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 focus:ring-primary focus:border-primary text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400" id="message" name="message" placeholder="Your Message:" rows={7} required></textarea>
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
