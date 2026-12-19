export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', primary: true, path: '/services' },
  { label: 'Case Studies', primary: true, path: '/case-studies' },
  { label: 'Resources', path: '/resources' },
  { label: 'Creative Library', path: '/resources/meta-creative-library' },
  { label: 'Blogs', primary: true, path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

// Shown in the desktop header bar; everything else lives in the menu.
export const primaryNavigation = navigation.filter((item) => item.primary)
