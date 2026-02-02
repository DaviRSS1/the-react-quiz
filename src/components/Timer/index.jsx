import { useEffect } from "react";
import { useQuiz } from "../../contexts/QuizContext/useQuiz";

function Timer() {
  const { dispatch, secondsRemaining } = useQuiz();

  const mins = String(Math.floor(secondsRemaining / 60)).padStart(2, "0");
  const seconds = String(secondsRemaining % 60).padStart(2, "0");

  useEffect(
    function () {
      const id = setInterval(() => {
        dispatch({ type: "tick" });
      }, 1000);
      return () => clearInterval(id);
    },
    [dispatch],
  );

  return (
    <div className="timer">
      {mins}:{seconds}
    </div>
  );
}

export default Timer;
