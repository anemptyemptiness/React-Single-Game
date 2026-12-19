import "../../styles/Players.css";
import playerPersonImg from "../../assets/player_person.jpg";
import playerRobotImg from "../../assets/player_robot.jpg";

export function Player(props) {
  return (
    <>
      <div className="flex flex-col text-center">
        <p className="mb-3">{props.isPerson ? "Player" : "Robot"}</p>
        <img
          src={props.isPerson ? playerPersonImg : playerRobotImg}
          alt="player_picture"
        />
      </div>
    </>
  );
}
