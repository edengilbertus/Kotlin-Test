/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import OnboardingScreen from './components/OnboardingScreen';
import HomeScreen from './components/HomeScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'onboarding' | 'home'>('onboarding');

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 font-sans text-gray-900">
      {/* Mobile device mockup container */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden border-[8px] border-white ring-1 ring-gray-200">
        <AnimatePresence mode="wait">
          {currentScreen === 'onboarding' ? (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <OnboardingScreen onNext={() => setCurrentScreen('home')} />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <HomeScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
