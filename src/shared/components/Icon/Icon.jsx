import iconsUrl from './icons.svg?no-inline';

export default function Icon({ className, width, height, id, ...props }) {
  return (
    <>
      <svg className={className} width={width} height={height} {...props}>
        <use href={`${iconsUrl}#${id}`} />
      </svg>
    </>
  );
}
