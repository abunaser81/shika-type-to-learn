import './globals.css';

export const metadata = {
  title: 'Shika Type to Learn — Free Bangla & English Typing Lessons',
  description: 'Learn touch typing free with beginner, intermediate and advanced Bangla and English lessons, keyboard practice, progress tracking and a leaderboard.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
