import { Link } from "react-router-dom";
import userProfileLogo from "../assets/user.jpg";

export const Brand = () => {
  return (
    <section className="flex w-auto h-8 m-2 lg:min-w-[25vw]">
      <Link to="/">
        <div className="logo h-7 w-8 m-1  rounded-[20px] bg-blue-700 text-center poppins text-white">
          WA
        </div>
      </Link>
      <h1 className="hidden md:block ps-2 text-blue-700 d poppins text-2xl">
        word-Antrakshari
      </h1>
    </section>
  );
};

export const Header = () => {
  return (
    <header className="flex justify-between h-[6vh]">
      <Brand />

      <section className="w-[55vw] md:w-[50vw] lg:w-[55vw] mt-2">
        <div className="flex items-center bg-white rounded shadow px-4 py-2 w-full ">
          <i className="fa-solid fa-magnifying-glass text-blue-700 mr-3"></i>

          <input
            type="text"
            placeholder="Search Games"
            className="flex-grow bg-transparent outline-none text-gray-700 placeholder-gray-400"
          />
        </div>
      </section>
      <button className="hidden lg:block bg-[#1935CA] text-white h-10 w-30 rounded ml-2 mt-[6px]">
        Start Game
      </button>
      <section className="profile flex justify-end w-[10vw] relative -left-2">
        <div className="profile-logo overflow-hidden min-h-12 min-w-12 rounded-full border border-purple-600 mt-1">
          <img
            src={userProfileLogo}
            alt="profile_logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="user-name my-2">
          <h1 className="hidden md:block poppins-light lg:text-2xl">Sarthak</h1>
        </div>
      </section>
    </header>
  );
};
