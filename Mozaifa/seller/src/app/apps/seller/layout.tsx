export const generateMetadata = async () => {
  return {
    title: "Get Started | Mozaifa Seller Hub",
    description: "Mozaifa Seller Hub",
  };
};
export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
