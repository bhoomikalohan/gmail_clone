import React from 'react'
import './Mail.css'
import { Icon } from '@mui/material'
import { MoveToInbox, WatchLater } from '@mui/icons-material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ErrorIcon from '@mui/icons-material/Error';  
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LabelImportantIcon from '@mui/icons-material/LabelImportant';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {IconButton} from '@mui/material';
import {useNavigate } from 'react-router-dom';
import './Mail.css';
import UnfoldIcon from '@mui/icons-material/UnfoldMore';
import PrintIcon from '@mui/icons-material/Print';  
import ExitToAppIcon from '@mui/icons-material/ExitToApp';


function Mail() {
  const history = useNavigate();
  return (
    <div className='mail'>
      <div className='mail__tools'>
        <div className='mail__toolsLeft'>
          <IconButton onClick={()=>history("/")}>
          <ArrowBackIcon />
          </IconButton>
          <IconButton>
            <MoveToInbox />
          </IconButton>
          <IconButton>
            <ErrorIcon />
          </IconButton>
          <IconButton>
            <DeleteIcon />
          </IconButton>
          <IconButton>
            <EmailIcon />
          </IconButton>
          <IconButton>
            <WatchLater/>
          </IconButton>
          <IconButton>
            <CheckCircleIcon />   
          </IconButton>
          <IconButton>
            <LabelImportantIcon />
          </IconButton>
          <IconButton>
            <MoreVertIcon />
          </IconButton>



        </div>
        <div className='mail__toolsRight'>
          <IconButton>
            <UnfoldIcon />
          </IconButton>
          <IconButton>
            <PrintIcon />
          </IconButton>
          <IconButton>
            <ExitToAppIcon />
          </IconButton>

        </div>
      </div>
      <div className='mail__body'>
        <div className='mail__bodyHeader'>
          <h2>Subject</h2>
          <LabelImportantIcon className='mail__important' />
          <p>Title</p>
          <p className='mail__time'>10pm</p>
        </div>
        <div className='mail__message'>
          <p>This is a message</p>
        </div>
      </div>
    </div>
  )
}

export default Mail
