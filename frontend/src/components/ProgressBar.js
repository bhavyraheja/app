export const ProgressBar = ({ currentStep, totalSteps }) => {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2" data-testid="progress-bar">
      {steps.map((step) => (
        <div
          key={step}
          data-testid={`progress-step-${step}`}
          className={`h-2 rounded-full transition-all duration-300 ${
            step <= currentStep
              ? 'w-12 bg-sage'
              : 'w-8 bg-sage/20 border border-sage/30'
          }`}
        />
      ))}
    </div>
  );
};
