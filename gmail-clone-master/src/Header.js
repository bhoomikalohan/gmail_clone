import React from 'react'
import './Header.css'
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import logo1 from './logo1.png'
import SearchIcon from '@mui/icons-material/Search';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import AppsIcon from '@mui/icons-material/Apps';
import NotificationIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
// import Avatar from '@mui/material/Avatar';



function Header() {
  return (
    <div className="header">
        <div className="header__left"> 
        <IconButton>
            <MenuIcon />
        </IconButton>
        <img src={logo1}></img>

        </div>
        <div className="header__middle">   
        <SearchIcon />
        <input placeholder="Search mail" type="text" />
        <ArrowDropDownIcon className="header__inputCaret" />
        </div>


        <div className="header__right">
        <IconButton>
            <AppsIcon />
        </IconButton>
        <IconButton>
            <NotificationIcon />
        </IconButton>
        <PersonIcon />
        </div>




        
      
    </div>
  )
}
export default Header
