import Combobox from "./Combobox";
import useQueryParams from "../hooks/useQueryParams";
import useDataFilter from "../hooks/useDataFilter";

export default function Sidebar() {
  const { getParam, updateParam, resetParams } = useQueryParams({
    province: ["regency", "district"],
    regency: ["district"],
  });

  const province = getParam("province");
  const regency = getParam("regency");
  const district = getParam("district");

  const { dataProvinces, dataRegencies, dataDistricts } = useDataFilter();
  //   const dataProvinces = data.provinces;
  //   const dataRegencies = province
  //     ? data.regencies.filter((r) => r.province_id === Number(province))
  //     : [];
  //   const dataDistricts = regency
  //     ? data.districts.filter((d) => d.regency_id === Number(regency))
  //     : [];

  return (
    <aside className="w-80 bg-white p-6 border-r border-gray-300">
      <p className="text-lg font-bold mb-12 text-center">Frontend Assesment</p>

      <h2 className="text-base font-semibold text-gray-400 mb-6">
        Filter Wilayah
      </h2>

      <Combobox
        label="PROVINSI"
        name="province"
        value={province}
        options={dataProvinces}
        onChange={(val) => updateParam("province", val)}
      />

      <Combobox
        label="KOTA/KABUPATEN"
        name="regency"
        value={regency}
        options={dataRegencies}
        onChange={(val) => updateParam("regency", val)}
      />

      <Combobox
        label="KECAMATAN"
        name="district"
        value={district}
        options={dataDistricts}
        onChange={(val) => updateParam("district", val)}
      />

      <button
        onClick={resetParams}
        className="bg-white w-full border border-blue-600 text-blue-600 font-medium px-6 py-2 rounded-lg hover:bg-blue-50"
      >
        Reset
      </button>
    </aside>
  );
}
