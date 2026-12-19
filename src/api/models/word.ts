export interface Word {
    learningId: number;
    source: string;
    translation: string;
    example: string;
    exampleTranslation: string;
}

export interface UserVocabularyWordDto extends Omit<Word, "learningId"> {
    id: number;
}

export interface WordLearningDetails {
    learningId: number;
    translationId: number;
    userId: number;
    source: string;
    meanings: WordMeaning[];
}

export interface LearningModeResponse {
    count: number;
    model: WordLearningDetails;
}

export interface WordMeaning {
    id: number;
    translationId: number;
    wordTranslation: string;
    partOfSpeech: string | number;
    examples: WordExample[];
    synonyms: WordSynonym[];
}

export interface WordExample {
    id: number;
    wordMeaningId: number;
    source: string;
    translation: string;
}

export interface WordSynonym {
    id: number;
    wordMeaningId: number;
    source: string;
    synonymTranslation: string;
}