import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/WizardLayout';
import { ProgressBar } from '../components/ProgressBar';
import { Callout } from '../components/Callout';
import { AlertCircle, CheckCircle2, Home, RefreshCw } from 'lucide-react';

export default function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('assessmentResult');
    if (!storedResult) {
      navigate('/body-part');
      return;
    }
    setResult(JSON.parse(storedResult));
  }, [navigate]);

  const handleNewAssessment = () => {
    sessionStorage.clear();
    navigate('/');
  };

  if (!result) {
    return null;
  }

  const { possible_conditions, confidence_level, disclaimer } = result;

  const getConfidenceBadge = (level) => {
    const badges = {
      High: { color: 'bg-moss text-white', icon: CheckCircle2 },
      Moderate: { color: 'bg-terracotta/80 text-white', icon: AlertCircle },
      Low: { color: 'bg-stone text-white', icon: AlertCircle }
    };
    const badge = badges[level] || badges.Low;
    const Icon = badge.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>
        <Icon className="w-4 h-4" />
        {level} Confidence
      </span>
    );
  };

  return (
    <WizardLayout
      contextImage="https://images.unsplash.com/photo-1601839777132-b3f4e455c369?crop=entropy&cs=srgb&fm=jpg&q=85"
      contextTitle="Your Results"
      contextDescription="Based on your input, we've identified possible skin conditions. Remember, this is preliminary information only."
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <ProgressBar currentStep={4} totalSteps={4} />
          <h2 className="font-outfit text-3xl font-bold text-sage tracking-tight">
            Assessment Complete
          </h2>
          <div className="flex justify-center">
            {getConfidenceBadge(confidence_level)}
          </div>
        </div>

        {/* Disclaimer */}
        <Callout type="warning">
          <strong>Medical Disclaimer:</strong> {disclaimer}
        </Callout>

        {/* Possible Conditions */}
        <div className="space-y-4">
          <h3 className="font-outfit text-xl font-bold text-sage">
            Possible Conditions
          </h3>
          
          {possible_conditions.length > 0 ? (
            <div className="space-y-4">
              {possible_conditions.map((condition, index) => (
                <div
                  key={condition.id}
                  data-testid={`condition-${condition.id}`}
                  className="bg-white rounded-2xl border border-black/5 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-outfit text-xl font-bold text-sage">
                      {index + 1}. {condition.name}
                    </h4>
                    <span className="px-3 py-1 bg-terracotta/10 text-terracotta rounded-full text-sm font-manrope font-medium whitespace-nowrap ml-2">
                      {condition.severity}
                    </span>
                  </div>
                  
                  <p className="font-manrope text-stone mb-4 leading-relaxed">
                    {condition.description}
                  </p>
                  
                  <div className="bg-bone rounded-xl p-4 space-y-2">
                    <h5 className="font-manrope font-semibold text-sage text-sm">
                      Recommendations:
                    </h5>
                    <p className="font-manrope text-sm text-stone leading-relaxed">
                      {condition.recommendations}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Callout type="info">
              We couldn't find a strong match for your symptoms. Please consult a healthcare professional for proper evaluation.
            </Callout>
          )}
        </div>

        {/* Next Steps */}
        <div className="bg-sage text-white rounded-2xl p-6 shadow-lg">
          <h3 className="font-outfit text-xl font-bold mb-3">
            Next Steps
          </h3>
          <ul className="font-manrope space-y-2 text-white/90">
            <li className="flex items-start gap-2">
              <span className="text-white font-bold">1.</span>
              <span>Schedule an appointment with a dermatologist or healthcare provider</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white font-bold">2.</span>
              <span>Take clear photos of the affected area to show your doctor</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white font-bold">3.</span>
              <span>Note any changes in size, color, or sensation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white font-bold">4.</span>
              <span>Avoid self-diagnosis and self-medication</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            data-testid="new-assessment-btn"
            onClick={handleNewAssessment}
            className="flex-1 flex items-center justify-center gap-2 bg-sage text-white px-6 py-4 rounded-full font-manrope font-medium hover:bg-sage-dark transition-all duration-300 active:scale-95 shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            New Assessment
          </button>
          <button
            data-testid="home-btn"
            onClick={() => navigate('/')}
            className="flex-1 flex items-center justify-center gap-2 bg-white border border-sage/20 text-sage px-6 py-4 rounded-full font-manrope font-medium hover:bg-bone transition-colors"
          >
            <Home className="w-5 h-5" />
            Home
          </button>
        </div>
      </div>
    </WizardLayout>
  );
}
