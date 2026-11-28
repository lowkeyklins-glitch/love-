"use client";

import { useState } from "react";

export default function SuzannePage() {
  const [accepted, setAccepted] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);

  const [noPosition, setNoPosition] = useState({
    top: "65%",
    left: "40%",
  });

  const moveNo = () => {
    setAttempts((previous) => previous + 1);

    setNoPosition({
      top: `${15 + Math.random() * 65}%`,
      left: `${5 + Math.random() * 75}%`,
    });
  };

  const flowers = Array.from({ length: 50 }, (_, i) => i);

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-pink-300 via-rose-100 to-red-300 p-6">

      <style jsx global>{`
        @keyframes floatLove {
          0% {
            transform: translateY(110vh) rotate(0deg) scale(0.5);
            opacity: 0;
          }
          15% { opacity: 1; }
          100% {
            transform: translateY(-110vh) rotate(720deg) scale(1.3);
            opacity: 0;
          }
        }

        .flying-love {
          position: fixed;
          bottom: -60px;
          pointer-events: none;
          animation: floatLove 5s linear infinite;
          z-index: 30;
        }

        @keyframes appear {
          from {
            transform: scale(0.2) translateY(30px);
            opacity: 0;
          }
          to {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }

        .celebration {
          animation: appear 1s ease-out;
        }

        @keyframes pulseLove {
          50% { transform: scale(1.06); }
        }

        .love-card {
          animation: pulseLove 3s ease-in-out infinite;
        }
      `}</style>

      {/* Background hearts */}
      {!accepted && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }, (_, i) => (
            <span
              key={i}
              className="absolute text-rose-400 text-2xl animate-pulse"
              style={{
                left: `${(i * 47) % 100}%`,
                top: `${(i * 31) % 100}%`,
              }}
            >
              ♥
            </span>
          ))}
        </div>
      )}

      {/* Flying flowers and hearts */}
      {accepted &&
        flowers.map((i) => (
          <div
            key={i}
            className="flying-love"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 12) * 0.3}s`,
              animationDuration: `${4 + (i % 5)}s`,
              fontSize: `${22 + (i % 4) * 10}px`,
            }}
          >
            {["🌹", "❤️", "💐", "💕", "🌸", "💖"][i % 6]}
          </div>
        ))}

      {/* Main card */}
      <div className="love-card relative z-20 w-full max-w-lg rounded-3xl bg-white/90 backdrop-blur-md p-8 text-center shadow-2xl">

        {!accepted ? (
          <>
            <div className="text-6xl mb-5">🌹💗🌹</div>

            <h1 className="text-4xl font-bold text-rose-600 mb-5">
              Hey Suzanne!
            </h1>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Can i date you for the last semester? 🥹
            </h2>

            <p className="text-gray-600 mb-10 leading-relaxed">
              Out of all the people in this world,
              somehow my heart chose you.
              And honestly, it has excellent taste! 😂❤️
            </p>

            {/* YES appears after five attempts */}
            {attempts >= 10 && (
              <button
                onClick={() => setAccepted(true)}
                className="rounded-full bg-rose-500 px-10 py-3 text-white font-bold shadow-lg hover:scale-110 transition animate-bounce"
              >
                YES! 💕
              </button>
            )}

            {/* NO runs away */}
            <button
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
              onClick={moveNo}
              style={{
                position: "fixed",
                top: noPosition.top,
                left: noPosition.left,
                transition: "all 0.2s ease",
                zIndex: 50,
              }}
              className="rounded-full bg-gray-500 px-8 py-3 text-white font-bold shadow-lg"
            >
              {attempts >= 10
                ? "kinuthia i see you just say yes 😂❤️"
                : "NO 🙈"}
            </button>
          </>
        ) : (
          <div className="celebration">

            <div className="text-7xl mb-5">
              💐😍💋
            </div>

            <h1 className="text-4xl font-bold text-rose-600 mb-5">
              KINUTHIA FINALLY SAID YES!!! ❤️
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed">
              Suzanne, look what you've done!
              You've made my heart happier than
              all these flowers flying around! 😂
            </p>

            <div className="text-5xl mt-6">
              🌹🌷🌹🌷🌹
            </div>

            <p className="text-rose-600 font-bold text-xl mt-6">
              Even a thousand flowers couldn't
              describe how special you are. ❤️
            </p>

            <p className="text-gray-500 mt-5">
              Forever smiling because of you. 💌
            </p>

            {/* Secret love letter */}
            <div className="mt-8">

              <button
                onClick={() => setLetterOpen(!letterOpen)}
                className="rounded-full bg-rose-500 px-8 py-3 text-white font-bold shadow-lg hover:scale-105 transition"
              >
                {letterOpen
                  ? "Close my letter ❤️"
                  : "Open your secret letter 💌"}
              </button>

              {letterOpen && (
                <div className="mt-6 rounded-2xl bg-pink-50 border border-pink-200 p-6 text-left shadow-lg celebration">

                  <div className="text-center text-4xl mb-4">
                    💌🌹
                  </div>

                  <h2 className="text-2xl font-bold text-rose-600 text-center mb-5">
                    Dear Suzzy ❤️
                  </h2>

                  <p className="text-gray-700 leading-relaxed">
                    I don't know how to explain it perfectly,
                    but there's something about you that makes
                    ordinary moments feel special.

                    <br /><br />

                    I love your smile, your little ways,
                    and the happiness you bring into my world.

                    <br /><br />

                    I may not promise to be perfect, but I promise
                    to keep making an effort, making you smile,
                    and reminding you how special you are.

                    <br /><br />

                    You're worth my time, my attention,
                    and every little effort. ❤️
                  </p>

                  <p className="text-right font-bold text-rose-600 mt-6">
                    With love, always. 💕
                  </p>

                </div>
              )}

            </div>

          </div>
        )}
      </div>
    </main>
  );
}