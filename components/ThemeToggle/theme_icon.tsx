import ETheme from "@/enums/ETheme"
import { Laptop, Moon, Sun } from "lucide-react"

const ThemeIcon = ({ theme }: { theme?: string }): React.JSX.Element => {
  switch (theme) {
    case ETheme.DARK:
      return <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    case ETheme.LIGHT:
      return <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
    case ETheme.SYSTEM:
      return <Laptop className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />

    default:
      return <Laptop className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
  }
}
export default ThemeIcon
