type Props = {
  name: string;
  description?: string;
  image: string;
};

const Class = ({ name, description, image }: Props) => (
  <li className="w-[min(82vw,420px)] flex-none overflow-hidden rounded-lg bg-white">
    <img className="aspect-video w-full object-cover" alt="" src={image} />
    <div className="p-5">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="mt-2 text-sm">{description}</p>
    </div>
  </li>
);

export default Class;
