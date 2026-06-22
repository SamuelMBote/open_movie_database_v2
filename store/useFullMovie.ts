import FullMovie from "@/classes/FullMovie";
import { create } from "zustand";


type ActionParameters = {
  setMovieData: (object: FullMovie | null) => void
  setActiveMovie: (value: boolean) => void

}

type UseFullMovieState = {
  active_full_movie: boolean,
  movie: FullMovie | null
} & ActionParameters

const useFullMovie = create<UseFullMovieState>((set) => ({
  movie: null,
  active_full_movie: false,

  setMovieData: (movie) => set({ movie }),
  setActiveMovie: (value) => set({ active_full_movie: value })
}));

export default useFullMovie;
