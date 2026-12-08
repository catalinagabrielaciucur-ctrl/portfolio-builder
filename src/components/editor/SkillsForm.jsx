import { useState } from 'react'
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Stack,
  TextField,
} from '@mui/material'
import Add from '@mui/icons-material/Add'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { skillLevels } from '../../data/defaultPortfolio.js'
import { validateSkill } from '../../utils/validation.js'
import { createId } from '../../utils/files.js'
import EmptyState from '../EmptyState.jsx'

function SkillsForm() {
  const { portfolio, dispatch } = usePortfolio()
  const { skills } = portfolio
  const [name, setName] = useState('')
  const [level, setLevel] = useState(3)
  const [error, setError] = useState('')

  function addSkill(event) {
    event.preventDefault()
    const message = validateSkill(name, skills)
    if (message) {
      setError(message)
      return
    }
    dispatch({ type: 'ADD_ITEM', section: 'skills', item: { id: createId(), name: name.trim(), level } })
    setName('')
    setLevel(3)
    setError('')
  }

  function changeLevel(skill, newLevel) {
    dispatch({ type: 'UPDATE_ITEM', section: 'skills', item: { ...skill, level: newLevel } })
  }

  return (
    <Box>
      <Stack
        component="form"
        noValidate
        onSubmit={addSkill}
        direction={{ xs: 'column', sm: 'row' }}
        spacing="12px"
        sx={{ mb: '16px', alignItems: { sm: 'flex-start' } }}
      >
        <TextField
          label="Abilitate nouă"
          value={name}
          onChange={event => {
            setName(event.target.value)
            if (error) setError('')
          }}
          error={Boolean(error)}
          helperText={error || ' '}
        />
        <TextField
          select
          label="Nivel"
          value={level}
          onChange={event => setLevel(Number(event.target.value))}
          sx={{ width: { sm: '180px' }, flexShrink: 0 }}
        >
          {skillLevels.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <Button type="submit" variant="contained" startIcon={<Add />} sx={{ height: '40px', flexShrink: 0 }}>
          Adaugă
        </Button>
      </Stack>

      {skills.length === 0 ? (
        <EmptyState text="Nu ai adăugat încă nicio abilitate. Scrie una mai sus și apasă Adaugă." />
      ) : (
        <Paper variant="outlined">
          <List disablePadding>
            {skills.map((skill, index) => (
              <ListItem key={skill.id} divider={index < skills.length - 1} sx={{ gap: '12px', flexWrap: 'wrap' }}>
                <ListItemText primary={skill.name} sx={{ minWidth: '120px' }} />
                <TextField
                  select
                  label="Nivel"
                  value={skill.level}
                  onChange={event => changeLevel(skill, Number(event.target.value))}
                  sx={{ width: '160px' }}
                  slotProps={{ htmlInput: { 'aria-label': `Nivel pentru ${skill.name}` } }}
                >
                  {skillLevels.map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
                <IconButton
                  aria-label={`Șterge ${skill.name}`}
                  onClick={() => dispatch({ type: 'DELETE_ITEM', section: 'skills', id: skill.id })}
                >
                  <DeleteOutlined />
                </IconButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  )
}

export default SkillsForm
