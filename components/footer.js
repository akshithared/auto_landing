export default function Footer() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy", href: "#privacy" },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AB</span>
              </div>
              <h3 className="text-xl font-bold text-white">AutoBotWA</h3>
            </div>
            <p className="text-sm text-slate-400">Automate your WhatsApp conversations with AI-powered responses.</p>
          </div>

          {/* Links Section */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect Section */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:support@autobotwa.com"
                className="text-slate-400 hover:text-white transition-colors duration-200 text-sm"
              >
                support@autobotwa.com
              </a>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <span className="text-xs text-white">𝕏</span>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <span className="text-xs text-white">in</span>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <span className="text-xs text-white">⚙</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>© {currentYear} AutoBotWA. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
