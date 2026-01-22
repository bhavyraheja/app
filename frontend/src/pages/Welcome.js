import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '../components/WizardLayout';
import { ArrowRight } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <WizardLayout showContext={false}>
      <div className="text-center space-y-8">
        {/* Hero Image */}
        <div className="mx-auto w-full max-w-md rounded-2xl overflow-hidden shadow-lg mb-8">
          <img 
            src="https://images.unsplash.com/photo-1547930684-0827d6426281?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Skin health"
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold text-sage tracking-tight">
            SkinSights
          </h1>
          <p className="font-manrope text-lg text-stone max-w-xl mx-auto">
            Get preliminary insights about your skin condition through our guided assessment tool
          </p>
        </div>

        {/* CTA Button */}
        <button
          data-testid="start-assessment-btn"
          onClick={() => navigate('/body-part')}
          className="group inline-flex items-center gap-3 bg-sage text-white px-8 py-4 rounded-full font-manrope font-medium hover:bg-sage-dark transition-all duration-300 active:scale-95 shadow-lg hover:shadow-xl"
        >
          Start Assessment
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Disclaimer */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-black/5 p-6 shadow-sm">
            <p className="font-manrope text-sm text-stone leading-relaxed">
              <span className="font-semibold text-terracotta">Important:</span> This tool provides preliminary information only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for any health concerns.
            </p>
          </div>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center justify-center gap-2 text-moss font-manrope text-sm">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>Anonymous & Private</span>
        </div>
      </div>
    </WizardLayout>
  );
}
