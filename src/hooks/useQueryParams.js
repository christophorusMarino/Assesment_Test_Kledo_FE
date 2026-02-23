import { useSearchParams } from "react-router-dom";

/**
 * @param {Object} config
 */

export default function useQueryParams(config = {}) {
  const [searchParams, setSearchParams] = useSearchParams();

  // ambil value
  const getParam = (key) => {
    return searchParams.get(key) || "";
  };

  // update param + reset dependent
  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(key, value);
    else params.delete(key);

    // reset dependent params kalau ada di config
    if (config[key]) {
      config[key].forEach((childKey) => {
        params.delete(childKey);
      });
    }

    setSearchParams(params);
  };

  // reset semua param
  const resetParams = () => {
    setSearchParams({});
  };

  return {
    getParam,
    updateParam,
    resetParams,
    searchParams,
  };
}
