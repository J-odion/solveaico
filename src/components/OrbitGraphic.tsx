import imgLimeOrbit from '../assets/lime-orbit.svg';
import imgForestOrbitMask from '../assets/forest-orbit-mask.svg';
import imgForestOrbit from '../assets/forest-orbit.svg';

type OrbitGraphicProps = {
  className?: string;
  maskSize?: string;
  maskPosition?: string;
};

export function OrbitGraphic({
  className = 'size-full',
  maskSize = '75% 73.08%',
  maskPosition = '-7.49% -12.2%',
}: OrbitGraphicProps) {
  return (
    <div className={`relative overflow-clip ${className}`}>
      <div className="absolute inset-[17.85%_24.43%_23.24%_22.56%]">
        <div className="absolute inset-[-9%_-11.61%_-10.45%_-11.62%]">
          <img alt="" className="block size-full max-w-none" src={imgLimeOrbit} />
        </div>
      </div>
      <div className="absolute inset-[12.5%_12.5%_14.42%_12.5%]">
        <div
          className="absolute inset-[24.7%_19.47%_24.73%_19.99%]"
          style={{
            maskImage: `url("${imgForestOrbitMask}")`,
            WebkitMaskImage: `url("${imgForestOrbitMask}")`,
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition,
            WebkitMaskPosition: maskPosition,
            maskSize,
            WebkitMaskSize: maskSize,
          }}
        >
          <div className="absolute inset-[-9.31%_-9.85%_-11.8%_-9.85%]">
            <img alt="" className="block size-full max-w-none" src={imgForestOrbit} />
          </div>
        </div>
      </div>
    </div>
  );
}
