export const Navigation = () => {
  return (
    <aside className="hidden md:flex navigation w-[20vw] h-[90vh] flex flex-col justify-between">
      <section className=" poppins-link text-slate-700">
        <ul>
          <li className="py-8 p-8 min-w-[15rem]">
            <a href="/">
              <i className="fa-solid fa-table-columns pr-8 "></i>
              Dashboard
            </a>
          </li>
          <li className="py-8 p-8 min-w-[15rem]">
            <a href="/">
              <i className="fa-solid fa-bell pr-8"></i>Notification
            </a>
          </li>
          <li className="py-8 p-8 min-w-[15rem]">
            <a href="/">
              <i className="fa-solid fa-trophy pr-8"></i>Achievements
            </a>
          </li>
          <li className="py-8 p-8 min-w-[15rem]">
            <a href="/">
              <i className="fa-solid fa-clock-rotate-left pr-8"></i>Game History
            </a>
          </li>
        </ul>
      </section>
      <section className="relative min-w-[16vw] max-w-sm p-6 bg-blue-500 rounded-xl text-white overflow-hidden shadow-lg mx-4">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-20 rounded-full"></div>

        <div className="relative z-10">
          <h2 className="text-xl font-semibold mb-1">Support 24/7</h2>
          <p className="text-sm mb-4">Contact us anytime</p>
          <button className="px-4 py-2 bg-white text-blue-600 font-medium rounded-md hover:bg-blue-100 transition">
            Start
          </button>
        </div>
      </section>
      <div className="logout poppins-link text-blue-700">
        <ul>
          <li className="p-8 min-w-[15rem]">
            <a href="/">
              <i className="fa-solid fa-right-from-bracket pr-8 "></i>logOut
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};
