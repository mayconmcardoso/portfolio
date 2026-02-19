import Image from 'next/image';

export default function Img() {
  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <Image 
        src="/me.png" 
        alt="Hero Image"
        width={250}      
        height={250} 
        priority 
      />
    </div>
  );
}