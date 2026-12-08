import { Box, Typography } from '@mui/material'
import { fadeUp } from '../../theme/animations.js'

function PreviewSection({ title, isEmpty, emptyText, delay = 0, children }) {
  return (
    <Box
      component="section"
      sx={{
        mb: '40px',
        '&:last-of-type': { mb: '0px' },
        animation: `${fadeUp} 500ms ease-out backwards`,
        animationDelay: `${delay}ms`,
      }}
    >
      <Typography
        variant="overline"
        component="h3"
        color="primary"
        sx={{ display: 'block', fontWeight: 700, mb: '16px' }}
      >
        {title}
      </Typography>
      {isEmpty ? (
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
          {emptyText}
        </Typography>
      ) : (
        children
      )}
    </Box>
  )
}

export default PreviewSection
