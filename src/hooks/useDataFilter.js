import { useRouteLoaderData, useSearchParams } from "react-router-dom";

export default function useDataFilter() {
  const data = useRouteLoaderData("root");
  const [searchParams] = useSearchParams();

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const province = data.provinces.find((p) => p.id === Number(provinceId));
  const regency = data.regencies.find((r) => r.id === Number(regencyId));
  const district = data.districts.find((d) => d.id === Number(districtId));

  const dataProvinces = data.provinces;
  const dataRegencies = province
    ? data.regencies.filter((r) => r.province_id === Number(provinceId))
    : [];
  const dataDistricts = regency
    ? data.districts.filter((d) => d.regency_id === Number(regencyId))
    : [];

  return {
    province,
    regency,
    district,
    dataProvinces,
    dataRegencies,
    dataDistricts,
  };
}
