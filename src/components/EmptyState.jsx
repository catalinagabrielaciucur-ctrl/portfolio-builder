import { Box, Typography } from '@mui/material'
import InboxOutlined from '@mui/icons-material/InboxOutlined'

function EmptyState({ title, text, action, icon }) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: '32px',
        px: '16px',
        border: '1px dashed',
        borderColor: 'divider',
        borderRadius: '8px',
        color: 'text.secondary',
      }}
    >
      <Box sx={{ fontSize: '40px', lineHeight: '40px', mb: '8px' }}>
        {icon ?? <InboxOutlined fontSize="inherit" />}
      </Box>
      {title && (
        <Typography variant="h6" component="p" color="text.primary">
          {title}
        </Typography>
      )}
      <Typography variant="body2">{text}</Typography>
      {action && <Box sx={{ mt: '16px' }}>{action}</Box>}
    </Box>
  )
}

export default EmptyState
