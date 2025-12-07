import * as React from 'react';

import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export default function Date() {
  const [value, setValue] = React.useState(null);
  console.log(value)

  return (
    <>
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer components={['DatePicker']}>
        <DatePicker value={value} onChange={(x) => setValue(x)} />
      </DemoContainer>
    </LocalizationProvider>
    
    <h1>
        {value ? "Selected Date is "+ (value.$d.getMonth()+1) +"/" + value.$d.getDate() + "/"+  value.$d.getFullYear() : "" }
    </h1>
    </>
  );
}