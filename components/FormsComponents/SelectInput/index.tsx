import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../ui/select';
import { Field, FieldGroup } from '../../ui/field';
import { Button } from '../../ui/button';
import { XIcon } from 'lucide-react';
import ISelectInputData from '@/interfaces/Data/ISelectInputData';
import { Control, Controller } from 'react-hook-form';
import { SearchFormType } from '@/components/MainPanel/AsideNavSearch';

type SelectProps = {
  options: Array<ISelectInputData>
  label: string,
  placeholder: string,
  name: keyof SearchFormType,
  control: Control<SearchFormType>
}
const SelectInput = ({ name, control, options, placeholder, label }: SelectProps) => {
  return (

    <Controller name={name} control={control} render={({ field }) => (

      <FieldGroup className='w-full mb-2 flex flex-row gap-1'>
        <Field className='w-10/12'><Select

          name={field.name}
          value={String(field.value) ?? ''}
          onValueChange={field.onChange}
        >
          <SelectTrigger className=" bg-white rounded-xl p-2 dark:text-black">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent position='popper'>
            <SelectGroup >
              <SelectLabel>{label}</SelectLabel>
              {options.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.description}</SelectItem>)}
            </SelectGroup>
          </SelectContent>
        </Select>
        </Field>
        <Field className='w-2/12'>
          <Button onClick={() => field.onChange(null)} variant="ghost" className='bg-gold-200 hover:bg-gold-100 text-ocean-400 dark:bg-gold-200 dark:hover:bg-gold-100 dark:text-ocean-400 rounded-xl p-0 cursor-pointer pointer-events-auto'>
            <XIcon />
          </Button>
        </Field>
      </FieldGroup>

    )} />



  )
}

export default SelectInput
