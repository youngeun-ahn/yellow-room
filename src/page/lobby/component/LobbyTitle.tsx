import { Box, Typography } from '@mui/material'

function LobbyTitle () {
  return (
    <Box>
      <Typography sx={{ fontFamily: 'Roboto', fontSize: '2.8rem', lineHeight: 1.5 }}>
        Yellow
      </Typography>
      <Typography sx={{ fontFamily: 'Roboto', fontSize: '4.8rem', lineHeight: 1 }}>
        Room
      </Typography>
    </Box>
  )
}

export default LobbyTitle
