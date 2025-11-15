import PropTypes from "prop-types";
import { useMemo } from "react";

function JsonViewer({ data, isLoading, className = "" }) {
  const displayValue = useMemo(() => {
    if (isLoading) {
      return "Loading config...";
    }
    if (data === null) {
      return "No config loaded yet.";
    }
    try {
      return JSON.stringify(data, null, 2);
    } catch (error) {
      return "Unable to display config.";
    }
  }, [data, isLoading]);

  return (
    <section className={className}>
      <h2 className="text-lg font-medium text-slate-800 mb-3">
        Remote Config Snapshot
      </h2>
      <div className="rounded-2xl border border-slate-200 bg-slate-950/95 text-slate-100 shadow-inner">
        <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words p-4 text-xs leading-relaxed">
          {displayValue}
        </pre>
      </div>
    </section>
  );
}

JsonViewer.propTypes = {
  data: PropTypes.any,
  isLoading: PropTypes.bool,
  className: PropTypes.string
};

JsonViewer.defaultProps = {
  data: null,
  isLoading: false,
  className: ""
};

export default JsonViewer;

