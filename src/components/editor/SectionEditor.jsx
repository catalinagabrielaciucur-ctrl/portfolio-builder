import { useState } from 'react'
import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material'
import Add from '@mui/icons-material/Add'
import ArrowUpward from '@mui/icons-material/ArrowUpward'
import ArrowDownward from '@mui/icons-material/ArrowDownward'
import EditOutlined from '@mui/icons-material/EditOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { itemShapes } from '../../data/defaultPortfolio.js'
import { sectionConfig } from '../../data/sectionConfig.js'
import { createId } from '../../utils/files.js'
import EmptyState from '../EmptyState.jsx'
import ConfirmDialog from '../ConfirmDialog.jsx'
import ItemDialog from './ItemDialog.jsx'

function SectionEditor({ section }) {
  const { portfolio, dispatch } = usePortfolio()
  const config = sectionConfig[section]
  const items = portfolio[section]

  // null = dialog inchis; altfel elementul editat (fara id cand e unul nou)
  const [editing, setEditing] = useState(null)
  const [toDelete, setToDelete] = useState(null)

  function saveItem(values) {
    if (editing.id) {
      dispatch({ type: 'UPDATE_ITEM', section, item: { ...values, id: editing.id } })
    } else {
      dispatch({ type: 'ADD_ITEM', section, item: { ...values, id: createId() } })
    }
    setEditing(null)
  }

  function confirmDelete() {
    dispatch({ type: 'DELETE_ITEM', section, id: toDelete.id })
    setToDelete(null)
  }

  function moveItem(id, direction) {
    dispatch({ type: 'MOVE_ITEM', section, id, direction })
  }

  const addButton = (
    <Button variant="contained" startIcon={<Add />} onClick={() => setEditing({ ...itemShapes[section] })}>
      Adaugă {config.itemName}
    </Button>
  )

  return (
    <Box>
      {items.length === 0 ? (
        <EmptyState text={config.emptyText} action={addButton} />
      ) : (
        <>
          <Stack spacing="12px" component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {items.map((item, index) => {
              const primary = config.getPrimary(item)
              return (
                <Paper component="li" key={item.id} variant="outlined" sx={{ p: '12px 16px' }}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing="8px" sx={{ alignItems: { sm: 'center' } }}>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" component="p">
                        {primary}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {config.getSecondary(item)}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing="4px" sx={{ flexShrink: 0 }}>
                      <IconButton
                        size="small"
                        aria-label={`Mută ${primary} mai sus`}
                        disabled={index === 0}
                        onClick={() => moveItem(item.id, -1)}
                      >
                        <ArrowUpward fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        aria-label={`Mută ${primary} mai jos`}
                        disabled={index === items.length - 1}
                        onClick={() => moveItem(item.id, 1)}
                      >
                        <ArrowDownward fontSize="small" />
                      </IconButton>
                      <IconButton size="small" aria-label={`Editează ${primary}`} onClick={() => setEditing(item)}>
                        <EditOutlined fontSize="small" />
                      </IconButton>
                      <IconButton size="small" aria-label={`Șterge ${primary}`} onClick={() => setToDelete(item)}>
                        <DeleteOutlined fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Paper>
              )
            })}
          </Stack>
          <Box sx={{ mt: '16px' }}>{addButton}</Box>
        </>
      )}

      {editing && (
        <ItemDialog
          key={editing.id ?? 'new'}
          open
          title={editing.id ? `Editează ${config.itemName}` : `Adaugă ${config.itemName}`}
          fields={config.fields}
          initialValues={editing}
          validate={config.validate}
          onSave={saveItem}
          onClose={() => setEditing(null)}
        />
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Ștergi elementul?"
        text={toDelete ? `„${config.getPrimary(toDelete)}” va fi șters din portofoliu.` : ''}
        confirmLabel="Șterge"
        danger
        onConfirm={confirmDelete}
        onClose={() => setToDelete(null)}
      />
    </Box>
  )
}

export default SectionEditor
