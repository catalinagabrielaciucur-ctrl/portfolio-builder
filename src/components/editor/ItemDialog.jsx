import { useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'

function ItemDialog({ open, title, fields, initialValues, validate, onSave, onClose }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }

    const cleaned = { ...values }
    for (const field of fields) cleaned[field.name] = values[field.name].trim()
    onSave(cleaned)
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="item-dialog-title">
      <form noValidate onSubmit={handleSubmit}>
        <DialogTitle id="item-dialog-title">{title}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '8px 16px', pt: '8px' }}>
            {fields.map((field, index) => (
              <TextField
                key={field.name}
                autoFocus={index === 0}
                name={field.name}
                label={field.label}
                type={field.type ?? 'text'}
                required={field.required}
                multiline={field.multiline}
                minRows={field.multiline ? 3 : undefined}
                value={values[field.name]}
                onChange={handleChange}
                error={Boolean(errors[field.name])}
                helperText={errors[field.name] ?? (field.maxLength ? `${values[field.name].length}/${field.maxLength}` : field.hint ?? ' ')}
                slotProps={{ htmlInput: { maxLength: field.maxLength, inputMode: field.inputMode } }}
                sx={{ gridColumn: field.half ? 'auto' : '1 / -1' }}
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Anulează</Button>
          <Button type="submit" variant="contained">
            Salvează
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default ItemDialog
