import { keyframes } from '@mui/material/styles'

export const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
`

export const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`

export const growX = keyframes`
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(var(--level, 1));
  }
`
