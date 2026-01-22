export const WizardLayout = ({ children, contextImage, contextTitle, contextDescription, showContext = true }) => {
  return (
    <div className="min-h-screen bg-bone">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row min-h-screen">
          {/* Left Side - Context/Education (Desktop only) */}
          {showContext && (
            <div className="hidden lg:flex lg:w-2/5 bg-white/50 backdrop-blur-sm p-12 flex-col justify-center border-r border-black/5">
              <div className="max-w-md mx-auto">
                {contextImage && (
                  <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={contextImage} 
                      alt={contextTitle}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}
                <h2 className="font-outfit text-3xl font-bold text-sage mb-4 tracking-tight">
                  {contextTitle}
                </h2>
                <p className="font-manrope text-stone leading-relaxed">
                  {contextDescription}
                </p>
              </div>
            </div>
          )}

          {/* Right Side - Interactive Form */}
          <div className={`flex-1 ${showContext ? 'lg:w-3/5' : 'w-full'} p-6 md:p-12 flex items-center justify-center`}>
            <div className="w-full max-w-2xl">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
