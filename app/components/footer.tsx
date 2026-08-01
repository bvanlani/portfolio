export default function Footer(){
    return (
        <footer className="bg-surface flex sm:flex-row flex-col font-mono py-4">
            <div className="text-center px-6">
                <p>
                    © 2026 bvanlan
                </p>
            </div>
            <nav className="sm:ml-auto flex items-center gap-8 px-6 justify-around underline" aria-label="Footer links">
                <a href="https://github.com/bvanlani" target="_blank" rel="noopener noreferrer" className="transition-color duration-300 hover:text-accent">Github</a>
                <a href="https://www.linkedin.com/in/benjamin-van-laningham-412282346/" target="_blank" rel="noopener noreferrer" className="transition-color duration-300 hover:text-accent">LinkedIn</a>
                <a href="/contact" className="transition-color duration-300 hover:text-accent">Contact</a>
            </nav>     
        </footer>
    )
}