import Image from "next/image"
import { Linkedin, Instagram, Facebook } from "lucide-react"

export default function Home() {
  const socials = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://ca.linkedin.com/company/advocis-peel-halton",
      color: "hover:bg-[#0077B5]",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/advocispeelhalton/",
      color: "hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737]",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/advocispeelhalton/",
      color: "hover:bg-[#1877F2]",
    },
    {
      name: "X",
      icon: "X",
      url: "https://x.com/advocispeelhalt?lang=en",
      color: "hover:bg-black",
    },
  ]

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Header with gradient */}
          <div className="bg-gradient-to-br from-[#00A651] to-[#008844] p-8 pb-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 animate-[float_6s_ease-in-out_infinite]" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 animate-[float_8s_ease-in-out_infinite_2s]" />

            <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-white/10 rounded-full -ml-8 -mt-8 animate-[float_7s_ease-in-out_infinite_1s]" />

            <div className="relative z-10 flex justify-center mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <Image src="/advocis-logo.svg" alt="Advocis Logo" width={180} height={60} className="w-auto h-12" />
              </div>
            </div>

            {/* Title */}
            <div className="relative z-10 text-center">
              <h1 className="text-white text-2xl font-bold mb-2">Advocis Peel Halton</h1>
              <p className="text-white/90 text-sm font-light">Connect with us on social media</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="p-8 pt-12 -mt-8 relative z-20">
            <div className="space-y-3">
              {socials.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 bg-white border-2 border-gray-200 rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-[#00A651] hover:text-white group ${social.color}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-white/20 transition-colors">
                      {social.name === "X" ? (
                        <svg
                          className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      ) : (
                        <IconComponent className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors" />
                      )}
                    </div>
                    <span className="font-semibold text-gray-800 group-hover:text-white transition-colors flex-1">
                      {social.name}
                    </span>
                    <svg
                      className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 pb-8 text-center">
            <p className="text-gray-500 text-xs">Follow us to stay updated with the latest news and events</p>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-400">
            <div className="w-2 h-2 rounded-full bg-[#00A651]" />
            <span>Advocis Peel Halton Chapter</span>
            <div className="w-2 h-2 rounded-full bg-[#00A651]" />
          </div>
        </div>
      </div>
    </main>
  )
}
