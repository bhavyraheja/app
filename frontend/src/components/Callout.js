export const Callout = ({ type = "info", children }) => {
  const styles = {
    warning: "bg-terracotta/10 border-terracotta/30 text-terracotta",
    info: "bg-moss/10 border-moss/30 text-sage",
    success: "bg-moss/10 border-moss/30 text-moss"
  };

  return (
    <div className={`rounded-2xl border p-4 ${styles[type] || styles.info}`} data-testid={`callout-${type}`}>
      <p className="font-manrope text-sm leading-relaxed">
        {children}
      </p>
    </div>
  );
};
