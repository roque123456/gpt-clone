import Image from "next/image";

export default function LoginModal() {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
      <div className="w-[900px] max-w-full bg-black rounded-2xl overflow-hidden flex shadow-2xl border border-gray-800">
        
        {/* LEFT SIDE */}
        <div className="flex-1 p-10 text-white">
          <h1 className="text-3xl font-bold text-green-400 mb-4">
            Log in or sign up in seconds
          </h1>

          <p className="text-gray-300 mb-8">
            Sign up with your deped.gov.ph account to access premium Canva features for free.
          </p>

          <div className="space-y-4">
            <button className="w-full flex items-center gap-3 border border-gray-700 px-4 py-3 rounded-lg hover:bg-gray-900">
              🎓 Continue with DepEd email
            </button>

            <button className="w-full flex items-center gap-3 border border-gray-700 px-4 py-3 rounded-lg hover:bg-gray-900">
              🌐 Continue with Google
            </button>

            <button className="w-full flex items-center gap-3 border border-gray-700 px-4 py-3 rounded-lg hover:bg-gray-900">
              📘 Continue with Facebook
            </button>

            <button className="w-full flex items-center gap-3 border border-gray-700 px-4 py-3 rounded-lg hover:bg-gray-900">
              ✉️ Continue with email
            </button>

            <button className="text-gray-400 text-sm mt-2 hover:underline">
              Continue another way
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-6">
            By continuing, you agree to Canva’s Terms of Use and Privacy Policy.
          </p>

          <button className="mt-6 text-green-400 text-sm hover:underline">
            Signing up for a business
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:block w-[400px] relative">
          <Image
            src="/logo/logo.jpg" // put your image in /public
            alt="Canva preview"
            fill
            className="object-cover"
          />

          <button className="absolute top-4 right-4 text-white text-xl">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}