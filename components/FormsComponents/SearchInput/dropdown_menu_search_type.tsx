import { SearchFormType } from "@/components/MainPanel/AsideNavSearch"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { InputGroupButton } from "@/components/ui/input-group"
import isESearchType from "@/functions/isESearchType"
import useSearchStore from "@/store/useSearchStore"
import search_types from "@/utils/search_types"
import { ChevronDownIcon } from "lucide-react"
import { Control, Controller } from "react-hook-form"

type DropdownMenuSearchTypeProps = {
  name: keyof SearchFormType,
  control: Control<SearchFormType>
}
const DropdownMenuSearchType = ({ name, control }: DropdownMenuSearchTypeProps) => {
  const searchType = useSearchStore((state) => state.searchType)

  return <Controller name={name} control={control} render={({ field, }) => (
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <InputGroupButton className="pr-1.5! text-xs rounded-2xl bg-transparent border-none outline-none hover:border-none hover:outline-none">
          {searchType.text || 'Search In...'} <ChevronDownIcon className="size-3" />
        </InputGroupButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="[--radius:0.95rem] rounded-xl">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Type of Search</DropdownMenuLabel>

          <DropdownMenuRadioGroup
            value={field.value ?? ''}
            onValueChange={(value) => {
              if (isESearchType(value)) {
                field.onChange(value)
              }
            }}
          >
            {search_types.map((item) => {
              return <DropdownMenuRadioItem value={item.value} key={item.value}>
                {item.text}
              </DropdownMenuRadioItem>
            })}

          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>)} />

}

export default DropdownMenuSearchType
