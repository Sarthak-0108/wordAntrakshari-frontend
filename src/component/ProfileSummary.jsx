import userImg from "../assets/user.jpg";

export const ProfileSummary = () => {
  return (
    <div class="flex md:flex-row flex-col items-center rounded-xl-md p-6 max-w-[100%] mx-2">
      <img
        src={userImg}
        alt="user image"
        class="w-24 h-24 rounded-lg object-cover mr-6"
      />

      <div class="flex-1">
        <h2 class="text-blue-600 text-xl font-bold text-center md:text-left">
          Sarthak Kumar
        </h2>
        <p class="text-gray-500 text-sm mb-2 text-center md:text-left">
          Bonus booster 24lv
        </p>

        <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div class="bg-blue-600 h-2 rounded-full w-[85%]"></div>
        </div>

        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <i class="fa-solid fa-clipboard text-blue-600 text-lg mb-1"></i>
            <p class="text-gray-800 font-semibold">27</p>
            <p class="text-gray-500 text-sm">Quiz Passed</p>
          </div>
          <div>
            <i class="fa-solid fa-clock text-blue-600 text-lg mb-1"></i>
            <p class="text-gray-800 font-semibold">27min</p>
            <p class="text-gray-500 text-sm">Fastest Time</p>
          </div>
          <div>
            <i class="fa-solid fa-check-circle text-blue-600 text-lg mb-1"></i>
            <p class="text-gray-800 font-semibold">200</p>
            <p class="text-gray-500 text-sm">Correct Answers</p>
          </div>
        </div>
      </div>
    </div>
  );
};
