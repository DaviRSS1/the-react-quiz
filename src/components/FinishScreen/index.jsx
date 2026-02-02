import { useQuiz } from "../../contexts/QuizContext/useQuiz";

function FinishScreen() {
  const { maxPossiblePoints, points, highscore, dispatch } = useQuiz();

  const percent = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percent === 100) emoji = "🥇";
  if (percent >= 80 && percent < 100) emoji = "✨";
  if (percent >= 60 && percent < 80) emoji = "🎉";
  if (percent > 0 && percent < 60) emoji = "💡";
  if (percent === 0) emoji = "😢";

  return (
    <>
      <p className="result">
        <span>{emoji}</span>You Scored <strong>{points}</strong> out of{" "}
        {maxPossiblePoints} ({Math.ceil(percent)}%)
      </p>
      <p className="highscore">Highscore: {highscore} points 🎈</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
