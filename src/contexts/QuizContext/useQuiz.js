import { useContext } from "react";
import { QuizContext } from "./QuizContext";

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("QuizContext was used outside the CitiesProvider");
  }
  return context;
}
