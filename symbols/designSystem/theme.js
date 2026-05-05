export default {
  document: {
    '@light': {
      color: 'foreground',
      background: 'background'
    }
  },
  
  kanbanCard: {
    background: 'card',
    color: 'cardForeground',
    border: '1.5px solid cardBorder', 
    round: 'C',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease',
    '.isHovered': {
      borderColor: 'primary.0.8',
      boxShadow: '0 0 15px -3px hsla(217.2, 91.2%, 59.8%, 0.2), 0 4px 6px -2px hsla(217.2, 91.2%, 59.8%, 0.1)'
    }
  },
  
  kanbanColumn: {
    background: 'hsla(222.2, 84%, 4.9%, 0.5)', // Darker, semi-transparent for depth
    border: '1px solid hsla(217.2, 32.6%, 17.5%, 1)',
    round: 'A'
  },
  
  buttonPrimary: {
    background: 'primary',
    color: 'primaryForeground',
    fontWeight: '500',
    '.isHovered': {
      opacity: '0.9'
    }
  },

  none: {
    color: 'none',
    background: 'none'
  },
  transparent: {
    color: 'currentColor',
    background: 'transparent'
  }
}
