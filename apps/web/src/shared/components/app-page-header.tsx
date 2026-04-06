type AppPageHeaderProps = {
  title: string;
  description: string;
};

export function AppPageHeader({
  title,
  description,
}: AppPageHeaderProps) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}