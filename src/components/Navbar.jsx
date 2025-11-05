
import { AppBar, Avatar, Badge, Box, Menu, MenuItem, styled, Toolbar, Typography } from '@mui/material'
import React, { useState } from 'react'
import { InputBase } from '@mui/material';
import PetsIcon from '@mui/icons-material/Pets';
import MailIcon from '@mui/icons-material/Mail';
import { NotificationAdd } from '@mui/icons-material';
const StyledToolbar = styled(Toolbar)({
    display: "flex",
    justifyContent: "space-between"
})

const Search = styled("div")(({ theme }) => ({
    backgroundColor: "white",
    padding: "0 10px",
    borderRadius: "4px",
    width: "40%"
}))
const Icons = styled(Box)(({ theme }) => ({
    gap: "20px",
    alignItems: "center",
    [theme.breakpoints.up('sm')]: {
        display: "flex"
    },
    [theme.breakpoints.down('sm')]: {
        display: "none"
    },
}))

const UserBox = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    alignItems: "center",
    [theme.breakpoints.up('sm')]: {
        display: "none"
    }
}))

const Navbar = () => {
    const [open, setOpen] = useState(false)
    return (
        <AppBar position='static' >
            <StyledToolbar >
                <Typography variant='h6' sx={{
                    display: {
                        xs: "none",
                        sm: "block"
                    }
                }}>SOME DEV</Typography>
                <PetsIcon sx={{
                    display: {
                        xs: "block",
                        sm: "none"

                    }
                }} />
                <Search
                > <InputBase placeholder='Searching here.'></InputBase></Search>
                <Icons>
                    <Badge badgeContent={10} color="error">
                        <MailIcon />
                    </Badge>
                    <Badge badgeContent={6} color="error">
                        <NotificationAdd />
                    </Badge>
                    <Avatar src='images/img2.jpg' sx={{ width: "30px", height: "30px" }} onClick={e => setOpen(true)}></Avatar>
                </Icons>
                <UserBox onClick={e => setOpen(true)}>
                    <Avatar src='images/img2.jpg' sx={{ width: "30px", height: "30px" }}></Avatar>
                    <Typography variant='span'>John</Typography>
                </UserBox>
            </StyledToolbar>
            <Menu
                id="demo-positioned-menu"
                aria-labelledby="demo-positioned-button"
                open={open}
                onClose={e => setOpen(false)}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
            >
                <MenuItem>Profile</MenuItem>
                <MenuItem>My account</MenuItem>
                <MenuItem>Logout</MenuItem>
            </Menu>
        </AppBar >
    )
}

export default Navbar