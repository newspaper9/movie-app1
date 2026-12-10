// export const StepTitle = (props: StepTitleProps) => {
//   return (
//     <div className="mb-6 flex items-center justify-between gap-4">
//       <div className="mb-6 flex items-center gap-3">
//         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">{props.step}</span>
//         <h2 className="text-2xl font-semibold tracking-tight">{props.title}</h2>
//       </div>
//       {props.detail && <span className="text-sm text-muted-foreground">{props.detail}</span>}
//     </div>
//   );
// };

// StepTitle.tsx
export const StepTitle = (props: StepTitleProps) => {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">{props.step}</span>
        <h2 className="text-xl font-semibold tracking-tight">{props.title}</h2>
      </div>
      {props.detail && <span className="ml-auto text-xs text-muted-foreground">{props.detail}</span>}
    </div>
  );
};
