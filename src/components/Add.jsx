import React, { useState } from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Avatar, Box, Button, ButtonGroup, Fab, Modal, Stack, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import styled from '@emotion/styled';
import { DateRange, EmojiEmotions, Image, Person, PersonAdd } from '@mui/icons-material';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';

const StyledModal = styled(Modal)({
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
})
const UserBox = styled(Box)({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px"
})

const Add = () => {
    const [open, setOpen] = useState(false)
    return (
        <>
            <Tooltip title="Delete" sx={{
                position: "fixed", bottom: 80, left: {
                    sm: 100,
                    xs: "calc(50% - 25px)"
                }
            }} onClick={(e) => setOpen(true)}>
                <Fab color="primary" aria-label="add">
                    <AddIcon />
                </Fab>
            </Tooltip>
            <StyledModal
                open={open}
                onClose={(e) => setOpen(false)}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box width={400} p={3} borderRadius={5} bgcolor={"background.default"} color={"text.primary"} >
                    <Typography variant='h6' color='gray' textAlign={"center"}>Create Post</Typography>
                    <UserBox>
                        <Avatar src='../images/img1.jpg' sx={{ width: "30px", height: "30px" }}></Avatar>
                        <Typography variant='span' fontWeight={500}>John Doe</Typography>
                    </UserBox>
                    <TextField
                        id="standard-multiline-static"
                        placeholder="What' s on your Mind John.."
                        multiline
                        rows={3}
                        variant="standard"
                        sx={{ width: "100%" }}
                    />
                    <Stack direction="row" spacing={1} mt={2} mb={3}>
                        <EmojiEmotions color='primary' />
                        <VideoCameraFrontIcon color='secondary' />
                        <Image color='success' />
                        <PersonAdd color='error' />
                    </Stack>
                    <ButtonGroup variant="contained" aria-label="Basic button group" fullWidth>
                        <Button>Post</Button>
                        <Button sx={{ width: "100px" }}><DateRange /></Button>
                    </ButtonGroup>
                </Box>
            </StyledModal >
        </>
    )
}

export default Add