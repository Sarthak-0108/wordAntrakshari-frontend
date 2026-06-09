import userProfileLogo from "../assets/user.jpg";
import achivementIcon1 from "../assets/achivement-icon5.webp";
import achivementIcon2 from "../assets/achivement-icon2.jpg";
import achivementIcon3 from "../assets/achivement-icon3.jpg";

const OnlineUser = ({ name }) => {
  return (
    <div className="user-card rounded-lg overflow-hidden">
      <img
        src={userProfileLogo}
        alt={name}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

const AchivementIcon = ({ path, iconName }) => {
  return (
    <div className="w-[5vw] h-auto  ">
      <img
        src={path}
        alt="achivement-logo"
        className="w-full h-full object-cover object-center"
      />
      <p className="px-2">{iconName}</p>
    </div>
  );
};

const ReminderBox = ({ title, content }) => {
  return (
    <div class="flex items-start gap-4 py-4 border-b">
      <div class="w-6 h-6 bg-blue-600 rounded-sm mt-1"></div>
      <div>
        <h3 class="text-black font-semibold">{title}</h3>
        <p class="text-gray-500 text-sm">{content}</p>
      </div>
    </div>
  );
};

export const StatusPannel = () => {
  return (
    <aside className="hidden lg:flex h-[92vh] w-[18vw] bg-white shadow flex m-2 flex-col">
      <section className="mt-1 p-6">
        <h3 className="font-semibold text-xl text-blue-700">
          Other user online
        </h3>
        <div className="grid grid-cols-3 gap-8 pt-4">
          <OnlineUser name="user" />
          <OnlineUser name="user" />
          <OnlineUser name="user" />
          <OnlineUser name="user" />
          <OnlineUser name="user" />
          <OnlineUser name="user" />
        </div>
      </section>
      <section className="mt-6">
        <div className="metadata flex justify-between px-4">
          <h2 className="text-blue-700 font-poopins font-medium">
            Achivements
          </h2>
          <p className="text-blue-700 font-poppins">View All</p>
        </div>
        <div className="achivement-icon-cotainer flex justify-evenly py-2">
          <AchivementIcon path={achivementIcon1} iconName="level 5" />
          <AchivementIcon path={achivementIcon2} iconName="level 10" />
          <AchivementIcon path={achivementIcon3} iconName="level 15" />
        </div>
      </section>
      <section class="max-w-md mx-auto bg-white rounded-lg p-6 mt-4">
        <h2 class="text-blue-600 text-2xl font-semibold mb-4">Reminders</h2>

        <ReminderBox title="Controll Your Account" content="Due Today" />
        <ReminderBox title="Clear Desk Policy" content="Due Next Week" />
      </section>
    </aside>
  );
};
