import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'motion/react';
import imgLimeOrbit from '../assets/lime-orbit.svg';
import imgForestOrbitMask from '../assets/forest-orbit-mask.svg';
import imgForestOrbit from '../assets/forest-orbit.svg';

const COHORT_DURATION_S = 12;

type FloatingCardProps = {
  nodeId: string;
  name: string;
  yOffset: number;
  className: string;
  children: ReactNode;
};

function FloatingStatusCard({ nodeId, name, yOffset, className, children }: FloatingCardProps) {
  const dir = yOffset >= 0 ? 1 : -1;
  return (
    <motion.div
      data-node-id={nodeId}
      data-name={name}
      className={`absolute flex flex-col gap-[5px] items-start rounded-[12px] p-[18px] text-[#062f65] shadow-lg ${className}`}
      style={
        {
          transformOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
          '--motion-design-transform': 'initial',
          '--motion-design-transform-inverse': 'initial',
          '--motion-layout-transform': 'translate(0px)',
        } as CSSProperties
      }
      transformTemplate={(_, generated) =>
        `var(--motion-layout-transform, translate(0px)) ${generated === 'none' ? '' : generated}`
      }
      initial={{ y: 0, rotateX: 0, rotateY: 0, rotateZ: 0, z: 0 }}
      animate={{
        y: [0, yOffset, -yOffset * 0.4, 0],
        rotateX: [dir * 4, -dir * 7, dir * 5, dir * 4],
        rotateY: [-dir * 8, dir * 10, -dir * 5, -dir * 8],
        rotateZ: [-dir * 1.5, dir * 1.8, -dir * 1, -dir * 1.5],
        z: [0, 28, 12, 0],
      }}
      whileHover={{ scale: 1.06, z: 48, rotateX: 0, rotateY: 0 }}
      transition={{
        duration: 8,
        times: [0, 0.35, 0.7, 1],
        ease: 'easeInOut',
        repeat: Infinity,
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroScene() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: -ny * 10, y: nx * 12 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      className="relative h-[440px] w-full max-w-[620px] shrink-0 [perspective:1400px] sm:h-[550px]"
      data-node-id="1:184"
      data-name="Amara — 3D art scene"
    >
      <motion.div
        className="absolute left-0 top-0 h-[500px] w-full max-w-[620px]"
        data-node-id="1:185"
        data-name="Orbit sculpture — 3D motion"
        style={
          {
            transformOrigin: '0 0',
            '--motion-design-transform': 'initial',
            '--motion-design-transform-inverse': 'initial',
            '--motion-layout-transform': 'translate(0px)',
          } as CSSProperties
        }
        transformTemplate={({ z = '0px', rotateX = '0deg', rotateY = '0deg' }) =>
          `var(--motion-layout-transform, translate(0px)) var(--motion-design-transform-inverse, matrix(1, 0, 0, 1, 0, 0)) translate(0px, calc(var(--motion-translate-y, 0) * 1px)) var(--motion-design-transform, matrix(1, 0, 0, 1, 0, 0)) translate(50%, 50%) translateZ(${z}) rotateX(${rotateX}) rotateY(${rotateY}) translate(-50%, -50%)`
        }
        initial={{ '--motion-translate-y': 0, rotateX: 6, rotateY: -9, z: '0px' }}
        animate={{
          '--motion-translate-y': [0, 12, 20, 12, 0, 0],
          rotateX: [6, 2, -4, 2, 6],
          rotateY: [-9, 7, -9],
          z: ['0px', '12px', '24px', '12px', '0px'],
        }}
        transition={{
          '--motion-translate-y': {
            duration: COHORT_DURATION_S,
            times: [0, 0.1667, 0.3333, 0.5, 0.6667, 1],
            ease: ['easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
            repeat: Infinity,
          },
          rotateX: {
            duration: COHORT_DURATION_S,
            times: [0, 0.25, 0.5, 0.75, 1],
            ease: 'easeInOut',
            repeat: Infinity,
          },
          rotateY: {
            duration: COHORT_DURATION_S,
            times: [0, 0.5, 1],
            ease: 'easeInOut',
            repeat: Infinity,
          },
          z: {
            duration: COHORT_DURATION_S,
            times: [0, 0.25, 0.5, 0.75, 1],
            ease: 'easeInOut',
            repeat: Infinity,
          },
        }}
      >
        <div
          className="absolute left-1/2 top-[-20px] size-[420px] -translate-x-1/2 sm:left-[20px] sm:size-[582.4px] sm:translate-x-0"
          data-node-id="1:186"
          data-name="Sculpture / Solve orbit"
        >
          <div className="relative size-full overflow-clip" data-node-id="I1:186;1:1022">
            <div className="absolute inset-[17.85%_24.43%_23.24%_22.56%]" data-node-id="I1:186;1:1023">
              <div className="absolute inset-[-9%_-11.61%_-10.45%_-11.62%]">
                <img alt="" className="block size-full max-w-none" src={imgLimeOrbit} />
              </div>
            </div>
            <div className="absolute inset-[12.5%_12.5%_14.42%_12.5%]" data-node-id="I1:186;1:1028">
              <div
                className="absolute inset-[24.7%_19.47%_24.73%_19.99%]"
                data-node-id="I1:186;1:1033"
                style={{
                  maskImage: `url("${imgForestOrbitMask}")`,
                  WebkitMaskImage: `url("${imgForestOrbitMask}")`,
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: '-43.628px -71.076px',
                  WebkitMaskPosition: '-43.628px -71.076px',
                  maskSize: '436.8px 425.6px',
                  WebkitMaskSize: '436.8px 425.6px',
                }}
              >
                <div className="absolute inset-[-9.31%_-9.85%_-11.8%_-9.85%]">
                  <img alt="" className="block size-full max-w-none" src={imgForestOrbit} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <FloatingStatusCard
        nodeId="1:187"
        name="Amara status / handled"
        yOffset={-8}
        className="left-0 top-[290px] w-[205px] border border-[#dde5ef] bg-white leading-[1.45] sm:left-[10px] sm:top-[346px] sm:w-[220px]"
      >
        <p className="text-[14px] font-bold whitespace-pre-wrap" data-node-id="1:188">
          {'✓  Follow-up handled'}
        </p>
        <p className="text-[12px] font-normal" data-node-id="1:189">
          Amara has the next step covered.
        </p>
      </FloatingStatusCard>

      <FloatingStatusCard
        nodeId="1:190"
        name="Amara status / approval"
        yOffset={8}
        className="right-0 top-[16px] w-[225px] border border-[#dde5ef] bg-white leading-[1.45] sm:left-[352px] sm:right-auto sm:top-[34px] sm:w-[244px]"
      >
        <p className="text-[14px] font-bold" data-node-id="1:191">
          Your approval, when it matters
        </p>
        <p className="text-[12px] font-normal" data-node-id="1:192">
          Review the details. Make the call.
        </p>
      </FloatingStatusCard>

      <FloatingStatusCard
        nodeId="1:193"
        name="Amara status / next step"
        yOffset={-6}
        className="right-0 top-[330px] w-[235px] border border-[#2563eb]/40 bg-gradient-to-br from-[#041e42] to-[#1d4ed8] text-white shadow-[0_16px_36px_-10px_rgba(29,78,216,0.5)] sm:left-[330px] sm:right-auto sm:top-[400px] sm:w-[258px]"
      >
        <p className="text-[14px] font-bold leading-[1.45] text-white" data-node-id="1:194">
          Ready for your review
        </p>
        <div className="text-[12px] font-normal leading-[1.45] text-[#bfdbfe]" data-node-id="1:195">
          <p>Approve it, or point Amara</p>
          <p>in a new direction.</p>
        </div>
      </FloatingStatusCard>
    </motion.div>
  );
}
