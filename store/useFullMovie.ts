import FullMovie from "@/classes/FullMovie";
import { create } from "zustand";

type PublicFullMovie = {
  [K in keyof FullMovie as K extends `_${string}` ? never : K]: FullMovie[K]
}

type ActionParameters = {
  setMovieData: (object: Partial<PublicFullMovie>) => void
  setActiveMovie: (value: boolean) => void

}

type UseFullMovieState = {
  active_full_movie: boolean,
  movie: Partial<PublicFullMovie>
} & ActionParameters

const useFullMovie = create<UseFullMovieState>((set) => ({
  movie: { Actors: "Samuel" },
  active_full_movie: false,
  setMovieData: (object) =>
    set({ movie: { ...object, Actors: object.Actors ?? 'padrao' } }),

  setActiveMovie: (value) => set({ active_full_movie: value })
}));

export default useFullMovie;
