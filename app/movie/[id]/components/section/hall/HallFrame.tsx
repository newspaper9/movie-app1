export const HallFrame = (props: { children: React.ReactNode }) => {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
      {props.children}
    </div>
  );
};