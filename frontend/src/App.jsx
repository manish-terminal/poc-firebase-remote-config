import { useCallback, useEffect, useMemo, useState } from "react";
import ConfigForm from "./components/ConfigForm.jsx";
import JsonViewer from "./components/JsonViewer.jsx";

const API_BASE_URL = "http://localhost:3000";

const initialFormState = {
  key: "",
  value: ""
};

function App() {
  const [formState, setFormState] = useState(initialFormState);
  const [configData, setConfigData] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isFetching, setIsFetching] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const updateFormField = useCallback((field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const resetMessages = useCallback(() => {
    setStatusMessage("");
    setErrorMessage("");
  }, []);

  const fetchConfig = useCallback(async () => {
    resetMessages();
    setIsFetching(true);
    try {
      const response = await fetch(`${API_BASE_URL}/get-config`);
      if (!response.ok) {
        throw new Error(`Fetch failed: ${response.status}`);
      }
      const data = await response.json();
      setConfigData(data);
      setStatusMessage("Config fetched successfully.");
      return true;
    } catch (error) {
      setErrorMessage(error.message || "Failed to fetch config.");
      return false;
    } finally {
      setIsFetching(false);
    }
  }, [resetMessages]);

  const updateConfig = useCallback(async () => {
    resetMessages();
    if (!formState.key.trim()) {
      setErrorMessage("Key is required.");
      return;
    }

    setIsUpdating(true);
    try {
      const response = await fetch(`${API_BASE_URL}/update-config`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          key: formState.key.trim(),
          value: formState.value
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || "Failed to update config.");
      }

      const successMessage = result?.message || "Config updated successfully.";
      const wasFetched = await fetchConfig();
      if (wasFetched) {
        setStatusMessage(successMessage);
      }
    } catch (error) {
      setErrorMessage(error.message || "Failed to update config.");
    } finally {
      setIsUpdating(false);
    }
  }, [fetchConfig, formState.key, formState.value, resetMessages]);

  useEffect(() => {
    fetchConfig().catch(() => {
      // Errors are handled in fetchConfig, so we can ignore here
    });
  }, [fetchConfig]);

  const hasConfig = useMemo(() => configData !== null, [configData]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-3xl">
        <div className="bg-white shadow-lg rounded-3xl p-8 md:p-10 border border-slate-200">
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">
            Remote Config Dashboard
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Manage and monitor remote configuration keys from the backend
            proof-of-concept service.
          </p>

          <ConfigForm
            keyValue={formState.key}
            value={formState.value}
            onFieldChange={updateFormField}
            onFetch={fetchConfig}
            onUpdate={updateConfig}
            isFetching={isFetching}
            isUpdating={isUpdating}
          />

          {statusMessage && (
            <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {errorMessage}
            </div>
          )}

          <JsonViewer
            data={configData}
            isLoading={isFetching && !hasConfig}
            className="mt-8"
          />
        </div>
      </div>
    </div>
  );
}

export default App;

