import { Brand } from "../Header";
import { Link } from "react-router-dom";

export const GameHeader = (props) => {
  return (
    <header className="flex justify-between items-center shadow-md ">
      <Brand />
      <h1 className="text-[50px] font-bold pr-4 text-slate-700 italic font-poppins">
        {props.gameTitle}
      </h1>
    </header>
  );
};

export const GmaeBody = () => {
  return (
    <main className="flex justify-center items-center flex-col m-8">
      <section className="flex justify-start items-center flex-col">
        <h2 className="text-xl font-bold">Choose Your Game Mode</h2>
        <p className="font-light text-center">
          Select a game to start playing with a friend
        </p>
      </section>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-100 min-h-screen">
        <div class="bg-gradient-to-b from-blue-600 to-blue-400 text-white rounded-xl p-6 shadow-lg">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold flex items-center gap-2">
              <i class="fa-solid fa-link"></i> Word Chain Duel
            </h2>
            <span class="bg-purple-600 text-xs px-3 py-1 rounded-full">
              2 Players
            </span>
          </div>
          <p class="text-sm mb-4">
            Take turns typing words where each word must start with the last
            letter of the previous word.
          </p>
          <ul class="text-sm space-y-1 mb-6">
            <li>✅ Chain words by matching letters</li>
            <li>✅ No repeated words allowed</li>
            <li>✅ First player unable to continue loses</li>
          </ul>
          <Link to="/word-chain">
            <button class="w-full bg-blue-700 hover:bg-blue-800 text-white py-2 rounded-lg font-medium transition">
              Start Game
            </button>
          </Link>
        </div>

        <div class="bg-gradient-to-b from-purple-700 to-purple-500 text-white rounded-xl p-6 shadow-lg">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold flex items-center gap-2">
              <i class="fa-solid fa-text-height"></i> Longest Word
            </h2>
            <span class="bg-purple-600 text-xs px-3 py-1 rounded-full">
              2 Players
            </span>
          </div>
          <p class="text-sm mb-4">
            Each player must type a word longer than the previous one. Keep
            escalating to win!
          </p>
          <ul class="text-sm space-y-1 mb-6">
            <li>✅ Each word must be longer</li>
            <li>✅ No repeated words allowed</li>
            <li>✅ Test your vocabulary limits</li>
          </ul>
          <button class="w-full bg-purple-700 hover:bg-purple-800 text-white py-2 rounded-lg font-medium transition">
            Start Game
          </button>
        </div>

        <div class="bg-gray-200 text-gray-600 rounded-xl p-6 shadow-md">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold flex items-center gap-2">
              <i class="fa-solid fa-th-large"></i> Synonym Battle
            </h2>
            <span class="text-xs px-3 py-1 rounded-full bg-gray-300">
              Coming Soon
            </span>
          </div>
          <p class="text-sm mb-4">
            Each new word must be a synonym of the last one. Keep the meaning
            chain alive!
          </p>
          <ul class="text-sm space-y-1 mb-6">
            <li>🔒 Expand your vocabulary</li>
            <li>🔒 Challenge your similar skills</li>
          </ul>
          <div class="text-center text-sm font-semibold text-gray-500">
            Coming Soon
          </div>
        </div>

        <div class="bg-gray-200 text-gray-600 rounded-xl p-6 shadow-md">
          <div class="flex items-center justify-between mb-2">
            <h2 class="text-xl font-bold flex items-center gap-2">
              <i class="fa-solid fa-th-large"></i> Category Challenge
            </h2>
            <span class="text-xs px-3 py-1 rounded-full bg-gray-300">
              Coming Soon
            </span>
          </div>
          <p class="text-sm mb-4">
            Type words belonging to a specific category. Test your knowledge!
          </p>
          <ul class="text-sm space-y-1 mb-6">
            <li>🔒 Match specific categories</li>
            <li>🔒 Test your memory</li>
            <li>🔒 Multiple category options</li>
          </ul>
          <div class="text-center text-sm font-semibold text-gray-500">
            Coming Soon
          </div>
        </div>
      </div>
      <div class="w-[100%] mx-auto bg-white rounded-xl shadow-md p-6 text-gray-700 space-y-4 m-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-bold flex items-center gap-2">
            <i class="fa-solid fa-bolt text-gray-500"></i> Rapid Fire Duel
          </h2>
          <span class="text-sm text-gray-500 font-medium">Coming Soon</span>
        </div>

        <p class="text-sm">
          Race against the clock! Each player has just{" "}
          <strong>5 seconds</strong> to type their word. Speed is everything!
        </p>

        <ul class="text-sm space-y-2">
          <li class="flex items-center gap-2">
            <i class="fa-regular fa-clock text-gray-500"></i>
            5-second countdown timer
          </li>
          <li class="flex items-center gap-2">
            <i class="fa-solid fa-fire text-gray-500"></i>
            High-pressure gameplay
          </li>
          <li class="flex items-center gap-2">
            <i class="fa-solid fa-keyboard text-gray-500"></i>
            Think and type fast!
          </li>
        </ul>

        <div class="text-center text-sm font-semibold text-gray-500 mt-4">
          Coming Soon
        </div>
      </div>
    </main>
  );
};

export const GameFooter = () => {
  return (
    <footer className="h-16 text-center bg-white shadow-md text-grey-500 p-4">
      <span>
        Pass-and-play mode • Two players on one device • More game modes coming
        soon!
      </span>
    </footer>
  );
};
