const API_BASE = import.meta.env.VITE_API_BASE_URL;
const NOTIFY_BASE = import.meta.env.VITE_NOTIFICATION_BASE_URL;
export const ENDPOINTS = {
    books: `${API_BASE}/books`,

    getPageContent: (bookId: number, pageNumber: number, useBookmark: boolean) =>
        `${API_BASE}/documentnode?bookId=${bookId}&pageNumber=${pageNumber}&useBookmark=${useBookmark}`,
    translation: (value: string, context: string) =>
        `${API_BASE}/translation?value=${encodeURIComponent(value)}&context=${encodeURIComponent(context)}`,
    sentenceTranslation: (text: string) =>
        `${API_BASE}/translation/sentence-translation?value=${encodeURIComponent(text)}`,
    register: () =>
        `${API_BASE}/auth/register`,
    login: () =>
        `${API_BASE}/auth/login`,
    getUserBooks: () =>
        `${API_BASE}/book`,
    getUserInfo: () =>
        `${API_BASE}/User/GetUserInfo`,
    logout: () => `${API_BASE}/auth/logout`,
    googleAuth: (
        mode: "login" | "register",
        profile?: {
            name: string;
            primaryLanguage: string;
            learningLanguage: string;
        }
    ) => {
        const params = new URLSearchParams({ mode });
        if (profile) {
            params.set("name", profile.name);
            params.set("primaryLanguage", profile.primaryLanguage);
            params.set("learningLanguage", profile.learningLanguage);
        }
        return `${API_BASE}/auth/google?${params.toString()}`;
    },
    uploadBook: () =>
        `${API_BASE}/book/`,
    connectNotifications: () =>
        `${NOTIFY_BASE}/api/notifications/stream/`,
    deleteBook: (id: number) =>
        `${API_BASE}/book?bookId=${id}`,
    AddExistingToLearning: () =>
        `${API_BASE}/Learning`,
    AddNewToLearning: () =>
        `${API_BASE}/Learning/AddNewToLearning`,
    getLearningDataGenerationStatus: (correlationId: string) =>
        `${API_BASE}/Learning/GetLearningDataGenerationStatus?correlationValue=${encodeURIComponent(correlationId)}`,
    getUserVocabulary: (pageNumber: number, pageSize: number) =>
        `${API_BASE}/Learning?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    getWordLearningDetails: (learningId: number) =>
        `${API_BASE}/Learning/learning-word?learningId=${learningId}`,
    getLearningModeWord: (index: number) =>
        `${API_BASE}/Learning/learning-mode?index=${index}`,
    exportUserVocabulary: () =>
        `${API_BASE}/Learning/export`,
    importUserVocabulary: () =>
        `${API_BASE}/Learning/import`,
    deleteLearningWord: (learningId: number) =>
        `${API_BASE}/Learning/${learningId}`,

};
