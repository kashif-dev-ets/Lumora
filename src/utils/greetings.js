export const getGreeting = (name) => {
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';

  return name ? `${greeting}, ${name}` : greeting;
};
