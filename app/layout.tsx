import "./globals.css";

export const metadata = {
  title: "Plombier à Poitiers | Dépannage urgence 24h/24",
  description:
    "Plombier à Poitiers disponible 24h/24. Dépannage rapide : fuite, canalisation bouchée, chauffe-eau. Intervention en moins de 30 minutes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}