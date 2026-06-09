import React from 'react'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useSelector } from 'react-redux'

export default function LoadingOverlay() {
  const { isLoading, message } = useSelector((state) => state.loading || {})

  if (!isLoading) return null

  return (
    <Backdrop
      open={true}
      sx={{
        color: '#fff',
        zIndex: (theme) => theme.zIndex.modal + 1300,
        backgroundColor: 'rgba(0,0,0,0.6)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <CircularProgress color="inherit" />
        <Typography variant="h6" sx={{ mt: 2, color: 'white' }}>
          {message}
        </Typography>
      </Box>
    </Backdrop>
  )
}
