interface AvatarProps {
  firstName: string | null | undefined;
  lastName: string | null | undefined;
}

const Avatar: React.FC<AvatarProps> = ({ firstName, lastName }) => {
  return (
    <div className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white font-bold rounded-full text-sm md:w-10 md:h-10 md:text-base mr-2">
      {getAndCapitalizeFirstLetter(firstName) +
        getAndCapitalizeFirstLetter(lastName)}
    </div>
  );
};

export default Avatar;

const getAndCapitalizeFirstLetter = (str: string | null | undefined) => {
  if (!str || str.length === 0) return "A";
  return str.charAt(0).toLocaleUpperCase();
};
