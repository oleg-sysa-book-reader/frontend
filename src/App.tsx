import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import MainPage from "./components/main/MainPage";
import Dashboard from "./components/dashboard/Dashboard";
import BooksPage from "./components/book/BooksPage";
import ProfilePage from "./components/profile/Profile";
import WordsPage from "./components/learning/WordsPage";
import WordDetailsPage from "./components/learning/WordDetailsPage";
import ContentContainer from "./components/content/ContentContainer/ContentContainer";
import GlobalLoadingProvider from "./components/loading/GlobalLoadingProvider";

function App() {
  return (
    <GlobalLoadingProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<MainPage />} />

          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<BooksPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="words" element={<WordsPage />} />
            <Route path="words/:learningId" element={<WordDetailsPage />} />
            <Route path="learning-mode" element={<WordDetailsPage learningMode />} />
          </Route>
          <Route
            path="/books/:bookId"
            element={<ContentContainer />}
          />
        </Route>
      </Routes>
    </GlobalLoadingProvider>
  );
}

export default App;