import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets.js";
import { SignIn } from "@clerk/react";
import { useMemo } from "react";

const Login = () => {
  const stars = useMemo(
    () =>
      Array(15)
        .fill(0)
        .map(() => ({
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          delay: `${Math.random() * 2}s`,
        })),
    [],
  );

  return (
    <div className="relative min-h-screen flex flex-col md:flex-row bg-linear-to-br from-[#0b0f3b] via-[#1a1f4d] to-[#3c1f7f] overflow-hidden">

      {/* القسم الأيسر: المحتوى */}
      <div className="flex flex-1 flex-col items-start justify-between lg:pl-40 p-6 md:p-10 z-20">
        <motion.img
          src={assets.logo}
          alt="logo"
          className="h-12 object-contain"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />

        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3 mb-6 max-md:mt-10">
            <img src={assets.group_users} alt="users" className="h-8 md:h-10" />
            <div>
              <div className="flex gap-1">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-transparent fill-amber-400 drop-shadow-lg animate-pulse"
                    />
                  ))}
              </div>
              <p className="text-gray-300 text-xs mt-1">
                17,000+ adventures already inside
              </p>
            </div>
          </div>

          <motion.h1
            className="text-3xl md:text-6xl font-bold bg-linear-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(167,139,250,0.5)] leading-tight"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Enter a world where connections sparkle
          </motion.h1>

          <motion.p
            className="text-gray-400 mt-4 md:mt-6 max-w-lg text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            Step through the portal of imagination, meet kindred spirits, and
            let your messages glow with life.
          </motion.p>
        </div>
      </div>

      {/* القسم الأيمن: تسجيل الدخول */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10 z-20">
        <motion.div
          className="w-full max-w-md p-0.5 rounded-3xl bg-linear-to-br from-purple-500/30 to-pink-500/30 backdrop-blur-md shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-[#1a1f4d]/80 rounded-[calc(1.5rem-1px)] p-4">
            <SignIn appearance={{ baseTheme: "dark" }} />
          </div>
        </motion.div>
      </div>

      {/* تأثير النجوم المتناثرة */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse z-0"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
};

export default Login;
