import { Avatar, Box, Chip, Stack, Typography } from '@mui/material'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import PhoneOutlined from '@mui/icons-material/PhoneOutlined'
import PlaceOutlined from '@mui/icons-material/PlaceOutlined'
import ArrowOutward from '@mui/icons-material/ArrowOutward'
import { skillLevels } from '../../data/defaultPortfolio.js'
import { formatYears } from '../../data/sectionConfig.js'
import { fadeIn, growX } from '../../theme/animations.js'
import PreviewSection from './PreviewSection.jsx'
import TimelineItem from './TimelineItem.jsx'

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  return parts
    .slice(0, 2)
    .map(part => part.charAt(0).toUpperCase())
    .join('')
}

function ContactItem({ icon, children }) {
  return (
    <Stack direction="row" spacing="6px" sx={{ alignItems: 'center', color: 'text.secondary' }}>
      {icon}
      <Typography variant="body2" component="span">
        {children}
      </Typography>
    </Stack>
  )
}

// compact = true cand e afisat langa editor, unde latimea e mai mica
function PortfolioView({ portfolio, compact = false }) {
  const { profile, experience, projects, education, skills, links } = portfolio
  const padding = compact ? '24px' : { xs: '24px', md: '48px' }

  return (
    <Box
      component="article"
      sx={{
        bgcolor: 'background.paper',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        animation: `${fadeIn} 400ms ease-out both`,
      }}
    >
      <Box sx={{ height: '8px', bgcolor: 'primary.main' }} />

      <Box
        component="header"
        sx={{
          p: padding,
          display: 'flex',
          flexDirection: compact ? 'column' : { xs: 'column', sm: 'row' },
          alignItems: compact ? 'flex-start' : { xs: 'flex-start', sm: 'center' },
          gap: compact ? '20px' : '32px',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Avatar
          variant="rounded"
          src={profile.avatar || undefined}
          alt={profile.fullName ? `Fotografia lui ${profile.fullName}` : ''}
          sx={{
            width: compact ? '96px' : '128px',
            height: compact ? '96px' : '128px',
            borderRadius: '24px',
            fontSize: compact ? '32px' : '44px',
            fontWeight: 700,
            bgcolor: 'primary.main',
            color: '#ffffff',
            flexShrink: 0,
          }}
        >
          {getInitials(profile.fullName)}
        </Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h1"
            component="h2"
            sx={{
              fontSize: compact ? '28px' : { xs: '32px', md: '44px' },
              lineHeight: compact ? '34px' : { xs: '38px', md: '52px' },
              letterSpacing: '-0.5px',
              wordBreak: 'break-word',
            }}
          >
            {profile.fullName || 'Numele tău'}
          </Typography>
          <Typography variant="h5" component="p" color="primary" sx={{ mt: '4px', mb: '16px' }}>
            {profile.headline || 'Titlul tău profesional'}
          </Typography>

          <Stack direction="row" spacing="20px" useFlexGap sx={{ flexWrap: 'wrap' }}>
            {profile.email && (
              <ContactItem icon={<EmailOutlined fontSize="small" />}>
                <Box component="a" href={`mailto:${profile.email}`} sx={{ color: 'inherit', wordBreak: 'break-all' }}>
                  {profile.email}
                </Box>
              </ContactItem>
            )}
            {profile.phone && <ContactItem icon={<PhoneOutlined fontSize="small" />}>{profile.phone}</ContactItem>}
            {profile.location && <ContactItem icon={<PlaceOutlined fontSize="small" />}>{profile.location}</ContactItem>}
          </Stack>
        </Box>
      </Box>

      <Box
        sx={{
          p: padding,
          display: 'grid',
          gridTemplateColumns: compact ? '1fr' : { xs: '1fr', md: '240px minmax(0, 1fr)' },
          gap: compact ? '40px' : { xs: '40px', md: '56px' },
        }}
      >
        <Box sx={{ gridColumn: compact ? 'auto' : { md: '2' }, gridRow: compact ? 'auto' : { md: '1' }, minWidth: 0 }}>
          <PreviewSection title="Despre mine" isEmpty={!profile.about.trim()} emptyText="Scrie câteva rânduri despre tine.">
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line', fontSize: '17px', lineHeight: '28px' }}>
              {profile.about}
            </Typography>
          </PreviewSection>

          <PreviewSection title="Experiență" delay={80} isEmpty={experience.length === 0} emptyText="Nicio experiență adăugată.">
            {experience.map((item, index) => (
              <TimelineItem
                key={item.id}
                period={formatYears(item)}
                title={item.role}
                subtitle={item.company}
                description={item.description}
                isLast={index === experience.length - 1}
              />
            ))}
          </PreviewSection>

          <PreviewSection title="Proiecte" delay={160} isEmpty={projects.length === 0} emptyText="Niciun proiect adăugat.">
            <Box sx={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : { xs: '1fr', lg: '1fr 1fr' }, gap: '16px' }}>
              {projects.map(project => {
                const technologies = project.technologies
                  .split(',')
                  .map(tech => tech.trim())
                  .filter(Boolean)
                return (
                  <Box
                    key={project.id}
                    sx={{
                      p: '20px',
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      transition: 'transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                        boxShadow: '0px 12px 24px rgba(0, 0, 0, 0.08)',
                      },
                    }}
                  >
                    <Typography variant="h6" component="h4">
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                      {project.description}
                    </Typography>
                    {technologies.length > 0 && (
                      <Stack direction="row" spacing="6px" useFlexGap sx={{ flexWrap: 'wrap' }}>
                        {technologies.map(tech => (
                          <Chip key={tech} label={tech} size="small" sx={{ borderRadius: '6px', fontWeight: 500 }} />
                        ))}
                      </Stack>
                    )}
                    {project.url && (
                      <Box
                        component="a"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: 'primary.main',
                          fontWeight: 600,
                          fontSize: '14px',
                          textDecoration: 'none',
                          '&:hover': { textDecoration: 'underline' },
                        }}
                      >
                        Vezi proiectul <ArrowOutward sx={{ fontSize: '16px' }} />
                      </Box>
                    )}
                  </Box>
                )
              })}
            </Box>
          </PreviewSection>

          <PreviewSection title="Educație" delay={240} isEmpty={education.length === 0} emptyText="Nicio etapă de studii adăugată.">
            {education.map((item, index) => (
              <TimelineItem
                key={item.id}
                period={formatYears(item)}
                title={item.degree}
                subtitle={item.school}
                description={item.description}
                isLast={index === education.length - 1}
              />
            ))}
          </PreviewSection>
        </Box>

        <Box component="aside" sx={{ gridColumn: compact ? 'auto' : { md: '1' }, gridRow: compact ? 'auto' : { md: '1' } }}>
          <PreviewSection title="Abilități" delay={120} isEmpty={skills.length === 0} emptyText="Nicio abilitate adăugată.">
            <Stack spacing="14px">
              {skills.map((skill, index) => {
                const levelLabel = skillLevels.find(level => level.value === skill.level)?.label
                return (
                  <Box key={skill.id}>
                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: '6px' }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {skill.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {levelLabel}
                      </Typography>
                    </Stack>
                    <Box
                      role="meter"
                      aria-label={skill.name}
                      aria-valuemin={1}
                      aria-valuemax={5}
                      aria-valuenow={skill.level}
                      aria-valuetext={levelLabel}
                      sx={{ height: '6px', borderRadius: '3px', bgcolor: 'action.hover', overflow: 'hidden' }}
                    >
                      <Box
                        sx={{
                          // bara are latimea completa si e scalata dupa nivel (1-5)
                          '--level': skill.level / 5,
                          height: '6px',
                          borderRadius: '3px',
                          bgcolor: 'primary.main',
                          transformOrigin: 'left',
                          transform: 'scaleX(var(--level))',
                          transition: 'transform 300ms ease',
                          animation: `${growX} 700ms ease-out both`,
                          animationDelay: `${200 + index * 60}ms`,
                        }}
                      />
                    </Box>
                  </Box>
                )
              })}
            </Stack>
          </PreviewSection>

          <PreviewSection title="Linkuri" delay={200} isEmpty={links.length === 0} emptyText="Niciun link adăugat.">
            <Stack spacing="8px">
              {links.map(link => (
                <Box
                  key={link.id}
                  component="a"
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: '14px',
                    py: '10px',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '10px',
                    color: 'text.primary',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '14px',
                    transition: 'border-color 200ms ease, color 200ms ease',
                    '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                  }}
                >
                  {link.label}
                  <ArrowOutward sx={{ fontSize: '16px' }} />
                </Box>
              ))}
            </Stack>
          </PreviewSection>
        </Box>
      </Box>
    </Box>
  )
}

export default PortfolioView
