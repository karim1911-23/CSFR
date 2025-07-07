import { Avatar } from '@mui/material';
import { deepOrange } from '@mui/material/colors';
import React from 'react'

export default function Header() {
  return (
    <div>
      <Avatar style={{width:"35px",height:"35px",marginTop:"10px",marginRight:"10px"}} sx={{ bgcolor: deepOrange[500] }}>N</Avatar>;
    </div>
  );
}
