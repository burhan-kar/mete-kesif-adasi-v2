// Küçük ekranlarda bile doğru nesne görünsün.
const art={
  sail:'<path fill="#ff674b" d="M6 45H58L48 56H16Z"/><path d="M29 5V45"/><path fill="#fff" d="M33 8Q54 21 55 39H33Z"/><path fill="#38bfd4" d="M24 15 9 39H24Z"/>',
  anchor:'<circle cx="32" cy="12" r="7"/><path stroke-width="6" d="M32 20V55M21 26H43M8 37Q32 74 56 37"/><path fill="#25a5c6" d="M5 46V32L18 37ZM59 46V32L46 37Z"/>',
  ring:'<circle cx="32" cy="32" r="26" fill="#ef5648"/><path stroke="#fff" stroke-width="11" d="M32 8V22M32 42V56M8 32H22M42 32H56"/><circle cx="32" cy="32" r="12" fill="#6bdbea"/>',
  castle:'<path fill="#b394ee" d="M6 56V21H20V32H44V21H58V56Z"/><path fill="#ff6968" d="M3 21 13 6 23 21ZM41 21 51 6 61 21Z"/><path fill="#ffe291" d="M24 56V46A8 8 0 0 1 40 46V56Z"/>',
  beacon:'<path fill="#ffe370" stroke="none" d="M2 11 62 24V11L2 24Z"/><path fill="#fff" d="M17 57 25 23H39L47 57Z"/><path fill="#ee5043" d="M20 45 22 35H42L44 45Z"/><path fill="#ffc83e" d="M23 12H41V24H23Z"/><path fill="#ed5247" d="M18 12 32 3 46 12Z"/><path d="M15 57H49M19 24H45"/>',
  clock:'<path fill="#ffcb67" d="M17 56V17H47V56Z"/><path fill="#3ba391" d="M12 17 32 4 52 17Z"/><circle fill="#fff" cx="32" cy="32" r="12"/><path d="M32 25V32L39 36M11 57H53"/>'
};
export function bayIcon(key){
 return art[key]?'<svg aria-hidden="true" width="42" height="42" viewBox="0 0 64 64" fill="none" stroke="#332951" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+art[key]+'</svg>':key;
}
