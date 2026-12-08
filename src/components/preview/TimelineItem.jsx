import { Box, Typography } from '@mui/material'

function TimelineItem({ period, title, subtitle, description, isLast }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '12px minmax(0, 1fr)', gap: '20px' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box
          sx={{
            width: '12px',
            height: '12px',
            mt: '6px',
            borderRadius: '6px',
            bgcolor: 'primary.main',
            boxShadow: theme => `0px 0px 0px 4px ${theme.palette.action.selected}`,
          }}
        />
        {!isLast && <Box sx={{ width: '2px', flexGrow: 1, mt: '8px', bgcolor: 'divider' }} />}
      </Box>

      <Box sx={{ pb: isLast ? '0px' : '28px' }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          {period}
        </Typography>
        <Typography variant="h6" component="h4">
          {title}
        </Typography>
        <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
          {subtitle}
        </Typography>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: '8px' }}>
            {description}
          </Typography>
        )}
      </Box>
    </Box>
  )
}

export default TimelineItem
