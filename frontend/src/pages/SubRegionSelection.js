import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/WizardLayout';
import { ProgressBar } from '../components/ProgressBar';
import { MapPin } from 'lucide-react';

export default function SubRegionSelection() {
  const navigate = useNavigate();
  const [subregions, setSubregions] = useState([]);
  const [bodyPartName, setBodyPartName] = useState('');
  const [selectedSubregion, setSelectedSubregion] = useState(null);

  useEffect(() => {
    const storedSubregions = sessionStorage.getItem('subregions');
    const storedBodyPartName = sessionStorage.getItem('bodyPartName');
    
    if (!storedSubregions) {
      navigate('/body-part');
      return;
    }
    
    setSubregions(JSON.parse(storedSubregions));
    setBodyPartName(storedBodyPartName);
  }, [navigate]);

  const handleSelect = (subregion) => {
    setSelectedSubregion(subregion);
    sessionStorage.setItem('subregion', subregion);
    setTimeout(() => navigate('/lesion-characteristics'), 300);
  };

  return (
    <WizardLayout
      contextImage="https://images.unsplash.com/photo-1679496124845-ac6957c8bffd?crop=entropy&cs=srgb&fm=jpg&q=85"
      contextTitle="Specific Location"
      contextDescription="Pinpoint the exact area where you notice the skin condition. This helps narrow down possible causes."
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <ProgressBar currentStep={2} totalSteps={4} />
          <h2 className="font-outfit text-3xl font-bold text-sage tracking-tight">
            Which part of your {bodyPartName?.toLowerCase()}?
          </h2>
          <p className="font-manrope text-stone">
            Step 2 of 4: Select the specific region
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subregions.map((region) => (
            <button
              key={region}
              data-testid={`subregion-${region.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => handleSelect(region)}
              className={`bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-4 ${
                selectedSubregion === region ? 'ring-2 ring-sage shadow-md' : ''
              }`}
            >
              <MapPin className="w-6 h-6 text-sage flex-shrink-0" strokeWidth={1.5} />
              <span className="font-manrope font-medium text-sage text-left">{region}</span>
            </button>
          ))}
        </div>

        <button
          data-testid="back-btn"
          onClick={() => navigate('/body-part')}
          className="w-full bg-white border border-sage/20 text-sage px-6 py-3 rounded-full font-manrope hover:bg-bone transition-colors"
        >
          Back
        </button>
      </div>
    </WizardLayout>
  );
}
