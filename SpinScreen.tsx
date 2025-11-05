import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import Button from '../common/Button.tsx';

const SPIN_COST = 100;
const segments = [
  { value: 50, label: '50' },
  { value: 500, label: '500' },
  { value: 75, label: '75' },
  { value: 750, label: '750' },
  { value: 100, label: '100' },
  { value: 1000, label: '1000' },
  { value: 150, label: '150' },
  { value: 0, label: 'Try Again' },
];
const segmentAngle = 360 / segments.length;

const SpinScreen: React.FC = () => {
  const context = useContext(AppContext);
  const { user, setUser } = context!;
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  const handleSpin = () => {
    if (isSpinning || !user || user.coins < SPIN_COST) {
      // Button is disabled and a message is shown below, no need to do anything here.
      return;
    }
    setIsSpinning(true);
    setResult(null);
    setUser(prev => (prev ? { ...prev, coins: prev.coins - SPIN_COST } : null));

    // Determine winning segment
    const randomChance = Math.random();
    let winningSegment;

    if (randomChance < 0.90) {
      // 90% chance to win 50 coins.
      winningSegment = segments.find(s => s.value === 50);
      // Fallback in case the 50 coin segment isn't found for some reason
      if (!winningSegment) winningSegment = segments[0]; 
    } else {
      // 10% chance for a random "big" prize (between 500 and 1000).
      const bigPrizes = segments.filter(s => s.value >= 500 && s.value <= 1000);
      if (bigPrizes.length > 0) {
        winningSegment = bigPrizes[Math.floor(Math.random() * bigPrizes.length)];
      } else {
        // Fallback if no big prizes are defined.
        winningSegment = segments[1]; 
      }
    }

    const targetSegmentIndex = segments.indexOf(winningSegment);
    const randomSpins = Math.floor(Math.random() * 5) + 5;
    const targetAngle = targetSegmentIndex * segmentAngle;
    
    // This calculation makes sure the wheel lands on the correct segment.
    const finalRotation = (randomSpins * 360) + targetAngle - (rotation % 360);

    setRotation(rotation + finalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      if (winningSegment.value > 0) {
        setResult(`You won ${winningSegment.value} coins!`);
        setUser(prev =>
          prev
            ? {
                ...prev,
                coins: prev.coins + winningSegment.value,
                totalEarned: prev.totalEarned + winningSegment.value,
              }
            : null
        );
      } else {
        setResult('Better luck next time!');
      }
    }, 5000); // Corresponds to the animation duration
  };

  return (
    <div className="flex flex-col items-center justify-center text-center h-full space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Spin & Earn</h1>
        <p className="text-slate-600">Test your luck to win big rewards!</p>
      </header>

      <div className="relative w-80 h-80 md:w-96 md:h-96">
        <div 
            className="absolute top-1/2 left-1/2 w-4 h-4 -mt-2 -ml-2 rounded-full bg-yellow-500 shadow-lg z-20"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'translateY(-150px) rotate(180deg)' }}
        ></div>
        <div
          className="w-full h-full rounded-full border-8 border-yellow-500 shadow-2xl transition-transform duration-[5000ms] ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {segments.map((segment, index) => (
            <div
              key={index}
              className="absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-center"
              style={{
                transform: `rotate(${index * segmentAngle}deg)`,
                clipPath: `polygon(0 0, 100% 0, 100% 100%)`,
              }}
            >
              <div
                className={`w-full h-full ${index % 2 === 0 ? 'bg-blue-100' : 'bg-yellow-100'} flex items-center justify-center origin-bottom-right`}
                style={{ transform: `rotate(${segmentAngle / 2}deg) skewY(-${90-segmentAngle}deg)` }}
              >
                <span className="text-slate-800 font-bold text-lg" style={{ transform: `skewY(${90-segmentAngle}deg) rotate(-${segmentAngle / 2}deg)` }}>{segment.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="w-full max-w-sm">
        <Button onClick={handleSpin} disabled={isSpinning || !user || user.coins < SPIN_COST}>
          Spin for {SPIN_COST} Coins
        </Button>
        {result && <p className="mt-4 text-lg font-semibold text-slate-900 animate-pulse">{result}</p>}
        {user && user.coins < SPIN_COST && !isSpinning && <p className="mt-2 text-sm text-red-500">Not enough coins!</p>}
      </div>
    </div>
  );
};

export default SpinScreen;