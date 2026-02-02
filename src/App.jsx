import AppContent from "./components/AppContent";
import QuizProvider from "./contexts/QuizContext/QuizProvider";

export default function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}
