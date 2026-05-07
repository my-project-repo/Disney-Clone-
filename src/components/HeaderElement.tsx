import type { IconType } from 'react-icons';

type HeaderElementProps = {
  name: string;
  icon: IconType;
}

const HeaderElement = ({ name, icon:Icon}: HeaderElementProps) => {
  return (
    <div className='text-white flex items-center gap-3 font-semibold relative cursor-pointer group'>
        <Icon className='text-2xl md:text-base'/>
        <h2 className=''>{name}</h2>
        <span className="absolute left-[40%] md:left-[55%] right-[50%] -translate-x-1/2 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-[90%]"></span>
    </div>
  );
}

export default HeaderElement;