import { Link } from "react-router-dom";

export const Header = (props) => {
  return (
    <header className="flex justify-between items-center shadow-md px-4 ">
      <Link to="/word-game" className="flex justify-center text-xl px-4">
        <i className="fa-solid fa-arrow-left pt-1 font-bold"></i>
        <p className="pl-4">Home</p>
      </Link>
      <h1 className="text-[30px] font-bold pr-4 text-blue-700 italic font-poppins">
        {props.gameTitle}
      </h1>
    </header>
  );
};

export const GameRules = (props) => {
  return (
    <div className="max-w-[80%] mx-auto bg-white rounded-lg shadow-sm p-6 border border-gray-200 text-gray-700 m-4">
      <div className="flex items-center gap-2 mb-3">
        <i className="fa-solid fa-info-circle text-blue-500"></i>
        <h2 className="text-lg font-semibold">Game Rules</h2>
      </div>

      <ul className="text-sm pl-6 list-disc space-y-2">
        <li>{props.rule1}</li>
        <li>{props.rule2}</li>
        <li>{props.rule3}</li>
      </ul>
    </div>
  );
};

export const GameField = ({wordInput,setWordInput,submitWord,alert,lastWord}) => {
  return (
    <div className="max-w-[80%] m-4 mx-auto bg-white border border-gray-200 rounded-xl p-6 shadow-md space-y-4 text-gray-700">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold">
            1
          </div>
          <div>
            <p className="text-xs text-gray-500">Current Turn</p>
            <p className="text-lg font-semibold text-blue-900">Player 1</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Words Played</p>
          <p className="text-lg font-semibold text-blue-900">0</p>
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600">Last word ended with:</p>
        <p className="text-xl font-semibold text-gray-700">{lastWord || "-"}</p>
        <p className="text-xs text-gray-400 mt-1">Start with any word!</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-blue-900 mb-1">
          Enter your word
        </label>
        <input
          type="text"
          placeholder="Type a word..."
          value={wordInput}
          onChange={(e) => setWordInput(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"

        />
      </div>

      <div className="space-y-2">
        <button onClick={submitWord} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition">
          Submit Word
        </button>
        <button className="w-full bg-gray-100 hover:bg-purple-400 text-gray-800 font-semibold py-2 rounded-md transition">
          Can't Continue - Give Up
        </button>
      </div>

      <p className="text-sm text-red-500 text-center font-medium">{alert}</p>
    </div>
  );
};

export const WordHistory = (props) => {
  return (
    <div className="max-w-[80%] m-4 mx-auto bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-gray-700">
      <div className="flex items-center gap-2 mb-4">
        <i className="fa-solid fa-clock text-blue-500"></i>
        <h2 className="text-lg font-semibold text-blue-900">Word History</h2>
      </div>

      <div className="flex flex-col items-center justify-center text-center space-y-2">
        <i className="fa-regular fa-comment text-gray-400 text-3xl"></i>
        <p className="text-sm text-gray-400">{props.lastWord || "No words yet. Start the game!"}</p>
      </div>
    </div>
  );
};
