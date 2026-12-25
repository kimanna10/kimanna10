export default function CreditBlock({ items = "", title = "" }) {
  return (
    <div>
      <h3 className="text-[3vw] md:text-xs uppercase text-white mb-2">
        {title}
      </h3>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-justify">
        {items.map((item, index) => (
          <span
            key={index}
            className="text-[4vw] md:text-[2vw] font-medium uppercase leading-none text-foreground/40 hover:text-white cursor-crosshair"
          >
            {item}
            {index !== items.length - 1 && <span className="ml-2">•</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
