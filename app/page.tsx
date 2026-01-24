import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="w-full max-w-4xl px-6 py-12">
        <div className="text-center space-y-8">
          {/* Logo/Icon */}
          <div className="inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center text-6xl shadow-2xl mx-auto animate-pulse">
              💬
            </div>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-gray-800 dark:text-white tracking-tight">
              AAC Communicator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              An accessible communication app designed to help children with autism express themselves using symbols and voice
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">
                Symbol-Based Communication
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Customizable symbols for easy expression
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
              <div className="text-4xl mb-3">🔊</div>
              <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">
                Voice Output
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Text-to-speech in natural voices
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
              <div className="text-4xl mb-3">♿</div>
              <h3 className="font-bold text-gray-800 dark:text-white text-lg mb-2">
                Accessible Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                WCAG compliant, child-friendly interface
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12">
            <Link
              href="/aac"
              className="inline-block px-12 py-5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Start Communicating 🚀
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-12 space-y-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Designed with ❤️ for autistic children
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Features include: Multi-user profiles • Progress tracking • Offline mode • Customizable boards
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
