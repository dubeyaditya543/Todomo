export const EditableDiv = ({text, style, func}: {text: string, style?: string, func: (value: string) => void}) => {
  return (
    <div
      onInput={(e) => func(e.currentTarget.textContent)}
      contentEditable={true}
      suppressContentEditableWarning={true}
      className={`${style} w-full text-slate-400 cursor-text bg-[#1b1d24]/50 border border-slate-800/60 p-2.5 rounded-lg leading-relaxed wrap-break-word whitespace-pre-wrap text-sm outline-none focus:outline-none`}
    >
      {text}
    </div>
  );
};
