import macbook from "../assets/macbook.webp";
import { Link } from "react-router-dom";

const Game = ({ title, time, imgPath }) => {
  return (
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <div class="relative">
        <Link to="/word-game">
          <img
            src={imgPath}
            alt="Phishing Quiz"
            class="w-full h-40 object-cover"
          />
        </Link>
        <span class="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
          {time}
        </span>
      </div>
      <div class="p-4">
        <h3 class="text-gray-800 font-semibold text-sm">{title}</h3>
      </div>
    </div>
  );
};

export const GameContainer = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 ">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-semibold text-gray-800 px-2">
          Featured Games
        </h2>
        <a href="#" class="text-blue-600 hover:underline text-sm font-medium">
          View All
        </a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Game title="Word Games" time="easy" imgPath={macbook} />
        <Game title="Cricketer Name" time="popular" imgPath={macbook} />
        <Game title="Country Name" time="medium" imgPath={macbook} />
        <Game title="BOllywood Starts Name" time="best" imgPath={macbook} />
        <Game title="General Knowledge facts" time="easy" imgPath={macbook} />
        <Game title="software Development" time="good" imgPath={macbook} />
      </div>
    </section>
  );
};
