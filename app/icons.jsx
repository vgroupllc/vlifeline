const paths = {
  ArrowDown: <><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></>,
  ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  ArrowUpRight: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  Heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  Mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  MapPin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  Menu: <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>,
  Play: <path d="m8 5 12 7-12 7z"/>,
  Sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z"/><path d="m5 2 .8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z"/></>
};

function Icon({ name, size = 24, strokeWidth = 2, fill = 'none', ...props }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export const ArrowDown = props => <Icon name="ArrowDown" {...props}/>;
export const ArrowRight = props => <Icon name="ArrowRight" {...props}/>;
export const ArrowUpRight = props => <Icon name="ArrowUpRight" {...props}/>;
export const Heart = props => <Icon name="Heart" {...props}/>;
export const Mail = props => <Icon name="Mail" {...props}/>;
export const MapPin = props => <Icon name="MapPin" {...props}/>;
export const Menu = props => <Icon name="Menu" {...props}/>;
export const Play = props => <Icon name="Play" {...props}/>;
export const Sparkles = props => <Icon name="Sparkles" {...props}/>;
