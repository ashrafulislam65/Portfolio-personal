
export default function Hero() {
    return (
        <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative">
                <div className="absolute -top-16 -left-16 w-48 h-48 bg-blue-50 dark:bg-gray-800 rounded-full opacity-50 hidden lg:block"></div>
                <div className="relative z-10">
                    <span className="inline-flex items-center bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4">
                        Hot
                        <span className="ml-2">Looking for a Designer!</span>
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">Here I'am Queue Downey</h1>
                    <p className="mt-4 text-base text-gray-600 dark:text-gray-400">Obviously I'm a Web Designer. Web Developer with over 3 years of experience. Experienced with all stages of the development.</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <button className="bg-primary text-white font-medium px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-colors">Hire Me</button>
                        <button className="bg-background-light dark:bg-background-dark text-primary font-medium px-6 py-3 rounded-lg border border-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors flex items-center">
                            Download CV
                            <span className="material-icons-outlined text-xl ml-2">download</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
                <div className="absolute -bottom-12 right-0 w-64 h-64 bg-blue-50 dark:bg-gray-800 rounded-full opacity-50 hidden lg:block"></div>
                <img alt="Portrait of a smiling woman pointing upwards" className="relative z-10 max-w-sm w-full lg:max-w-md rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgFs9lMSyqMQJMJKZt-ik8HBrIflkOPsG6MbJDhe1knwdCaTPwpSOHPCIEWwvBBKn6Aj1RJDxFhrUlTGlHbVq3qE8IsRqfwiONiEHg534IVpFx79V4g0KH7I0pYn5xltj_bcoo2tyo6qCRh2FglN0BtjGhXQcB36_UveJOROcfxe_prKAzyrGDiHoa6pLabpRKvdVxADHAw2hy_TY3gbDazK-nGrQfdiJ6R1_dEYjN-guY1GIjIFN7jRVk1AmLvy-KpigcVCFpHU2Y" />
            </div>
        </div>
    );
}
