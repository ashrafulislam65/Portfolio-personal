
export default function Footer() {
    return (
        <footer className="w-full font-display bg-slate-900 text-white relative overflow-hidden">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-90"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
                    {/* Brand Section */}
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">Ashraful</h2>
                        <p className="text-slate-400 max-w-xs mx-auto md:mx-0 leading-relaxed">
                            Fullstack Developer specializing in MERN Stack. Building digital experiences that matter.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex justify-center space-x-8 text-sm font-medium text-slate-300">
                        <a href="#home" className="hover:text-primary transition-colors">Home</a>
                        <a href="#about" className="hover:text-primary transition-colors">About</a>
                        <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
                    </div>

                    {/* Social Icons */}
                    <div className="flex justify-center md:justify-end space-x-4">
                        <a className="h-12 w-12 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-primary/50" href="https://www.linkedin.com/in/mdashraful65/" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin-in text-xl"></i>
                        </a>
                        <a className="h-12 w-12 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-gray-700 hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-white/20" href="https://github.com/ashrafulislam65" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-github text-xl"></i>
                        </a>
                        <a className="h-12 w-12 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-red-500 hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-red-500/50" href="mailto:imroser65@gmail.com">
                            <i className="fas fa-envelope text-xl"></i>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 border-t border-slate-800 bg-slate-950/50 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} MD. Ashraful Islam. All rights reserved.
                    </p>
                    <a className="group flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors cursor-pointer" href="#home">
                        Back to Top
                        <span className="h-8 w-8 rounded bg-slate-800 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            <i className="fas fa-arrow-up"></i>
                        </span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
