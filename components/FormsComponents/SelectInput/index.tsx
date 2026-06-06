import React from 'react'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../ui/select';
import { Field, FieldGroup } from '../../ui/field';
import { Button } from '../../ui/button';
import { XIcon } from 'lucide-react';
import ISelectInputData from '@/interfaces/Data/ISelectInputData';
type SelectProps = {
  options: Array<ISelectInputData>
  label: string,
  placeholder: string,
}
const SelectInput = ({ options, placeholder, label }: SelectProps) => {
  return (
    <FieldGroup className='w-full mb-2 flex flex-row gap-1'>
      <Field className='w-10/12'>
        <Select>
          <SelectTrigger className=" bg-white rounded-xl p-2">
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
        <Button variant="ghost" className='bg-white rounded-xl p-0'>
          <XIcon />
        </Button>
      </Field>
    </FieldGroup>
  )
}

export default SelectInput
