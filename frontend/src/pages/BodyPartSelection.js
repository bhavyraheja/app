import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/WizardLayout';
import { ProgressBar } from '../components/ProgressBar';
import { Hand, User, Footprints, Locate, Move } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BODY_PART_ICONS = {
  hand: Hand,
  face: User,
  foot: Footprints,
  leg: Move,
  arm: Move,
  torso: Locate,
};

export default function BodyPartSelection() {
  const navigate = useNavigate();
  const [bodyParts, setBodyParts] = useState([]);
  const [selectedPart, setSelectedPart] = useState(null);

  useEffect(() => {
    fetchBodyParts();
  }, []);

  const fetchBodyParts = async () => {
    try {
      const response = await axios.get(`${API}/body-parts`);
      setBodyParts(response.data);
    } catch (error) {
      console.error('Error fetching body parts:', error);
    }
  };

  const handleSelect = (part) => {
    setSelectedPart(part);
    // Store in session storage
    sessionStorage.setItem('bodyPart', part.id);
    sessionStorage.setItem('bodyPartName', part.name);
    sessionStorage.setItem('subregions', JSON.stringify(part.subregions));
    // Navigate to next step
    setTimeout(() => navigate('/subregion'), 300);
  };

  return (
    <WizardLayout
      contextImage="https://images.unsplash.com/photo-1547930684-0827d6426281?crop=entropy&cs=srgb&fm=jpg&q=85"
      contextTitle="Body Part Selection"
      contextDescription="Select the area of your body where you're experiencing the skin condition. This helps us provide more accurate information."
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <ProgressBar currentStep={1} totalSteps={4} />
          <h2 className="font-outfit text-3xl font-bold text-sage tracking-tight">
            Where is your concern?
          </h2>
          <p className="font-manrope text-stone">
            Step 1 of 4: Choose the affected body part
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {bodyParts.map((part) => {
            const Icon = BODY_PART_ICONS[part.id] || Locate;
            return (
              <button
                key={part.id}
                data-testid={`body-part-${part.id}`}
                onClick={() => handleSelect(part)}
                className={`bg-white rounded-2xl border border-black/5 p-6 hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 flex flex-col items-center gap-3 ${
                  selectedPart?.id === part.id ? 'ring-2 ring-sage shadow-md' : ''
                }`}
              >
                <Icon className="w-10 h-10 text-sage" strokeWidth={1.5} />
                <span className="font-manrope font-medium text-sage">{part.name}</span>
              </button>
            );
          })}
        </div>

        <button
          data-testid="back-to-home-btn"
          onClick={() => navigate('/')}
          className="w-full bg-white border border-sage/20 text-sage px-6 py-3 rounded-full font-manrope hover:bg-bone transition-colors"
        >
          Back to Home
        </button>
      </div>
    </WizardLayout>
  );
}
