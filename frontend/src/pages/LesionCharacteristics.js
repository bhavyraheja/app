import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/WizardLayout';
import { ProgressBar } from '../components/ProgressBar';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LesionCharacteristics() {
  const navigate = useNavigate();
  const [lesionTypes, setLesionTypes] = useState([]);
  const [lesionCount, setLesionCount] = useState(1);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const bodyPart = sessionStorage.getItem('bodyPart');
    if (!bodyPart) {
      navigate('/body-part');
      return;
    }
    fetchLesionTypes();
  }, [navigate]);

  const fetchLesionTypes = async () => {
    try {
      const response = await axios.get(`${API}/lesion-types`);
      setLesionTypes(response.data);
    } catch (error) {
      console.error('Error fetching lesion types:', error);
    }
  };

  const handleTypeToggle = (typeId) => {
    setSelectedTypes(prev => 
      prev.includes(typeId) 
        ? prev.filter(id => id !== typeId)
        : [...prev, typeId]
    );
  };

  const handleSubmit = async () => {
    if (selectedTypes.length === 0) {
      return;
    }

    setIsSubmitting(true);

    const assessmentData = {
      body_part: sessionStorage.getItem('bodyPart'),
      subregion: sessionStorage.getItem('subregion'),
      lesion_count: lesionCount,
      lesion_types: selectedTypes,
      additional_symptoms: []
    };

    try {
      const response = await axios.post(`${API}/assess`, assessmentData);
      sessionStorage.setItem('assessmentResult', JSON.stringify(response.data));
      navigate('/results');
    } catch (error) {
      console.error('Error submitting assessment:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <WizardLayout
      contextImage="https://images.pexels.com/photos/5659013/pexels-photo-5659013.jpeg"
      contextTitle="Lesion Details"
      contextDescription="Help us understand what you're seeing. Describe the appearance and characteristics of the affected area."
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <ProgressBar currentStep={3} totalSteps={4} />
          <h2 className="font-outfit text-3xl font-bold text-sage tracking-tight">
            Describe what you see
          </h2>
          <p className="font-manrope text-stone">
            Step 3 of 4: Lesion characteristics
          </p>
        </div>

        {/* Lesion Count */}
        <div className="bg-white rounded-2xl border border-black/5 p-6 shadow-sm">
          <label className="block font-manrope font-medium text-sage mb-4">
            How many lesions/spots do you see?
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={lesionCount}
            onChange={(e) => setLesionCount(parseInt(e.target.value))}
            data-testid="lesion-count-slider"
            className="w-full h-2 bg-bone rounded-lg appearance-none cursor-pointer accent-sage"
          />
          <div className="flex justify-between mt-2 font-manrope text-sm text-stone">
            <span>1</span>
            <span data-testid="lesion-count-value" className="font-semibold text-sage text-lg">{lesionCount}</span>
            <span>20+</span>
          </div>
        </div>

        {/* Lesion Types */}
        <div className="space-y-4">
          <label className="block font-manrope font-medium text-sage">
            Select all lesion types that match (choose at least one):
          </label>
          <div className="grid grid-cols-1 gap-3">
            {lesionTypes.map((type) => (
              <button
                key={type.id}
                data-testid={`lesion-type-${type.id}`}
                onClick={() => handleTypeToggle(type.id)}
                className={`bg-white rounded-2xl border p-4 text-left transition-all duration-300 hover:shadow-md ${
                  selectedTypes.includes(type.id)
                    ? 'border-sage ring-2 ring-sage/20 shadow-md'
                    : 'border-black/5 hover:border-sage/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors ${
                    selectedTypes.includes(type.id)
                      ? 'border-sage bg-sage'
                      : 'border-stone'
                  }`}>
                    {selectedTypes.includes(type.id) && (
                      <svg className="w-full h-full text-white p-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-manrope font-medium text-sage">{type.name}</div>
                    <div className="font-manrope text-sm text-stone mt-1">{type.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            data-testid="get-results-btn"
            onClick={handleSubmit}
            disabled={selectedTypes.length === 0 || isSubmitting}
            className={`w-full px-6 py-4 rounded-full font-manrope font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              selectedTypes.length === 0 || isSubmitting
                ? 'bg-stone/30 text-stone cursor-not-allowed'
                : 'bg-sage text-white hover:bg-sage-dark active:scale-95 shadow-lg hover:shadow-xl'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Get Results'
            )}
          </button>

          <button
            data-testid="back-btn"
            onClick={() => navigate('/subregion')}
            disabled={isSubmitting}
            className="w-full bg-white border border-sage/20 text-sage px-6 py-3 rounded-full font-manrope hover:bg-bone transition-colors disabled:opacity-50"
          >
            Back
          </button>
        </div>
      </div>
    </WizardLayout>
  );
}
