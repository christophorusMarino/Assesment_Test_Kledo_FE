import useDataFilter from "../hooks/useDataFilter";

export default function Breadcumb() {
  const { province, regency, district } = useDataFilter();

  return (
    <div className="breadcrumb text-base text-gray-400 space-x-2">
      <span>Indonesia</span>

      {province && <span>› {province.name}</span>}
      {regency && <span>› {regency.name}</span>}
      {district && <span>› {district.name}</span>}
    </div>
  );
}
