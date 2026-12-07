const sections = ['experience', 'projects', 'education', 'skills', 'links']

export function isPortfolioEmpty(portfolio) {
  const hasProfile = Object.values(portfolio.profile).some(value => value.trim() !== '')
  const hasItems = sections.some(section => portfolio[section].length > 0)
  return !hasProfile && !hasItems
}

// Procent orientativ: cate parti importante din portofoliu sunt completate
export function getCompletion(portfolio) {
  const { profile } = portfolio
  const checks = [
    profile.fullName.trim(),
    profile.headline.trim(),
    profile.email.trim(),
    profile.about.trim(),
    profile.avatar,
    ...sections.map(section => portfolio[section].length > 0),
  ]
  const done = checks.filter(Boolean).length
  return Math.round((done / checks.length) * 100)
}
