/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {PenColorId} from './data/catalog';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {ProductGrid} from './components/ProductGrid';
import {PersonalizationStudio} from './components/PersonalizationStudio';
import {CraftsmanshipSection} from './components/CraftsmanshipSection';
import {GiftSection} from './components/GiftSection';
import {OrderingProcess} from './components/OrderingProcess';
import {InstagramGallery} from './components/InstagramGallery';
import {FinalCTA} from './components/FinalCTA';
import {Footer} from './components/Footer';
import {OrderModal} from './components/OrderModal';

export default function App() {
  const [customName, setCustomName] = useState('Zehra');
  const [selectedColor, setSelectedColor] = useState<PenColorId>('black-gold');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleSelectForPersonalization = (color: PenColorId) => {
    setSelectedColor(color);
    const section = document.getElementById('personalize');
    if (section) {
      section.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#171515]">
        <Navbar onOpenOrderModal={() => setIsOrderModalOpen(true)} />

        <main className="flex-1">
          <Hero />
          <ProductGrid onSelectForPersonalization={handleSelectForPersonalization} />
          <PersonalizationStudio
            customName={customName}
            selectedColor={selectedColor}
            onChangeName={setCustomName}
            onChangeColor={setSelectedColor}
            onOrderClick={() => setIsOrderModalOpen(true)}
          />
          <CraftsmanshipSection />
          <GiftSection />
          <OrderingProcess />
          <InstagramGallery />
          <FinalCTA onStartOrder={() => setIsOrderModalOpen(true)} />
        </main>

        <Footer />

        <OrderModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          selectedName={customName}
          selectedColor={selectedColor}
          onChangeName={setCustomName}
          onChangeColor={setSelectedColor}
        />
      </div>
    </MotionConfig>
  );
}
