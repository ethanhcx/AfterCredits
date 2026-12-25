import { createContext, useContext } from "react";

export const FilmsContext = createContext(null);

export function useFilms() {
    const context = useContext(FilmsContext)
    if(!context) {
        throw new Error("useFilms must be used inside a FilmsProvider")
    }
    return context;
}
