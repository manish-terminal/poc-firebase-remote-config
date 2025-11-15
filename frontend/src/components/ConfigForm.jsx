import PropTypes from "prop-types";
import { useCallback } from "react";

function ConfigForm({
  keyValue,
  value,
  onFieldChange,
  onFetch,
  onUpdate,
  isFetching,
  isUpdating
}) {
  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      onUpdate();
    },
    [onUpdate]
  );

  const handleFetchClick = useCallback(
    (event) => {
      event.preventDefault();
      onFetch();
    },
    [onFetch]
  );

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col">
          <label
            htmlFor="config-key"
            className="text-sm font-medium text-slate-700 mb-2"
          >
            Key
          </label>
          <input
            id="config-key"
            name="config-key"
            type="text"
            value={keyValue}
            onChange={(event) => onFieldChange("key", event.target.value)}
            placeholder="Enter configuration key"
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-shadow"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="config-value"
            className="text-sm font-medium text-slate-700 mb-2"
          >
            Value
          </label>
          <input
            id="config-value"
            name="config-value"
            type="text"
            value={value}
            onChange={(event) => onFieldChange("value", event.target.value)}
            placeholder="Enter configuration value"
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-shadow"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-sky-300"
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Update Config"}
        </button>
        <button
          type="button"
          onClick={handleFetchClick}
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-100"
          disabled={isFetching}
        >
          {isFetching ? "Fetching..." : "Fetch Config"}
        </button>
      </div>
    </form>
  );
}

ConfigForm.propTypes = {
  keyValue: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onFieldChange: PropTypes.func.isRequired,
  onFetch: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  isFetching: PropTypes.bool.isRequired,
  isUpdating: PropTypes.bool.isRequired
};

export default ConfigForm;

