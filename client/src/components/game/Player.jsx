import playerPersonImg from "../../assets/player_person.jpg";
import playerRobotImg from "../../assets/player_robot.jpg";

export function Player({ isPerson }) {
  return (
    <>
      <div className="flex flex-col text-center items-center">
        <p
          className="mb-4 text-[24px] font-bold"
          style={{
            color: isPerson ? "#38D5FF" : "#FFB020",
          }}
        >
          {isPerson ? "Ты" : "Компьютер"}
        </p>
        <img
          className="w-full max-w-[320px] rounded-3xl border"
          style={{
            boxShadow: isPerson
              ? "0 0 40px rgba(56, 213, 255, 0.2)"
              : "0 0 40px rgba(255, 176, 32, 0.2)",
            borderColor: isPerson ? "#245184" : "#805522",
          }}
          src={isPerson ? playerPersonImg : playerRobotImg}
          alt="player_picture"
        />
      </div>
    </>
  );
}
